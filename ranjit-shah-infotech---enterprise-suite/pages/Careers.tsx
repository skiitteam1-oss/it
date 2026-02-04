
import React from 'react';

interface CareersProps {
  onNavigate: (page: string) => void;
}

export const Careers: React.FC<CareersProps> = ({ onNavigate }) => {
  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Join the <span className="gradient-text">Elite Squad</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">We're looking for passionate problem solvers and tech enthusiasts. Internships and full-time roles open for 2024/25 graduates.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
          <div className="glass-morphism p-8 rounded-3xl">
            <h2 className="text-2xl font-bold mb-4">Why Ranjit Shah Infotech?</h2>
            <ul className="space-y-4">
              {[
                'Work on high-traffic production environments.',
                'Direct mentorship from senior engineering leads.',
                'Flexible remote/hybrid work options.',
                'Stipend-based internships with PPO offers.',
                'Modern stack: React, TypeScript, Node, AWS.'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-check text-green-500 text-xs"></i>
                  </div>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-morphism p-8 rounded-3xl border border-yellow-500/20">
            <h2 className="text-2xl font-bold mb-4 text-yellow-500">Applicant Tracking System</h2>
            <p className="text-gray-400 mb-6">Already applied via our Google Form? Check your real-time application status here.</p>
            <button 
              onClick={() => onNavigate('candidate-portal')}
              className="w-full py-4 bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-500 font-bold rounded-xl transition-all border border-yellow-500/30"
            >
              Check My Status
            </button>
          </div>
        </div>

        <div className="glass-morphism p-1 rounded-3xl overflow-hidden shadow-2xl h-[600px] flex flex-col">
          <div className="p-6 bg-blue-600 flex justify-between items-center">
            <h3 className="font-bold text-lg">Application Form</h3>
            <span className="text-xs bg-white/20 px-2 py-1 rounded">Official External Portal</span>
          </div>
          <div className="flex-grow bg-white flex flex-col items-center justify-center text-gray-900 p-8 text-center">
            <i className="fab fa-google text-6xl text-blue-500 mb-6"></i>
            <h4 className="text-2xl font-bold mb-4">Apply via Google Forms</h4>
            <p className="mb-8 text-gray-600">Please click the button below to submit your resume and details. We use Google Forms for secure data collection.</p>
            <a 
              href="https://forms.google.com" // Placeholder - user should replace with their ID
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all"
            >
              Open Application Form
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
