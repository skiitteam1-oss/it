
import React from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#020617] pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="bg-blue-600 p-2 rounded-lg mr-3">
                <i className="fas fa-microchip text-white text-xl"></i>
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white block leading-none">RANJIT SHAH</span>
                <span className="text-xs font-semibold text-blue-400 tracking-widest uppercase">INFOTECH</span>
              </div>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Leading the digital frontier with innovative software engineering, creative design, and strategic digital marketing. Transform your ideas into enterprise-grade realities.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'linkedin', 'instagram', 'github'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full glass-morphism flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all text-gray-400">
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Careers', 'Contact', 'Verify Certificate', 'Candidate Portal'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => onNavigate(item.toLowerCase().replace(' ', '-'))}
                    className="text-gray-400 hover:text-blue-500 transition-colors text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Software Solutions</li>
              <li>App Development</li>
              <li>UI/UX Design</li>
              <li>Server Infrastructure</li>
              <li>SEO & Marketing</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Ranjit Shah Infotech. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
