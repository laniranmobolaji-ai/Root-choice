import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, UserCheck, HeartHandshake } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-200">
      {/* Header */}
      <div className="bg-gray-100 dark:bg-gray-800 py-16 text-center transition-colors duration-200">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">About Root Choice Plumbing</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">Your Local Plumbing Experts Since 2015</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Story */}
        <div className="prose prose-lg mx-auto text-gray-600 dark:text-gray-300 mb-16">
          <p className="lead text-xl text-gray-800 dark:text-gray-100 font-medium mb-6">
            At Root Choice Plumbing, we believe that finding a reliable plumber shouldn't be stressful. We started this business with a simple mission: to provide honest, high-quality plumbing services to our local community.
          </p>
          <p className="mb-4">
            Based in the heart of the Jackson area, we are a locally owned and operated business. We understand the unique plumbing challenges of the homes in this region, from older piping systems to modern efficiency upgrades.
          </p>
          <p>
            Our team consists of fully licensed and insured professionals who take pride in their craft. When you call Root Choice, you aren't just getting a fix; you're getting peace of mind.
          </p>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 border dark:border-gray-700 rounded-xl bg-blue-50/50 dark:bg-gray-800 transition-colors">
            <div className="bg-white dark:bg-gray-700 p-4 rounded-full w-fit mx-auto shadow-sm mb-4">
              <ShieldCheck className="w-8 h-8 text-brand-blue dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Integrity</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">We provide upfront pricing and never upsell services you don't need.</p>
          </div>
          <div className="text-center p-6 border dark:border-gray-700 rounded-xl bg-blue-50/50 dark:bg-gray-800 transition-colors">
            <div className="bg-white dark:bg-gray-700 p-4 rounded-full w-fit mx-auto shadow-sm mb-4">
              <UserCheck className="w-8 h-8 text-brand-blue dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Professionalism</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Uniformed technicians, shoe covers, and clean workspaces are our standard.</p>
          </div>
          <div className="text-center p-6 border dark:border-gray-700 rounded-xl bg-blue-50/50 dark:bg-gray-800 transition-colors">
            <div className="bg-white dark:bg-gray-700 p-4 rounded-full w-fit mx-auto shadow-sm mb-4">
              <HeartHandshake className="w-8 h-8 text-brand-blue dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Reliability</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">We show up on time, 24/7, ready to solve your problem immediately.</p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-brand-blue text-white rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Ready to work with the best?</h2>
            <p className="mb-8 text-blue-100">Experience the Root Choice difference today.</p>
            <Link to="/contact" className="inline-block bg-white text-brand-blue font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;