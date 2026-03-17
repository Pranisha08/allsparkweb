
import React from 'react';
import { Linkedin, Mail, Twitter } from 'lucide-react';

const Team: React.FC = () => {
  const teamMembers = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief Medical Information Officer',
      image: 'https://picsum.photos/seed/sarah/400/400',
      bio: 'Expert in clinical informatics with over 15 years of experience in hospital digital transformation.',
      linkedin: '#',
      twitter: '#',
      email: 'sarah@allsparktech.com'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Head of Engineering',
      image: 'https://picsum.photos/seed/michael/400/400',
      bio: 'Specialist in open-source health platforms like Bahmni and OpenMRS, focusing on scalable infrastructure.',
      linkedin: '#',
      twitter: '#',
      email: 'michael@allsparktech.com'
    },
    {
      name: 'Amina Okafor',
      role: 'Health Data Standards Lead',
      image: 'https://picsum.photos/seed/amina/400/400',
      bio: 'Leading expert in HL7 FHIR and interoperability standards for global health systems.',
      linkedin: '#',
      twitter: '#',
      email: 'amina@allsparktech.com'
    },
    {
      name: 'David Park',
      role: 'Compliance & Security Director',
      image: 'https://picsum.photos/seed/david/400/400',
      bio: 'Ensuring all implementations meet HIPAA and international data protection regulations.',
      linkedin: '#',
      twitter: '#',
      email: 'david@allsparktech.com'
    }
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Our Expert Team</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the dedicated professionals driving innovation in healthcare IT and open-source medical solutions.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden rounded-2xl mb-6 shadow-lg transition-transform duration-300 group-hover:-translate-y-2">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full aspect-square object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a href={member.linkedin} className="p-2 bg-white rounded-full text-primary hover:bg-secondary hover:text-white transition-colors">
                      <Linkedin size={20} />
                    </a>
                    <a href={member.twitter} className="p-2 bg-white rounded-full text-primary hover:bg-secondary hover:text-white transition-colors">
                      <Twitter size={20} />
                    </a>
                    <a href={`mailto:${member.email}`} className="p-2 bg-white rounded-full text-primary hover:bg-secondary hover:text-white transition-colors">
                      <Mail size={20} />
                    </a>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-secondary font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-primary py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8 italic font-serif">"Our mission is to bridge the gap between technology and healthcare, ensuring every hospital has access to world-class digital tools."</h2>
          <div className="w-20 h-1 bg-secondary mx-auto"></div>
        </div>
      </section>
    </div>
  );
};

export default Team;
