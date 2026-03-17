
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Globe } from 'lucide-react';
import { BRAND, SERVICES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
             <div className="flex items-center gap-2">
              <svg viewBox="0 0 100 100" className="w-10 h-10">
                <path d="M50 10 L10 80 L90 80 Z" fill="#FFFFFF" />
                <path d="M50 40 L30 80 L70 80 Z" fill="#F29124" />
              </svg>
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-white tracking-tight text-xl uppercase">ALLSPARK</span>
                <span className="font-medium text-secondary text-[10px] tracking-widest uppercase">Technology</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              We deliver the best open-source Healthcare IT applications tailored for modern medical facilities. Specializing in interoperability and standards-compliant systems.
            </p>
            <div className="flex space-x-4">
              <a href={BRAND.contact.facebook} className="p-2 bg-gray-800 rounded-full hover:bg-secondary transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={BRAND.contact.instagram} className="p-2 bg-gray-800 rounded-full hover:bg-secondary transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={BRAND.contact.linkedin} className="p-2 bg-gray-800 rounded-full hover:bg-secondary transition-colors duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-gray-800 pb-2">Navigation</h3>
            <ul className="space-y-4">
              {['Home', 'Services', 'HealthIT', 'Compliance', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item === 'Home' ? '' : item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-secondary transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-gray-800 pb-2">Solutions</h3>
            <ul className="space-y-4">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to="/services" className="text-gray-400 hover:text-secondary transition-colors duration-200">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-gray-800 pb-2">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-gray-400 text-sm">{BRAND.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-gray-400 text-sm">{BRAND.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-gray-400 text-sm">{BRAND.contact.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-gray-400 text-sm">www.allsparknp.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs gap-4">
          <p>&copy; {new Date().getFullYear()} Allspark Technology. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
