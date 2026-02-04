
import React, { useState } from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isAdminLoggedIn: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, isAdminLoggedIn }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Careers', id: 'careers' },
    { name: 'Verify', id: 'verify-certificate' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 glass-morphism border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-blue-600 p-2 rounded-lg mr-3">
              <i className="fas fa-microchip text-white text-xl"></i>
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-white block leading-none">RANJIT SHAH</span>
              <span className="text-xs font-semibold text-blue-400 tracking-widest uppercase">INFOTECH</span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`${
                    currentPage === link.id
                      ? 'text-blue-500 border-b-2 border-blue-500'
                      : 'text-gray-300 hover:text-white'
                  } px-3 py-2 text-sm font-medium transition-colors`}
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => onNavigate('admin-dashboard')}
                className={`bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/20`}
              >
                {isAdminLoggedIn ? 'Dashboard' : 'Portal'}
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden glass-morphism absolute w-full animate-slide-down">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => { onNavigate(link.id); setIsOpen(false); }}
                className="text-gray-300 hover:text-white block px-3 py-4 text-base font-medium border-b border-white/5 w-full"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => { onNavigate('admin-dashboard'); setIsOpen(false); }}
              className="w-full bg-blue-600 text-white px-3 py-4 text-base font-bold"
            >
              {isAdminLoggedIn ? 'Admin Dashboard' : 'Client/Admin Portal'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
