import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES_LIST } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pb-20 transition-colors duration-200">
      <div className="bg-brand-dark py-20 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Plumbing Services</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">Expert solutions for every pipe, drain, and fixture in your home.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_LIST.map((service) => (
            <div key={service.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col h-full">
              <div className="p-8 flex-grow">
                <div className="bg-blue-50 dark:bg-blue-900/30 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-brand-blue dark:text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-action-green shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-300 text-sm">Expert diagnosis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-action-green shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-300 text-sm">Professional equipment</span>
                  </li>
                   <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-action-green shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-300 text-sm">Long-lasting results</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 bg-gray-50 dark:bg-gray-700 border-t border-gray-100 dark:border-gray-600 mt-auto">
                 <Link 
                  to="/booking"
                  className="w-full block text-center bg-white dark:bg-gray-800 border border-brand-blue text-brand-blue dark:text-blue-400 hover:bg-brand-blue hover:text-white dark:hover:bg-blue-500 dark:hover:text-white font-bold py-3 rounded-lg transition-colors"
                >
                  Schedule This Service
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        {/* Commercial Section */}
        <div className="mt-20 bg-white dark:bg-gray-800 p-8 md:p-12 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Commercial Plumbing Services</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Root Choice Plumbing also serves businesses, offices, and restaurants. We understand that plumbing issues can shut down your operations, so we offer priority commercial response.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {['Backflow Prevention', 'Grease Trap Cleaning', 'Commercial Water Heaters', 'Restroom Maintenance'].map(item => (
                   <li key={item} className="flex items-center gap-2 font-medium text-gray-800 dark:text-gray-200">
                     <div className="w-2 h-2 bg-brand-blue rounded-full"></div>
                     {item}
                   </li>
                ))}
              </ul>
              <Link to="/contact" className="inline-flex items-center gap-2 text-brand-blue dark:text-blue-400 font-bold hover:underline">
                Contact Commercial Team <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="flex-1 w-full h-64 md:h-80 bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden relative">
               <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop" alt="Commercial Plumbing" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;