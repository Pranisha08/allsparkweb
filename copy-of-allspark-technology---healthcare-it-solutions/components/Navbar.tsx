
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'HealthIT', path: '/health-it' },
    { name: 'Compliance', path: '/compliance' },
    { name: 'Contact', path: '/contact' },
  ];

  const Logo = () => (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 100 100" className="w-10 h-10">
        <path d="M50 10 L10 80 L90 80 Z" fill="#4A2B82" />
        <path d="M50 40 L30 80 L70 80 Z" fill="#F29124" />
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="font-bold text-primary tracking-tight text-xl">ALLSPARK</span>
        <span className="font-medium text-secondary text-[10px] tracking-widest uppercase">Technology</span>
      </div>
    </div>
  );

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 bg-white ${scrolled ? 'shadow-md py-2' : 'shadow-sm py-3'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" onClick={() => setIsOpen(false)}>
            <Logo />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-200 hover:text-secondary ${
                  location.pathname === link.path ? 'text-primary border-b-2 border-secondary' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/team"
              className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-secondary transition-colors duration-300 shadow-lg"
            >
              Team
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-primary focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full bg-white transition-all duration-300 ease-in-out ${isOpen ? 'top-16 opacity-100' : '-top-[500px] opacity-0'} shadow-xl`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-semibold text-gray-700 hover:text-primary hover:bg-gray-50 border-b border-gray-100"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/team"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-primary text-white px-6 py-3 rounded-md font-semibold mt-4 shadow-md"
          >
            Team
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
