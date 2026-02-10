import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const FloatingActions: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4 md:hidden">
      <a
        href={BUSINESS_INFO.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-action-green rounded-full shadow-lg flex items-center justify-center text-white hover:bg-green-600 transition-transform hover:scale-110 active:scale-95"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
      <a
        href={`tel:${BUSINESS_INFO.phoneClean}`}
        className="w-14 h-14 bg-action-red rounded-full shadow-lg flex items-center justify-center text-white hover:bg-red-700 transition-transform hover:scale-110 active:scale-95 animate-bounce"
        aria-label="Call Now"
      >
        <Phone className="w-7 h-7" />
      </a>
    </div>
  );
};

export default FloatingActions;