
import React, { useState } from 'react';
import { Candidate, ApplicationStatus, UserRole, Certificate, ContactMessage } from '../types';
import { getCandidateInsight } from '../services/gemini';
import { CertificateModal } from '../components/CertificateModal';

interface AdminDashboardProps {
  candidates: Candidate[];
  setCandidates: React.Dispatch<React.SetStateAction<Candidate[]>>;
  certificates: Certificate[];
  setCertificates: React.Dispatch<React.SetStateAction<Certificate[]>>;
  role: UserRole;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  candidates, 
  setCandidates, 
  certificates, 
  setCertificates, 
  role, 
  onLogout 
}) => {
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [viewingCertificate, setViewingCertificate] = useState<Certificate | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Simulated Service Requests (New Clients)
  const [serviceRequests] = useState<ContactMessage[]>([
    { id: '1', name: 'John Smith', email: 'john@corp.com', subject: 'Software Project', message: 'Interested in a new ERP system.', date: new Date().toISOString() },
    { id: '2', name: 'Alice Lee', email: 'alice@start.io', subject: 'Mobile App', message: 'Need a Flutter developer for an MVP.', date: new Date().toISOString() }
  ]);

  const [newCandidate, setNewCandidate] = useState({ name: '', email: '', position: '', college: '', notes: '' });

  const updateStatus = (id: string, status: ApplicationStatus) => {
    setCandidates(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    if (selectedCandidate?.id === id) {
      setSelectedCandidate(prev => prev ? { ...prev, status } : null);
    }
  };

  const handleAddCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    const candidate: Candidate = {
      ...newCandidate,
      id: Math.random().toString(36).substr(2, 9),
      status: ApplicationStatus.PENDING,
      appliedDate: new Date().toISOString()
    };
    setCandidates(prev => [...prev, candidate]);
    setIsAddModalOpen(false);
    setNewCandidate({ name: '', email: '', position: '', college: '', notes: '' });
  };

  const generateCertificate = (candidate: Candidate) => {
    const existing = certificates.find(c => c.candidateId === candidate.id);
    if (existing) {
      setViewingCertificate(existing);
      return;
    }

    const newCert: Certificate = {
      id: `CERT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      candidateId: candidate.id,
      candidateName: candidate.name,
      position: candidate.position,
      issueDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      verifyCode: Math.random().toString(36).substr(2, 6).toUpperCase()
    };

    setCertificates(prev => [...prev, newCert]);
    setViewingCertificate(newCert);
    updateStatus(candidate.id, ApplicationStatus.COMPLETED);
  };

  const fetchAiInsight = async (candidate: Candidate) => {
    setIsAiLoading(true);
    setAiInsight('');
    const insight = await getCandidateInsight(candidate.name, candidate.position, candidate.notes);
    setAiInsight(insight);
    setIsAiLoading(false);
  };

  const stats = {
    total: candidates.length,
    pending: candidates.filter(c => c.status === ApplicationStatus.PENDING).length,
    completed: candidates.filter(c => c.status === ApplicationStatus.COMPLETED).length,
    offered: candidates.filter(c => c.status === ApplicationStatus.OFFERED).length,
  };

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
      {/* Sidebar Stats */}
      <aside className="w-full md:w-64 space-y-6">
        <div className="glass-morphism p-6 rounded-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold">RS</div>
            <div>
              <p className="text-sm font-bold">{role} Access</p>
              <button onClick={onLogout} className="text-xs text-red-400 hover:text-red-300 underline">Logout</button>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-xs text-gray-500 uppercase font-bold">Total Applicants</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <div className="p-3 bg-yellow-500/10 rounded-xl">
              <p className="text-xs text-yellow-500 uppercase font-bold">New (Pending)</p>
              <p className="text-2xl font-bold text-yellow-500">{stats.pending}</p>
            </div>
            <div className="p-3 bg-green-500/10 rounded-xl">
              <p className="text-xs text-green-500 uppercase font-bold">Interns Completed</p>
              <p className="text-2xl font-bold text-green-500">{stats.completed}</p>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <p className="text-xs text-blue-500 uppercase font-bold">Offers Sent</p>
              <p className="text-2xl font-bold text-blue-500">{stats.offered}</p>
            </div>
          </div>
        </div>

        {/* Services Request View Link */}
        <div className="p-6">
           <h3 className="text-blue-400 font-bold mb-2 cursor-pointer hover:underline text-center">Services request view<br/>new client</h3>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-3xl font-bold">ATS Pipeline</h1>
          <div className="flex flex-wrap gap-2">
             <button 
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20"
             >
               <i className="fas fa-plus"></i> Add Intern Candidate
             </button>
             <button 
              className="px-4 py-2 bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border border-purple-500/30"
             >
               <i className="fas fa-file-invoice"></i> Certificate Generate
             </button>
             <div className="flex gap-1">
                <button className="bg-white/5 p-2 rounded-lg hover:bg-white/10"><i className="fas fa-filter text-xs"></i></button>
                <button className="bg-white/5 p-2 rounded-lg hover:bg-white/10"><i className="fas fa-download text-xs"></i></button>
             </div>
          </div>
        </div>

        <div className="glass-morphism rounded-3xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-gray-500">Candidate</th>
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-gray-500">Role</th>
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-gray-500">Status</th>
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((c) => (
                <tr key={c.id} className="border-b border-white/5 hover:bg-white/5 cursor-pointer" onClick={() => setSelectedCandidate(c)}>
                  <td className="p-4">
                    <p className="font-bold">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.email}</p>
                  </td>
                  <td className="p-4 text-sm text-gray-300">{c.position}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      c.status === ApplicationStatus.APPROVED ? 'bg-green-500/20 text-green-500' : 
                      c.status === ApplicationStatus.COMPLETED ? 'bg-purple-500/20 text-purple-500' :
                      c.status === ApplicationStatus.PENDING ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2 items-center">
                      {(c.status === ApplicationStatus.APPROVED || c.status === ApplicationStatus.COMPLETED) && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); generateCertificate(c); }}
                          className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-[10px] font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/20 flex items-center gap-1.5"
                        >
                          <i className="fas fa-certificate"></i>
                          Generate Certificate
                        </button>
                      )}
                      {c.status === ApplicationStatus.PENDING && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); updateStatus(c.id, ApplicationStatus.APPROVED); }}
                          className="w-8 h-8 rounded-lg bg-green-500/20 text-green-500 flex items-center justify-center hover:bg-green-500/30 transition-colors"
                          title="Approve Candidate"
                        >
                          <i className="fas fa-check"></i>
                        </button>
                      )}
                      <button 
                         onClick={(e) => { e.stopPropagation(); updateStatus(c.id, ApplicationStatus.REJECTED); }}
                         className="w-8 h-8 rounded-lg bg-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-500/30 transition-colors"
                         title="Reject Candidate"
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* New Clients / Services Request Section */}
        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <i className="fas fa-users text-blue-500"></i> New Client Requests
          </h2>
          <div className="glass-morphism rounded-3xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-xs font-bold uppercase tracking-widest text-gray-500">Client</th>
                  <th className="p-4 text-xs font-bold uppercase tracking-widest text-gray-500">Service Interest</th>
                  <th className="p-4 text-xs font-bold uppercase tracking-widest text-gray-500">Message</th>
                  <th className="p-4 text-xs font-bold uppercase tracking-widest text-gray-500">Date</th>
                </tr>
              </thead>
              <tbody>
                {serviceRequests.map((req) => (
                  <tr key={req.id} className="border-b border-white/5 hover:bg-white/5">
                    <td className="p-4 text-sm">
                      <p className="font-bold">{req.name}</p>
                      <p className="text-xs text-gray-400">{req.email}</p>
                    </td>
                    <td className="p-4 text-sm font-semibold text-blue-400">{req.subject}</td>
                    <td className="p-4 text-sm text-gray-400 max-w-xs truncate">{req.message}</td>
                    <td className="p-4 text-xs text-gray-500">{new Date(req.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add Candidate Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass-morphism w-full max-w-md rounded-[2.5rem] p-10 animate-zoom-in border border-white/10">
            <h2 className="text-2xl font-bold mb-6">Add Intern Candidate</h2>
            <form onSubmit={handleAddCandidate} className="space-y-4">
              <input 
                type="text" required placeholder="Full Name" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                value={newCandidate.name} onChange={e => setNewCandidate({...newCandidate, name: e.target.value})}
              />
              <input 
                type="email" required placeholder="Email" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                value={newCandidate.email} onChange={e => setNewCandidate({...newCandidate, email: e.target.value})}
              />
              <input 
                type="text" required placeholder="Position (e.g. Web Intern)" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                value={newCandidate.position} onChange={e => setNewCandidate({...newCandidate, position: e.target.value})}
              />
              <input 
                type="text" placeholder="College" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                value={newCandidate.college} onChange={e => setNewCandidate({...newCandidate, college: e.target.value})}
              />
              <textarea 
                placeholder="Initial Assessment / Notes" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                value={newCandidate.notes} onChange={e => setNewCandidate({...newCandidate, notes: e.target.value})}
              />
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-grow py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold transition-all">Cancel</button>
                <button type="submit" className="flex-grow py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20">Add Candidate</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Candidate Detail Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="glass-morphism w-full max-w-2xl rounded-[2.5rem] overflow-hidden animate-zoom-in border border-white/10">
            <div className="p-8 bg-blue-600 flex justify-between items-center text-white">
              <div>
                <h2 className="text-2xl font-bold">{selectedCandidate.name}</h2>
                <p className="opacity-80">{selectedCandidate.position} | {selectedCandidate.college}</p>
              </div>
              <button onClick={() => { setSelectedCandidate(null); setAiInsight(''); }} className="text-white hover:text-gray-200">
                <i className="fas fa-times text-2xl"></i>
              </button>
            </div>
            
            <div className="p-8 grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Applicant Notes</h4>
                  <p className="text-sm text-gray-300 italic">"{selectedCandidate.notes}"</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Change Stage</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.values(ApplicationStatus).map(s => (
                      <button
                        key={s}
                        onClick={() => updateStatus(selectedCandidate.id, s)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                          selectedCandidate.status === s ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-3xl p-6 border border-white/5 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <i className="fas fa-brain text-purple-500"></i>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-purple-400">Gemini AI Assistant</h4>
                </div>
                {isAiLoading ? (
                  <div className="flex-grow flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                  </div>
                ) : aiInsight ? (
                  <p className="text-sm text-gray-300 leading-relaxed overflow-y-auto max-h-48 scrollbar-hide">
                    {aiInsight}
                  </p>
                ) : (
                  <div className="flex-grow flex flex-col items-center justify-center text-center">
                    <button 
                      onClick={() => fetchAiInsight(selectedCandidate)}
                      className="px-6 py-2 bg-purple-600/20 text-purple-400 rounded-lg text-xs font-bold hover:bg-purple-600/30 transition-all border border-purple-500/30"
                    >
                      Analyze Profile
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {viewingCertificate && (
        <CertificateModal certificate={viewingCertificate} onClose={() => setViewingCertificate(null)} />
      )}
    </div>
  );
};
