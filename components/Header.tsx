import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, Calendar, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../constants';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md transition-colors duration-200 border-b dark:border-gray-800">
      {/* Top Bar for Desktop */}
      <div className="hidden md:flex justify-between items-center bg-brand-dark text-white px-6 py-2 text-sm font-medium">
        <div className="flex gap-4">
          <span>Available 24/7 for Emergencies</span>
          <span>•</span>
          <span>{BUSINESS_INFO.address}</span>
        </div>
        <div className="flex gap-4 items-center">
          <a 
            href={BUSINESS_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-action-green transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Us
          </a>
          <span className="opacity-50">|</span>
          <a href={`tel:${BUSINESS_INFO.phoneClean}`} className="hover:text-action-red transition-colors flex items-center gap-1">
            <PhoneCall className="w-4 h-4" />
            Call Now: {BUSINESS_INFO.phone}
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
            <div className="bg-brand-blue p-2 rounded-lg shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {/* Water Droplet Shape */}
                <path d="M12 2.5C7.2 8.3 4 11.8 4 15.5c0 4.4 3.6 8 8 8s8-3.6 8-8c0-3.7-3.2-7.2-8-13z" />
                {/* Root/Pipe Connection Inner Detail */}
                <path d="M12 10v9" />
                <path d="M12 15l-3.5 3.5" />
                <path d="M12 15l3.5 3.5" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-brand-blue dark:text-white leading-tight tracking-tight">ROOT CHOICE</span>
              <span className="text-xs font-bold text-gray-500 dark:text-brand-light tracking-[0.2em] uppercase">Plumbing</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${
                  isActive(link.path) ? 'text-brand-blue font-bold' : 'text-gray-600 dark:text-gray-300 font-medium'
                } hover:text-brand-blue dark:hover:text-brand-light transition-colors`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/booking"
              className="bg-brand-blue text-white px-5 py-2.5 rounded-full font-bold hover:bg-brand-dark transition-colors flex items-center gap-2 shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              Book Online
            </Link>
            <ThemeToggle />
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
             <ThemeToggle />
             <a href={BUSINESS_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="p-2 bg-action-green text-white rounded-full">
                <MessageCircle className="w-5 h-5" />
             </a>
             <a href={`tel:${BUSINESS_INFO.phoneClean}`} className="mr-2 p-2 bg-action-red text-white rounded-full animate-pulse">
                <PhoneCall className="w-5 h-5" />
             </a>
            <button
              onClick={toggleMenu}
              className="text-gray-700 dark:text-gray-200 hover:text-brand-blue focus:outline-none"
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  isActive(link.path) ? 'bg-blue-50 dark:bg-gray-800 text-brand-blue' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/booking"
              onClick={closeMenu}
              className="block w-full text-center mt-4 bg-brand-blue text-white px-4 py-3 rounded-lg font-bold"
            >
              Book Service Online
            </Link>
            <a 
              href={BUSINESS_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center mt-2 bg-action-green text-white px-4 py-3 rounded-lg font-bold flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;