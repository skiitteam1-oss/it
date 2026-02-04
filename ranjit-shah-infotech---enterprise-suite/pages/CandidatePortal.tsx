
import React, { useState } from 'react';
import { Candidate, ApplicationStatus } from '../types';

interface CandidatePortalProps {
  candidates: Candidate[];
}

export const CandidatePortal: React.FC<CandidatePortalProps> = ({ candidates }) => {
  const [email, setEmail] = useState('');
  const [result, setResult] = useState<Candidate | null>(null);
  const [error, setError] = useState('');

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const found = candidates.find(c => c.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setResult(found);
      setError('');
    } else {
      setResult(null);
      setError('No application found with this email. Please ensure you have applied.');
    }
  };

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case ApplicationStatus.APPROVED: return 'text-green-500 bg-green-500/10';
      case ApplicationStatus.OFFERED: return 'text-blue-500 bg-blue-500/10';
      case ApplicationStatus.REJECTED: return 'text-red-500 bg-red-500/10';
      case ApplicationStatus.REVIEWED: return 'text-yellow-500 bg-yellow-500/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="pt-32 pb-24 px-4 max-w-xl mx-auto">
      <div className="glass-morphism p-8 md:p-12 rounded-[2rem] shadow-2xl">
        <h1 className="text-3xl font-bold mb-2 text-center">Candidate <span className="text-blue-500">Dashboard</span></h1>
        <p className="text-gray-400 text-center mb-10">Check your application progress instantly.</p>

        <form onSubmit={handleCheck} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Registered Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:ring-2 focus:ring-blue-500 outline-none text-white"
              placeholder="e.g. rahul@example.com"
            />
          </div>
          <button 
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg"
          >
            Check Status
          </button>
        </form>

        {error && (
          <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-center">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-12 p-8 border border-white/10 rounded-2xl bg-white/5 animate-fade-in">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold">{result.name}</h3>
                <p className="text-gray-400 text-sm">{result.position}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${getStatusColor(result.status)}`}>
                {result.status}
              </span>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Applied Date:</span>
                <span className="text-gray-300">{new Date(result.appliedDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Interview Stage:</span>
                <span className="text-gray-300">{result.status === ApplicationStatus.PENDING ? 'Initial Screening' : 'Evaluation'}</span>
              </div>
            </div>

            {result.status === ApplicationStatus.OFFERED && (
              <div className="mt-8 p-4 bg-blue-600 rounded-xl text-center">
                <p className="font-bold mb-2">Offer Sent! 🎉</p>
                <p className="text-xs text-blue-100">Check your email for the official offer letter and onboarding instructions.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
