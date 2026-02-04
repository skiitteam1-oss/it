
import React from 'react';

export const ServicesPage: React.FC = () => {
  const services = [
    { name: 'Software Development', icon: 'fa-terminal', desc: 'Robust enterprise applications tailored to your business logic.' },
    { name: 'Mobile App Design', icon: 'fa-phone-flip', desc: 'Native and Hybrid app development for iOS and Android.' },
    { name: 'Web Engineering', icon: 'fa-globe', desc: 'Modern SPA development using React, Angular, and Vue.' },
    { name: 'UI/UX Design', icon: 'fa-bezier-curve', desc: 'User-centric research and pixel-perfect interface design.' },
    { name: 'Remote IT Support', icon: 'fa-headset', desc: '24/7 technical monitoring and remote troubleshooting.' },
    { name: 'Server Infrastructure', icon: 'fa-database', desc: 'On-premise and cloud server architecture and management.' },
    { name: 'Digital Marketing', icon: 'fa-bullhorn', desc: 'Data-driven growth hacking and brand awareness campaigns.' },
    { name: 'SEO Optimization', icon: 'fa-magnifying-glass-chart', desc: 'Advanced search ranking strategies for global visibility.' },
    { name: 'Social Media Growth', icon: 'fa-thumbs-up', desc: 'Viral marketing and engagement optimization (Likes/Followers).' },
  ];

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our <span className="gradient-text">Excellence</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">Comprehensive tech solutions designed to take your enterprise to the next level.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div key={idx} className="glass-morphism p-8 rounded-3xl transition-transform hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-colors">
              <i className={`fas ${service.icon} text-3xl text-blue-500`}></i>
            </div>
            <h3 className="text-2xl font-bold mb-3">{service.name}</h3>
            <p className="text-gray-400 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-24 p-12 glass-morphism rounded-[3rem] border border-blue-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <i className="fas fa-rocket text-9xl text-blue-500"></i>
        </div>
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-3xl font-bold mb-6">Custom Enterprise Solutions</h2>
          <p className="text-gray-300 text-lg mb-8">Need something specifically tailored for your business? We offer bespoke consultancy and development services for large-scale operations.</p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-blue-500/10 px-4 py-2 rounded-lg text-blue-400">
              <i className="fas fa-check-circle"></i> <span>Cloud Migration</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-500/10 px-4 py-2 rounded-lg text-blue-400">
              <i className="fas fa-check-circle"></i> <span>Security Audits</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-500/10 px-4 py-2 rounded-lg text-blue-400">
              <i className="fas fa-check-circle"></i> <span>API Integrations</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
