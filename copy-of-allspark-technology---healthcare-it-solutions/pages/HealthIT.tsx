
import React from 'react';
import { Link } from 'react-router-dom';
// Added ChevronRight to the imports from lucide-react
import { Layers, Network, Zap, UserPlus, Database, Share2, ChevronRight } from 'lucide-react';

const HealthIT: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-surface pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary mb-6">Digital Health <span className="text-secondary">Transformation</span></h1>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            Beyond basic records, we build connected health ecosystems that put patients at the center of care through robust data standards and modern interoperability.
          </p>
        </div>
      </section>

      {/* Interoperability Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
               <div className="absolute -top-10 -left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
               <img 
                src="https://fire.ly/wp-content/uploads/2022/09/what-is-fhir.jpg" 
                alt="Interoperability Visual" 
                className="relative rounded-3xl shadow-2xl z-10"
               />
               <div className="absolute -bottom-6 -right-6 bg-primary p-8 rounded-2xl shadow-xl z-20 text-white hidden md:block max-w-xs">
                 <p className="font-bold text-xl mb-2">FHIR & HL7 Standards</p>
                 <p className="text-xs text-gray-300 uppercase tracking-widest">Industry Compliance Guaranteed</p>
               </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Interoperability Consultation</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Interoperability is the heartbeat of a modern health system. We provide strategic consulting to ensure your systems (EHR, LIS, RIS, ERP) talk to each other using international standards.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Standardized Data Exchange", desc: "Implementing HL7 FHIR and OpenHIE principles for seamless flow." },
                  { title: "Shared Health Records", desc: "Developing central patient repositories for longitudinal care tracking." },
                  { title: "Lab-Clinic Integration", desc: "Automating result delivery from lab to clinical bedside in real-time." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Network className="text-secondary w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Implementation Benefits */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Why Choose Open Source?</h2>
            <p className="text-gray-600 mt-4">The advantages of community-driven health software are undeniable.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Database />, title: "No Vendor Lock-in", desc: "You own your data and your infrastructure. No expensive monthly subscriptions per patient seat." },
              { icon: <UserPlus />, title: "Community Driven", desc: "Benefit from global innovation and security patches from thousands of developers worldwide." },
              { icon: <Layers />, title: "Customizable Workflows", desc: "Modify the software to fit your hospital, not the other way around. Pure flexibility for clinical excellence." }
            ].map((benefit, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center mb-6">
                  {React.cloneElement(benefit.icon as React.ReactElement, { className: 'w-7 h-7' })}
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Teaser */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12 text-primary">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { title: "District Hospital Deployment", result: "30% increase in patient throughput via digital triage implementation using OpenMRS." },
              { title: "National Lab Integration", result: "Reduced turnaround time for infectious disease results by 48 hours with OpenELIS." }
            ].map((caseStudy, idx) => (
              <div key={idx} className="text-left bg-surface rounded-3xl p-8 border-l-8 border-secondary">
                <h4 className="text-xl font-bold text-primary mb-4">{caseStudy.title}</h4>
                <p className="text-gray-600 italic">"{caseStudy.result}"</p>
                <Link to="/contact" className="mt-6 inline-flex items-center gap-1 text-primary font-bold hover:underline">
                  Read full case study <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthIT;
