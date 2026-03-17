
import React from 'react';
import { ShieldCheck, FileText, Search, Activity, Lock, CheckCircle } from 'lucide-react';

const Compliance: React.FC = () => {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary pt-32 pb-20 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Compliance & Standards</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Navigating the complex landscape of health IT regulations with expert audit and validation services.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-10">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-primary">Health IT Compliance and Audit</h2>
                <p className="text-gray-600 text-lg">
                  We conduct thorough audits of your existing infrastructure to identify gaps in data privacy, security, and operational standards.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  { icon: <Lock className="text-secondary" />, title: "Data Security Audit", desc: "Ensuring patient data is encrypted and access-controlled according to international best practices." },
                  { icon: <FileText className="text-secondary" />, title: "Regulatory Alignment", desc: "Mapping your workflows to HIPAA, GDPR, or local health ministry regulations." },
                  { icon: <Search className="text-secondary" />, title: "Vulnerability Scanning", desc: "Proactive identification of potential weak points in your hospital's digital perimeter." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-6 bg-surface rounded-2xl border border-gray-100 shadow-sm">
                    <div className="p-3 bg-white rounded-xl shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-xl mb-1">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-10">
               <div className="space-y-4">
                <h2 className="text-3xl font-bold text-primary">Health IT Standards</h2>
                <p className="text-gray-600 text-lg">
                  Adherence to global standards is non-negotiable for future-proof systems. We specialize in implementing standard clinical terminologies and exchange formats.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "HL7 v2 / v3", "HL7 FHIR", "DICOM (Imaging)", "LOINC (Laboratory)", "SNOMED CT", "ICD-10 / 11", "IHE Profiles", "OpenHIE Architecture"
                ].map(std => (
                  <div key={std} className="flex items-center gap-3 p-4 bg-primary text-white rounded-xl shadow-md hover:bg-secondary transition-colors duration-300">
                    <CheckCircle className="w-5 h-5 opacity-70" />
                    <span className="font-semibold">{std}</span>
                  </div>
                ))}
              </div>

              <div className="bg-orange-50 p-8 rounded-3xl border border-orange-100 flex items-center gap-6">
                 <div className="hidden md:block">
                   <ShieldCheck className="w-16 h-16 text-secondary" />
                 </div>
                 <div>
                   <h4 className="text-xl font-bold text-orange-900 mb-2">Quality Assurance Badge</h4>
                   <p className="text-orange-800 text-sm">All our implementations undergo rigorous UAT (User Acceptance Testing) to ensure 100% compliance with stated requirements.</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Partners/Icons placeholder */}
      <section className="py-20 bg-surface">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <h3 className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-12">Certified Standards & Audits</h3>
            <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale">
              {/* Using generic representative shapes for badges */}
              <div className="flex items-center gap-2"><div className="w-12 h-12 bg-gray-400 rounded-full"></div><span className="font-bold">ISO 27001</span></div>
              <div className="flex items-center gap-2"><div className="w-12 h-12 bg-gray-400 rounded-lg"></div><span className="font-bold">HIPAA Compliant</span></div>
              <div className="flex items-center gap-2"><div className="w-12 h-12 bg-gray-400 rotate-45"></div><span className="font-bold">GDPR Ready</span></div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Compliance;
