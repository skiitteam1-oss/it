
import React, { useState } from 'react';
import { Certificate } from '../types';

interface VerifyCertificateProps {
  certificates: Certificate[];
}

export const VerifyCertificate: React.FC<VerifyCertificateProps> = ({ certificates }) => {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState<Certificate | null>(null);
  const [searched, setSearched] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const found = certificates.find(c => c.id.toUpperCase() === certId.toUpperCase());
    setResult(found || null);
    setSearched(true);
  };

  return (
    <div className="pt-32 pb-24 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Certificate <span className="gradient-text">Verification</span></h1>
        <p className="text-gray-400 max-w-xl mx-auto text-lg">Validate the authenticity of internship certificates issued by Ranjit Shah Infotech.</p>
      </div>

      <div className="glass-morphism p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
        <form onSubmit={handleVerify} className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-grow relative">
            <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"></i>
            <input 
              type="text" 
              required
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-5 focus:ring-2 focus:ring-blue-500 outline-none text-xl font-mono"
              placeholder="Enter Certificate ID (e.g. CERT-ABCD)"
            />
          </div>
          <button 
            type="submit"
            className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-blue-500/25 whitespace-nowrap"
          >
            Verify Now
          </button>
        </form>

        {searched && (
          <div className="animate-fade-in">
            {result ? (
              <div className="bg-green-500/10 border border-green-500/20 rounded-3xl p-8 text-center">
                <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                  <i className="fas fa-check-circle"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Valid Certificate</h3>
                <p className="text-green-500 font-bold mb-8 uppercase tracking-widest text-sm">Authenticity Verified</p>
                
                <div className="grid grid-cols-2 gap-8 text-left max-w-md mx-auto p-6 bg-white/5 rounded-2xl border border-white/5">
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase mb-1">Candidate Name</p>
                    <p className="font-bold text-white">{result.candidateName}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase mb-1">Position</p>
                    <p className="font-bold text-white">{result.position}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase mb-1">Issue Date</p>
                    <p className="font-bold text-white">{result.issueDate}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase mb-1">Reference ID</p>
                    <p className="font-mono text-blue-400 font-bold">{result.id}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-8 text-center">
                <div className="w-16 h-16 bg-red-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                  <i className="fas fa-exclamation-triangle"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Invalid ID</h3>
                <p className="text-gray-400">We could not find a record matching this Certificate ID. Please verify the ID and try again.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-20 grid md:grid-cols-3 gap-8">
        {[
          { icon: 'fa-shield-halved', title: 'Tamper Proof', desc: 'Secure blockchain-inspired ID generation system.' },
          { icon: 'fa-bolt', title: 'Instant Verification', desc: 'Real-time database lookup for employer validation.' },
          { icon: 'fa-file-contract', title: 'Official Status', desc: 'Directly linked to our internal HR tracking system.' },
        ].map((feat, i) => (
          <div key={i} className="text-center p-6 glass-morphism rounded-3xl">
            <i className={`fas ${feat.icon} text-3xl text-blue-500 mb-4`}></i>
            <h4 className="font-bold mb-2">{feat.title}</h4>
            <p className="text-sm text-gray-400">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
