import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Info } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Transparent Pricing</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We believe in honest, upfront pricing. No hidden fees, no surprises. We quote the job before we start.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {/* Dispatch Fee */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 transition-colors">
             <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Standard Service Call</h3>
             <div className="text-3xl font-bold text-brand-blue dark:text-blue-400 mb-4">$89 <span className="text-base font-normal text-gray-500 dark:text-gray-400">/ visit</span></div>
             <p className="text-gray-600 dark:text-gray-300 mb-6">
               Includes a certified plumber arriving at your home, full diagnosis of the issue, and a guaranteed quote for the repair. Fee is <strong>waived</strong> if you proceed with the work.
             </p>
             <ul className="space-y-3">
               <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-green-500" /> Professional Diagnosis</li>
               <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-green-500" /> Upfront Quote</li>
               <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-green-500" /> Waived with Repair</li>
             </ul>
          </div>

           {/* Emergency Fee */}
           <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-action-red relative overflow-hidden transition-colors">
             <div className="absolute top-0 right-0 bg-action-red text-white text-xs font-bold px-3 py-1 rounded-bl-lg">EMERGENCY</div>
             <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Emergency Dispatch</h3>
             <div className="text-3xl font-bold text-action-red mb-4">$149 <span className="text-base font-normal text-gray-500 dark:text-gray-400">/ visit</span></div>
             <p className="text-gray-600 dark:text-gray-300 mb-6">
               For calls after hours (6pm-8am), weekends, or holidays. We prioritize your emergency to prevent damage to your home.
             </p>
             <ul className="space-y-3">
               <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-action-red" /> Immediate Response</li>
               <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-action-red" /> 24/7 Availability</li>
               <li className="flex items-center gap-2 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-action-red" /> Priority Status</li>
             </ul>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-gray-800 border border-blue-100 dark:border-gray-700 rounded-xl p-6 flex flex-col md:flex-row gap-6 items-start md:items-center max-w-4xl mx-auto transition-colors">
           <Info className="w-10 h-10 text-brand-blue dark:text-blue-400 shrink-0" />
           <div className="flex-grow">
             <h4 className="font-bold text-lg mb-1 text-gray-900 dark:text-white">How our pricing works</h4>
             <p className="text-gray-700 dark:text-gray-300 text-sm">
               Plumbing jobs vary greatly in complexity. Instead of guessing over the phone, we send a pro to assess the situation. They provide a flat-rate price for the total job. You approve the price before any work begins.
             </p>
           </div>
           <Link to="/booking" className="whitespace-nowrap bg-brand-blue text-white font-bold px-6 py-3 rounded-lg hover:bg-brand-dark transition-colors">
             Book an Estimate
           </Link>
        </div>
      </div>
    </div>
  );
};

export default Pricing;