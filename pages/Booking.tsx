import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle } from 'lucide-react';
import { SERVICES_LIST } from '../constants';
import { addBooking } from '../utils/db';

const Booking: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingData, setBookingData] = useState({
    serviceId: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    address: ''
  });

  const handleServiceSelect = (id: string) => {
    setBookingData(prev => ({ ...prev, serviceId: id }));
    setStep(2);
  };

  const handleDateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await addBooking({
        ...bookingData,
        timestamp: new Date().toISOString()
      });
      console.log("Booking saved to DB");
      setStep(4);
    } catch (error) {
      console.error("Failed to save booking", error);
      // Still proceed to success step for UX in this demo, but log error
      setStep(4);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12 transition-colors duration-200">
      <div className="max-w-3xl mx-auto px-4">
        
        {/* Progress Bar */}
        <div className="mb-8">
           <div className="flex justify-between items-center text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
             <span className={step >= 1 ? 'text-brand-blue dark:text-blue-400' : ''}>Service</span>
             <span className={step >= 2 ? 'text-brand-blue dark:text-blue-400' : ''}>Time</span>
             <span className={step >= 3 ? 'text-brand-blue dark:text-blue-400' : ''}>Details</span>
             <span className={step >= 4 ? 'text-brand-blue dark:text-blue-400' : ''}>Done</span>
           </div>
           <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
             <div 
               className="h-full bg-brand-blue dark:bg-blue-500 transition-all duration-500 ease-in-out"
               style={{ width: `${(step / 4) * 100}%` }}
             ></div>
           </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 min-h-[500px] transition-colors">
          
          {/* Header */}
          <div className="bg-brand-blue p-6 text-white text-center">
            <h1 className="text-2xl font-bold">Book Online</h1>
            <p className="opacity-90">Schedule your plumbing service in minutes</p>
          </div>

          <div className="p-6 md:p-8">
            
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">What type of service do you need?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SERVICES_LIST.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => handleServiceSelect(service.id)}
                      className="text-left p-4 rounded-xl border-2 border-gray-100 dark:border-gray-700 hover:border-brand-blue dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all flex items-start gap-4 group"
                    >
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg group-hover:bg-white dark:group-hover:bg-gray-600 transition-colors">
                        <service.icon className="w-6 h-6 text-brand-blue dark:text-blue-400" />
                      </div>
                      <div>
                        <span className="block font-bold text-gray-900 dark:text-white">{service.title}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{service.description.substring(0, 50)}...</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <form onSubmit={handleDateSubmit} className="animate-fade-in space-y-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">When should we come?</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input 
                      type="date" 
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                      value={bookingData.date}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Preferred Time Window</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['8AM - 12PM', '12PM - 4PM', '4PM - 8PM'].map(time => (
                      <label key={time} className="cursor-pointer">
                        <input 
                          type="radio" 
                          name="time" 
                          value={time}
                          required
                          checked={bookingData.time === time}
                          className="peer sr-only"
                          onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                        />
                        <div className="text-center p-3 border dark:border-gray-600 rounded-lg peer-checked:bg-brand-blue peer-checked:text-white peer-checked:border-brand-blue hover:border-brand-blue dark:hover:border-blue-400 text-gray-700 dark:text-gray-200 transition-all">
                          {time}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-brand-blue text-white py-3 font-bold rounded-lg hover:bg-brand-dark transition-colors"
                  >
                    Next Step
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Contact Details */}
            {step === 3 && (
              <form onSubmit={handleFinalSubmit} className="animate-fade-in space-y-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Where are we going?</h2>
                
                <div>
                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                   <input 
                    type="text" 
                    required 
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                    value={bookingData.name}
                  />
                </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                   <input 
                    type="tel" 
                    required 
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                    value={bookingData.phone}
                  />
                </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Service Address</label>
                   <input 
                    type="text" 
                    required 
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    onChange={(e) => setBookingData({...bookingData, address: e.target.value})}
                    value={bookingData.address}
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-brand-blue text-white py-3 font-bold rounded-lg hover:bg-brand-dark transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Success */}
            {step === 4 && (
              <div className="text-center animate-fade-in py-10">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Booking Received!</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
                  Thanks {bookingData.name.split(' ')[0]}! We have received your request for <strong>{bookingData.date}</strong>. Our team will call you shortly at <strong>{bookingData.phone}</strong> to confirm the details.
                </p>
                <button 
                  onClick={() => {
                    setStep(1);
                    setBookingData({ serviceId: '', date: '', time: '', name: '', phone: '', address: '' });
                  }}
                  className="text-brand-blue dark:text-blue-400 font-bold hover:underline"
                >
                  Book Another Service
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;