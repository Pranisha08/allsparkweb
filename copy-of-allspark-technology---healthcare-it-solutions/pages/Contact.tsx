
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';
import { BRAND } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send to API
    console.log(formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-primary pt-32 pb-20 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Connect With Us</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Let's discuss how we can transform your hospital's digital infrastructure.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-primary">Get in Touch</h2>
              <p className="text-gray-600 leading-relaxed">
                Whether you're looking for a full implementation of Bahmni or need guidance on interoperability standards, our team is ready to assist.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: <MapPin className="text-secondary" />, title: "Our Location", text: BRAND.contact.address },
                { icon: <Phone className="text-secondary" />, title: "Phone Number", text: BRAND.contact.phone },
                { icon: <Mail className="text-secondary" />, title: "Email Address", text: BRAND.contact.email },
                { icon: <Clock className="text-secondary" />, title: "Business Hours", text: "Monday — Friday: 9am - 6pm" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface flex items-center justify-center flex-shrink-0 border border-gray-100 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">{item.title}</h4>
                    <p className="text-gray-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <h4 className="font-bold text-primary mb-4">Follow Our Journey</h4>
              <div className="flex gap-4">
                <a href={BRAND.contact.facebook} className="p-4 bg-surface rounded-2xl hover:bg-secondary hover:text-white transition-all text-primary border border-gray-100">
                  <Globe className="w-6 h-6" />
                </a>
                <a href={BRAND.contact.linkedin} className="p-4 bg-surface rounded-2xl hover:bg-secondary hover:text-white transition-all text-primary border border-gray-100">
                  <MessageSquare className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-secondary"></div>
              
              {submitted ? (
                <div className="text-center py-12 space-y-6 animate-fade-in">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-primary">Message Sent!</h3>
                  <p className="text-gray-600">Thank you for reaching out. Our team will get back to you within 24-48 hours.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-primary font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Full Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-5 py-4 bg-surface rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Email Address</label>
                      <input 
                        type="email" 
                        required
                        className="w-full px-5 py-4 bg-surface rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"
                        placeholder="john@hospital.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Subject</label>
                    <select 
                      className="w-full px-5 py-4 bg-surface rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    >
                      <option value="">Select an inquiry type</option>
                      <option value="implementation">System Implementation</option>
                      <option value="consulting">Compliance Consulting</option>
                      <option value="training">Staff Training</option>
                      <option value="support">Technical Support</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Message</label>
                    <textarea 
                      required
                      rows={5}
                      className="w-full px-5 py-4 bg-surface rounded-xl border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none resize-none"
                      placeholder="Tell us about your project requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-primary text-white py-5 rounded-xl font-bold text-lg hover:bg-secondary transition-all shadow-xl flex items-center justify-center gap-3 group"
                  >
                    Send Message <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <section className="h-[400px] w-full bg-gray-200 relative">
        <div className="absolute inset-0 flex items-center justify-center bg-gray-300">
           <div className="text-center space-y-2 p-8">
             <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
             <p className="font-bold text-primary">Allspark Technology Interactive Map</p>
             <p className="text-gray-600 text-sm">Kathmandu Head Office Location</p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
