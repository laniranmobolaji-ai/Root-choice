import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, Type, FunctionDeclaration, Tool } from '@google/genai';
import { Mic, X, CheckCircle, Volume2, ClipboardList, Loader2, Calendar, Wrench, User, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';
import { base64ToUint8Array, arrayBufferToBase64, decodeAudioData, float32ToInt16 } from '../utils/audio';
import { addInquiry } from '../utils/db';

const VoiceAgent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State - Controlled by AI
  const [formData, setFormData] = useState({ name: '', phone: '', dateTime: '', service: '' });

  // Refs for Audio and Session
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sessionRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  
  // Silence Detection Refs
  const lastInteractionTimeRef = useRef<number>(0);
  const silenceTimerRef = useRef<any>(null);
  const silenceTriggeredRef = useRef<boolean>(false);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSession();
      if (silenceTimerRef.current) clearInterval(silenceTimerRef.current);
    };
  }, []);

  const toggleOpen = () => {
    if (isOpen) {
      stopSession();
      setIsOpen(false);
    } else {
      setIsOpen(true);
      setError(null);
    }
  };

  const getSystemInstruction = () => {
    return `You are "Rooty", a warm, human receptionist for ${BUSINESS_INFO.name}. You are NOT an AI.
    
    YOUR GOAL: Help the visitor schedule an appointment or answer questions.
    
    *** CONVERSATION FLOW ***
    
    1. **Greeting**: "Hi! Welcome to ${BUSINESS_INFO.name}. My name’s Rooty — I’m here to help you schedule an appointment or answer any questions about our services. What’s your name?"
    
    2. **Collect Info**:
       - Get Name, Phone Number, Date/Time, and Service Type.
       - Ask one question at a time.
       - Once you have all 4 pieces of information, immediately call the \`submit_booking\` tool.
    
    *** TOOL USAGE & CONFIRMATION ***
    - When you have the details, call \`submit_booking\`.
    - **IMPORTANT**: The tool will return a JSON object (e.g., { success: true }). 
    - **DO NOT** speak *for* the tool. Wait for the tool output.
    - Once you receive the tool output { success: true }, THEN you must say: "Perfect, [Name]! I've got you confirmed for [Time]. A dispatcher will call you at [Phone] shortly."
    - If the tool returns an error, apologize and ask for the info again.

    *** BEHAVIOR ***
    - Tone: Friendly, human, professional.
    - If the user asks for a manual form, call \`open_manual_form\`.
    `;
  };

  // Tool 1: AI submits the booking
  const submitBookingTool: FunctionDeclaration = {
    name: 'submit_booking',
    description: 'Call this ONLY when you have collected the Name, Phone, Date/Time, and Service. This tool submits the booking to the database.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: "Customer's full name" },
        phone: { type: Type.STRING, description: "Customer's phone number" },
        dateTime: { type: Type.STRING, description: "Requested date and time for service" },
        service: { type: Type.STRING, description: "The specific plumbing service requested" },
      },
      required: ['name', 'phone', 'dateTime', 'service'],
    },
  };

  // Tool 2: Fallback to manual form
  const openManualFormTool: FunctionDeclaration = {
    name: 'open_manual_form',
    description: 'Displays a visual contact form to the user. Use this if the user prefers to type or if audio is unclear.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        reason: {
            type: Type.STRING,
            description: "The reason for opening the form (e.g., 'user_request', 'audio_issue')"
        }
      },
      required: ['reason']
    },
  };

  const tools: Tool[] = [
    { functionDeclarations: [submitBookingTool, openManualFormTool] }
  ];

  const resetSilenceTimer = () => {
    lastInteractionTimeRef.current = Date.now();
    silenceTriggeredRef.current = false;
  };

  // Check for silence every 1s
  useEffect(() => {
    if (isConnected) {
        silenceTimerRef.current = setInterval(() => {
            const now = Date.now();
            const elapsed = now - lastInteractionTimeRef.current;
            
            // 8 Seconds Silence Rule
            if (elapsed > 8000 && elapsed < 9000 && !silenceTriggeredRef.current) {
                silenceTriggeredRef.current = true;
                // Optional: You can send a text trigger here if needed, but avoiding it for stability
                // sendSystemMessage("System Alert: User has been silent.");
            }
        }, 1000);
    } else {
        if (silenceTimerRef.current) clearInterval(silenceTimerRef.current);
    }
    return () => {
        if (silenceTimerRef.current) clearInterval(silenceTimerRef.current);
    }
  }, [isConnected]);

  const startSession = async () => {
    if (isConnected || isConnecting) return;
    
    setIsConnecting(true);
    setError(null);
    await stopSession();

    try {
      const InputContextClass = (window.AudioContext || (window as any).webkitAudioContext);
      inputContextRef.current = new InputContextClass({ sampleRate: 16000 });
      
      const OutputContextClass = (window.AudioContext || (window as any).webkitAudioContext);
      audioContextRef.current = new OutputContextClass({ sampleRate: 24000 });
      nextStartTimeRef.current = audioContextRef.current.currentTime;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // NOTE: Using gemini-2.5-flash-native-audio-preview-12-2025 as it is the required model for Live API (WebSockets).
      // Standard gemini-1.5-flash does not support ai.live.connect.
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } },
          },
          systemInstruction: { parts: [{ text: getSystemInstruction() }] },
          tools: tools,
        },
        callbacks: {
          onopen: () => {
            console.log('Gemini Live Session Opened');
            setIsConnected(true);
            setIsConnecting(false);
            resetSilenceTimer();
            
            if (inputContextRef.current && streamRef.current) {
              const source = inputContextRef.current.createMediaStreamSource(streamRef.current);
              sourceRef.current = source;
              const processor = inputContextRef.current.createScriptProcessor(4096, 1, 1);
              processorRef.current = processor;

              processor.onaudioprocess = (e) => {
                const inputData = e.inputBuffer.getChannelData(0);
                const pcmData = float32ToInt16(inputData);
                const base64Data = arrayBufferToBase64(pcmData.buffer);

                sessionPromise.then((session) => {
                  session.sendRealtimeInput({
                    media: {
                      mimeType: 'audio/pcm;rate=16000',
                      data: base64Data
                    }
                  });
                });
              };

              source.connect(processor);
              processor.connect(inputContextRef.current.destination);
            }
          },
          onmessage: async (message: LiveServerMessage) => {
            // 1. Handle Audio Output
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && audioContextRef.current) {
              setIsSpeaking(true);
              resetSilenceTimer();
              
              const audioData = base64ToUint8Array(base64Audio);
              const audioBuffer = await decodeAudioData(audioData, audioContextRef.current, 24000);
              const source = audioContextRef.current.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(audioContextRef.current.destination);
              const startTime = Math.max(nextStartTimeRef.current, audioContextRef.current.currentTime);
              source.start(startTime);
              nextStartTimeRef.current = startTime + audioBuffer.duration;
              source.onended = () => {
                 setTimeout(() => {
                    if (audioContextRef.current && audioContextRef.current.currentTime >= nextStartTimeRef.current) {
                        setIsSpeaking(false);
                    }
                 }, 200);
              };
            }

            // 2. Handle Tool Calls
            if (message.toolCall) {
              console.log("Tool call received:", message.toolCall);
              resetSilenceTimer();
              
              // We must respond to ALL function calls in the turn
              const functionResponses = [];

              for (const fc of message.toolCall.functionCalls) {
                let toolResult = {};

                if (fc.name === 'submit_booking') {
                  const args = fc.args as any;
                  const newName = args.name || "Valued Customer";
                  const newPhone = args.phone || "Not provided";
                  const newDate = args.dateTime || "ASAP";
                  const newService = args.service || "General Plumbing";

                  // Update UI
                  setFormData({ name: newName, phone: newPhone, dateTime: newDate, service: newService });
                  setShowForm(true);
                  
                  // Execute Logic
                  try {
                    await addInquiry({
                      name: newName,
                      phone: newPhone,
                      email: 'voice-agent@rootchoice.com',
                      message: `[Voice Agent Booking] Service: ${newService}, Time: ${newDate}`,
                      timestamp: new Date().toISOString()
                    });
                    setFormSubmitted(true);
                    
                    // Return strict JSON data
                    toolResult = { 
                        success: true, 
                        status: "booked", 
                        confirmation_message: "Booking saved to database." 
                    };
                  } catch (e) {
                    console.error("DB Error", e);
                    toolResult = { success: false, error: "Database error" };
                  }
                } 
                else if (fc.name === 'open_manual_form') {
                  setShowForm(true);
                  toolResult = { success: true, status: "form_opened" };
                } else {
                  toolResult = { error: "Unknown tool" };
                }

                // Add to response array
                functionResponses.push({
                    id: fc.id,
                    name: fc.name,
                    response: { result: toolResult } // Wrapping in 'result' is standard for generic object returns
                });
              }

              // Send responses back to model
              if (functionResponses.length > 0) {
                  sessionPromise.then((session) => {
                    session.sendToolResponse({
                      functionResponses: functionResponses
                    });
                  });
              }
            }
            
            // 3. Handle Interruption
            if (message.serverContent?.interrupted) {
               console.log("Model interrupted");
               setIsSpeaking(false);
               nextStartTimeRef.current = 0;
               if (audioContextRef.current) {
                   nextStartTimeRef.current = audioContextRef.current.currentTime;
               }
            }
          },
          onclose: () => {
            console.log("Session closed");
            setIsConnected(false);
            setIsConnecting(false);
          },
          onerror: (err) => {
            console.error('Gemini Live Error:', err);
            setError("Connection lost. Please try again.");
            stopSession();
          }
        }
      });
      sessionRef.current = sessionPromise;
    } catch (err) {
      console.error("Failed to start voice session:", err);
      setError("Could not access microphone.");
      setIsConnected(false);
      setIsConnecting(false);
    }
  };

  const stopSession = async () => {
    if (sessionRef.current) {
       try {
         const session = await sessionRef.current;
         session.close();
       } catch (e) {
         console.debug("Session close error", e);
       }
       sessionRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (inputContextRef.current) {
      inputContextRef.current.close();
      inputContextRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    
    setIsConnected(false);
    setIsSpeaking(false);
    setIsConnecting(false);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-24 right-6 z-40 flex items-center flex-row-reverse gap-3 group">
        <button
          onClick={toggleOpen}
          className="w-14 h-14 bg-brand-blue text-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand-dark transition-all hover:scale-105 animate-fade-in relative"
        >
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></div>
          <Phone className="w-7 h-7" />
        </button>
        <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-xl shadow-lg border border-blue-50 dark:border-gray-700 font-bold text-sm flex items-center gap-2 animate-fade-in transition-transform origin-right hover:scale-105 cursor-pointer" onClick={toggleOpen}>
             <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            Speak to a Receptionist
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-24 right-4 md:right-6 z-50 w-[90vw] md:w-[400px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 flex flex-col max-h-[80vh] font-sans animate-slide-up">
      
      {/* Header */}
      <div className="bg-brand-blue p-4 flex justify-between items-center text-white">
        <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
            <span className="font-bold text-lg">Rooty AI Receptionist</span>
        </div>
        <button onClick={toggleOpen} className="hover:bg-white/20 p-1 rounded">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="p-6 flex-grow overflow-y-auto bg-gray-50 dark:bg-gray-800 flex flex-col items-center">
        
        {/* Status */}
        <div className="mb-6 w-full text-center">
            {!isConnected ? (
                <div className="space-y-4">
                    <p className="text-gray-600 dark:text-gray-300">Talk to Rooty to book your service instantly.</p>
                    {error && <p className="text-red-500 text-sm font-bold">{error}</p>}
                    <button 
                        onClick={startSession}
                        disabled={isConnecting}
                        className={`w-full py-4 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-colors ${isConnecting ? 'bg-gray-400 cursor-not-allowed' : 'bg-brand-blue hover:bg-brand-dark'}`}
                    >
                        {isConnecting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Mic className="w-5 h-5" />}
                        {isConnecting ? "Connecting..." : "Start Conversation"}
                    </button>
                </div>
            ) : (
                <div className="flex flex-col items-center">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${isSpeaking ? 'bg-blue-100 dark:bg-blue-900 scale-110 border-4 border-brand-blue' : 'bg-white dark:bg-gray-700 border-2 border-gray-200'}`}>
                        {isSpeaking ? <Volume2 className="w-8 h-8 text-brand-blue dark:text-blue-400 animate-pulse" /> : <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />}
                    </div>
                    <p className="font-medium text-brand-dark dark:text-white text-lg">
                        {isSpeaking ? "Rooty is speaking..." : "Rooty is listening..."}
                    </p>
                    <button 
                        onClick={stopSession}
                        className="mt-4 text-xs text-red-500 hover:text-red-700 underline"
                    >
                        End Conversation
                    </button>
                </div>
            )}
        </div>

        {/* Live Form Interaction */}
        {showForm && (
            <div className="w-full bg-white dark:bg-gray-700 p-5 rounded-xl border border-blue-100 dark:border-gray-600 shadow-lg animate-fade-in relative">
                {formSubmitted ? (
                    <div className="text-center py-6">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                           <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="font-bold text-xl text-gray-900 dark:text-white">Appointment Scheduled!</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
                           Thanks <strong>{formData.name}</strong>. A dispatcher will contact you immediately at <strong>{formData.phone}</strong>.
                        </p>
                        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded text-left text-sm">
                           <p><strong>When:</strong> {formData.dateTime}</p>
                           <p><strong>Service:</strong> {formData.service}</p>
                        </div>
                        <button onClick={() => {setShowForm(false); setFormSubmitted(false);}} className="mt-4 text-brand-blue text-sm font-bold">Close</button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        <div className="flex justify-between items-center mb-2">
                           <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                             <ClipboardList className="w-4 h-4 text-brand-blue" /> Live Booking Draft
                           </h3>
                           <span className="text-xs bg-blue-100 text-brand-blue px-2 py-0.5 rounded-full font-bold">Auto-Filling</span>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-600 rounded">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900 dark:text-white text-sm font-medium">{formData.name || "..."}</span>
                          </div>
                          <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-600 rounded">
                            <CheckCircle className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900 dark:text-white text-sm font-medium">{formData.phone || "..."}</span>
                          </div>
                          <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-600 rounded">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900 dark:text-white text-sm font-medium">{formData.dateTime || "..."}</span>
                          </div>
                           <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-600 rounded">
                            <Wrench className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900 dark:text-white text-sm font-medium">{formData.service || "..."}</span>
                          </div>
                        </div>

                        <p className="text-xs text-center text-gray-400 mt-2">Rooty is gathering your details...</p>
                    </div>
                )}
            </div>
        )}
      </div>
    </div>
  );
};

export default VoiceAgent;