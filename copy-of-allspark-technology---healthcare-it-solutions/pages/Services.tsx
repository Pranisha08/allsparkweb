
import React from 'react';
import { SERVICES } from '../constants';
import { CheckCircle2, ChevronRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="bg-primary pt-32 pb-20 text-white text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Services</h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">Comprehensive open-source solutions for every layer of healthcare IT.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="space-y-24">
          {SERVICES.map((service, index) => (
            <div key={service.id} className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:w-1/2 space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-bold tracking-wider uppercase">
                  {service.icon} <span>Solution</span>
                </div>
                <h2 className="text-4xl font-bold text-primary">{service.title}</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {service.description} Our expertise ensures that these powerful open-source tools are not just installed, but optimized for your unique clinical context.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map(feature => (
                    <div key={feature} className="flex items-center gap-3 bg-surface p-4 rounded-xl border border-gray-100">
                      <CheckCircle2 className="text-secondary w-5 h-5 flex-shrink-0" />
                      <span className="font-medium text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="relative">
                  <div className="absolute -inset-4 bg-secondary/10 rounded-3xl transform -rotate-3 blur-2xl"></div>
                  <img 
                    // src={`https://picsum.photos/seed/${service.id}/800/600`} 
                    alt={service.title} 
                    className="relative rounded-2xl shadow-2xl object-cover w-full h-[400px]" 
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
