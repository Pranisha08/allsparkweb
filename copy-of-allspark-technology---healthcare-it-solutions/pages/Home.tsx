
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, Shield, Zap, RefreshCw, BarChart3 } from 'lucide-react';
import { SERVICES, PARTNERS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="hero-gradient relative pt-32 pb-24 md:pt-48 md:pb-36 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-8">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                Open-Source <span className="text-secondary">Healthcare IT</span> Solutions for Hospitals.
              </h1>
              <p className="text-lg md:text-xl text-gray-200 max-w-xl leading-relaxed">
                We empower medical institutions with digital infrastructure that is flexible, standards-compliant, and built for interoperability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="px-8 py-4 bg-secondary text-white rounded-lg font-bold text-center hover:bg-orange-500 transition-all shadow-xl hover:-translate-y-1">
                  Contact Us
                </Link>
                <Link to="/services" className="px-8 py-4 bg-white/10 text-white backdrop-blur-sm border border-white/20 rounded-lg font-bold text-center hover:bg-white/20 transition-all">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="bg-white/5 p-4 rounded-3xl backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden animate-float">
                <img 
                  src="data:image/png;base64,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" 
                  alt="Healthcare IT Dashboard" 
                  className="rounded-2xl shadow-inner w-full h-auto object-cover opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners/Logos */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-400 text-sm font-semibold uppercase tracking-widest mb-10">Supporting Leading Open-Source Projects</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {PARTNERS.map((p) => (
              <img key={p.name} src={p.logo} alt={p.name} className="h-8 md:h-12 w-auto" />
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Why Allspark Technology?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We don't just provide software; we build the digital foundation for sustainable healthcare transformation.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Shield className="text-secondary" />, title: "Secure & Reliable", desc: "Enterprise-grade security for clinical data and patient privacy." },
              { icon: <Zap className="text-secondary" />, title: "Agile Implementation", desc: "Rapid deployment cycles tailored to specific hospital workflows." },
              { icon: <RefreshCw className="text-secondary" />, title: "Full Interoperability", desc: "Seamless data exchange across labs, pharmacies, and clinics." },
              { icon: <BarChart3 className="text-secondary" />, title: "Data Driven", desc: "Turn raw medical data into actionable clinical insights." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="mb-4 p-3 bg-secondary/10 rounded-xl inline-block group-hover:bg-secondary group-hover:text-white transition-colors">
                  {React.cloneElement(item.icon as React.ReactElement, { className: 'w-8 h-8' })}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Core Offerings</h2>
              <p className="text-gray-600 max-w-lg">Dedicated expertise in globally recognized open-source healthcare platforms.</p>
            </div>
            <Link to="/services" className="flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors">
              View All Services <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="relative overflow-hidden rounded-2xl group border border-gray-100 shadow-md">
                <div className="p-8 space-y-4">
                  <div className="text-secondary mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-primary">{service.title}</h3>
                  <p className="text-gray-600 line-clamp-3">{service.description}</p>
                  <ul className="space-y-2 pt-4">
                    {service.features.slice(0, 3).map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-white space-y-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <svg viewBox="0 0 100 100" className="w-48 h-48 fill-white">
                <path d="M50 10 L10 80 L90 80 Z" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold">Ready to modernize your health infrastructure?</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">Join the digital health revolution with expert support and implementation services.</p>
            <Link to="/contact" className="inline-block bg-secondary text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-500 transition-all shadow-lg hover:-translate-y-1">
              Start Your Journey Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
