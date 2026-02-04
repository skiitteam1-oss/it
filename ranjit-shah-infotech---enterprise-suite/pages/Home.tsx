
import React from 'react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="relative pt-20">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]"></div>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8 animate-bounce">
          <span className="text-blue-400 text-sm font-bold uppercase tracking-widest">Next-Gen IT Solutions</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight">
          Pioneering the Digital <br />
          <span className="gradient-text">Transformation Journey</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
          At Ranjit Shah Infotech, we craft cutting-edge software, apps, and digital experiences that scale. From UI/UX design to enterprise server infrastructure, we are your growth partners.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <button 
            onClick={() => onNavigate('contact')}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-blue-500/25 w-full sm:w-auto transform hover:-translate-y-1"
          >
            Start Your Project
          </button>
          <button 
            onClick={() => onNavigate('services')}
            className="px-8 py-4 glass-morphism text-white font-bold rounded-xl transition-all w-full sm:w-auto transform hover:-translate-y-1"
          >
            Explore Services
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Projects Delivered', value: '250+' },
            { label: 'Happy Clients', value: '120+' },
            { label: 'Countries Served', value: '15+' },
            { label: 'Experts in Team', value: '45+' },
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 glass-morphism rounded-2xl">
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Specializations</h2>
          <p className="text-gray-400">Integrated services to power your business from scratch to scale.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Software Development', icon: 'fa-code', desc: 'Custom enterprise ERPs, CRMs, and high-performance software systems.' },
            { title: 'Mobile & Web Apps', icon: 'fa-mobile-screen', desc: 'Scalable React/Node.js web apps and cross-platform Flutter mobile applications.' },
            { title: 'Infrastructure & SEO', icon: 'fa-server', desc: 'Robust server setups coupled with aggressive digital marketing and SEO strategies.' }
          ].map((s, i) => (
            <div key={i} className="group p-8 glass-morphism rounded-3xl transition-all hover:bg-white/5 border-b-4 border-transparent hover:border-blue-500 cursor-pointer">
              <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <i className={`fas ${s.icon} text-2xl text-blue-500`}></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{s.desc}</p>
              <button className="text-blue-500 font-bold flex items-center gap-2 hover:gap-4 transition-all" onClick={() => onNavigate('services')}>
                Read More <i className="fas fa-arrow-right text-sm"></i>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Recruitment CTA */}
      <section className="bg-blue-600/10 py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to jumpstart your career?</h2>
          <p className="text-lg text-gray-300 mb-10">We are actively hiring interns and entry-level developers from top colleges. Join the innovation hub.</p>
          <button 
            onClick={() => onNavigate('careers')}
            className="px-10 py-4 bg-white text-blue-900 font-extrabold rounded-full hover:bg-gray-100 transition-all shadow-xl"
          >
            Apply Now
          </button>
        </div>
      </section>
    </div>
  );
};
