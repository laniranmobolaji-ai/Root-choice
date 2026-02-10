import React from 'react';
import { Link } from 'react-router-dom';
import { Star, CheckCircle, Shield, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_LIST, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center text-white overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1581578731117-104f2a412727?q=80&w=2070&auto=format&fit=crop")',
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-action-red/90 text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6 animate-pulse">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              24/7 Emergency Service Available
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
              Trusted Plumbing Experts <span className="text-brand-blue bg-white/10 px-2">You Can Count On</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              Facing a plumbing disaster? Root Choice Plumbing delivers fast, reliable, and honest service. From leaks to installs, we handle it all.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="flex items-center justify-center gap-2 bg-action-red hover:bg-red-700 text-white px-6 py-4 rounded-lg text-lg font-bold transition-transform hover:scale-105 shadow-xl"
              >
                <Phone className="w-5 h-5 fill-current" />
                Call Now
              </a>
              <a 
                href={BUSINESS_INFO.whatsapp}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-action-green hover:bg-green-700 text-white px-6 py-4 rounded-lg text-lg font-bold transition-transform hover:scale-105 shadow-xl"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <Link 
                to="/booking"
                className="flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-dark text-white px-6 py-4 rounded-lg text-lg font-bold transition-transform hover:scale-105 shadow-xl"
              >
                Book Online
              </Link>
            </div>
            
            <div className="mt-8 flex items-center gap-2 text-yellow-400">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-white font-medium ml-2">{BUSINESS_INFO.rating} Rating ({BUSINESS_INFO.reviewCount} Reviews)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-brand-light dark:bg-gray-800 py-10 border-b border-gray-200 dark:border-gray-700 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <Shield className="w-8 h-8 text-brand-blue" />
              <span className="font-bold text-gray-800 dark:text-gray-200">Licensed & Insured</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <CheckCircle className="w-8 h-8 text-brand-blue" />
              <span className="font-bold text-gray-800 dark:text-gray-200">Guaranteed Work</span>
            </div>
             <div className="flex flex-col items-center gap-2">
              <Star className="w-8 h-8 text-brand-blue" />
              <span className="font-bold text-gray-800 dark:text-gray-200">5-Star Rated</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-brand-blue font-extrabold text-2xl leading-none">24/7</div>
              <span className="font-bold text-gray-800 dark:text-gray-200">Emergency Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Top Plumbing Services</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">We offer comprehensive plumbing solutions for residential and commercial properties. No job is too big or too small.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_LIST.slice(0, 3).map((service) => (
              <div key={service.id} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700">
                <div className="bg-brand-blue/10 dark:bg-brand-blue/20 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-brand-blue" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{service.description}</p>
                <Link to="/services" className="text-brand-blue font-bold flex items-center gap-1 hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="inline-block border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white font-bold py-3 px-8 rounded-lg transition-colors">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-brand-dark text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
            <Shield className="w-96 h-96" />
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="grid md:grid-cols-2 gap-12 items-center">
             <div>
               <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Neighbors Choose Root Choice Plumbing</h2>
               <div className="space-y-6">
                 <div className="flex gap-4">
                   <div className="bg-action-green rounded-full p-2 h-fit"><CheckCircle className="w-6 h-6 text-white" /></div>
                   <div>
                     <h4 className="text-xl font-bold mb-1">Honest, Upfront Pricing</h4>
                     <p className="text-gray-300">No hidden fees or surprises. We quote the job before we start.</p>
                   </div>
                 </div>
                 <div className="flex gap-4">
                   <div className="bg-action-green rounded-full p-2 h-fit"><CheckCircle className="w-6 h-6 text-white" /></div>
                   <div>
                     <h4 className="text-xl font-bold mb-1">Fast Response Time</h4>
                     <p className="text-gray-300">We prioritize emergencies and arrive on time, every time.</p>
                   </div>
                 </div>
                 <div className="flex gap-4">
                   <div className="bg-action-green rounded-full p-2 h-fit"><CheckCircle className="w-6 h-6 text-white" /></div>
                   <div>
                     <h4 className="text-xl font-bold mb-1">Clean & Respectful</h4>
                     <p className="text-gray-300">We treat your home with respect, wearing shoe covers and cleaning up our mess.</p>
                   </div>
                 </div>
               </div>
             </div>
             <div className="relative">
               <img 
                 src="https://images.unsplash.com/photo-1621905476059-5f34604809f6?q=80&w=1974&auto=format&fit=crop" 
                 alt="Plumber fixing sink" 
                 className="rounded-lg shadow-2xl border-4 border-white/10"
               />
               <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 text-gray-900 dark:text-white p-6 rounded-lg shadow-xl hidden md:block">
                 <p className="text-3xl font-bold text-brand-blue mb-1">82+</p>
                 <p className="font-semibold text-gray-600 dark:text-gray-400">5-Star Reviews</p>
               </div>
             </div>
           </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">What Our Customers Say</h2>
            <div className="flex justify-center items-center gap-2 mb-4">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">5.0</span>
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-gray-500 dark:text-gray-400">Based on 82 reviews</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-700 dark:text-gray-300 italic mb-6 flex-grow">"{testimonial.text}"</p>
                <div className="mt-auto">
                  <p className="font-bold text-gray-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-brand-blue text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Need a Plumber Now?</h2>
          <p className="text-xl text-blue-100 mb-8">Don't let a small leak turn into a big problem. Contact us today for fast, professional service.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <a 
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="bg-white text-brand-blue hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-bold transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" /> Call Now
              </a>
             <a 
                href={BUSINESS_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-action-green text-white hover:bg-green-600 px-8 py-4 rounded-lg text-lg font-bold transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>
             <Link 
                to="/booking"
                className="bg-brand-dark border-2 border-brand-dark hover:bg-transparent hover:border-white px-8 py-4 rounded-lg text-lg font-bold transition-colors"
              >
                Book Online
              </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;