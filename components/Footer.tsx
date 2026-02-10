import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Lock } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Root Choice Plumbing</h3>
            <p className="mb-4 text-gray-400">
              Your trusted local plumbing experts. We provide fast, reliable, and honest service 24 hours a day, 7 days a week.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-blue transition-colors"><Facebook className="w-6 h-6" /></a>
              <a href="#" className="hover:text-brand-blue transition-colors"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="hover:text-brand-blue transition-colors"><Twitter className="w-6 h-6" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-brand-blue transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li><Link to="/booking" className="hover:text-brand-blue transition-colors">Book Service</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-blue shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneClean}`} className="hover:text-white font-bold">{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-blue shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white break-all">{BUSINESS_INFO.email}</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Opening Hours</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-action-red shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Emergency Service</span>
                  <span className="text-sm">24 Hours / 7 Days</span>
                </div>
              </li>
              <li className="mt-4 text-sm text-gray-400">
                Standard appointment slots available Monday - Friday, 8am - 6pm.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Root Choice Plumbing. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
             <Link to="/admin" className="flex items-center gap-1 hover:text-gray-300 transition-colors opacity-40 hover:opacity-100">
               <Lock className="w-3 h-3" /> Admin
             </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;