
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { ServicesPage } from './pages/ServicesPage';
import { Careers } from './pages/Careers';
import { Contact } from './pages/Contact';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { CandidatePortal } from './pages/CandidatePortal';
import { VerifyCertificate } from './pages/VerifyCertificate';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Candidate, ApplicationStatus, UserRole, Certificate } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<UserRole>(UserRole.ADMIN);
  
  // Persistent Storage Simulation
  const [candidates, setCandidates] = useState<Candidate[]>(() => {
    const saved = localStorage.getItem('rsi_candidates');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        name: 'Rahul Sharma',
        email: 'rahul@example.com',
        position: 'Full Stack Intern',
        status: ApplicationStatus.PENDING,
        appliedDate: new Date().toISOString(),
        notes: 'Promising resume from IIT Delhi.',
        college: 'IIT Delhi'
      },
      {
        id: '2',
        name: 'Priya Verma',
        email: 'priya@example.com',
        position: 'UI/UX Designer',
        status: ApplicationStatus.APPROVED,
        appliedDate: new Date().toISOString(),
        notes: 'Great portfolio.',
        college: 'NID'
      }
    ];
  });

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = localStorage.getItem('rsi_certificates');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('rsi_candidates', JSON.stringify(candidates));
  }, [candidates]);

  useEffect(() => {
    localStorage.setItem('rsi_certificates', JSON.stringify(certificates));
  }, [certificates]);

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={navigate} />;
      case 'services': return <ServicesPage />;
      case 'careers': return <Careers onNavigate={navigate} />;
      case 'candidate-portal': return <CandidatePortal candidates={candidates} />;
      case 'verify-certificate': return <VerifyCertificate certificates={certificates} />;
      case 'contact': return <Contact />;
      case 'admin-login': return <AdminLogin onLogin={(role) => { setIsAdminLoggedIn(true); setUserRole(role); navigate('admin-dashboard'); }} />;
      case 'admin-dashboard': 
        return isAdminLoggedIn ? (
          <AdminDashboard 
            candidates={candidates} 
            setCandidates={setCandidates} 
            certificates={certificates}
            setCertificates={setCertificates}
            role={userRole}
            onLogout={() => { setIsAdminLoggedIn(false); navigate('home'); }}
          />
        ) : <AdminLogin onLogin={(role) => { setIsAdminLoggedIn(true); setUserRole(role); navigate('admin-dashboard'); }} />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={navigate} currentPage={currentPage} isAdminLoggedIn={isAdminLoggedIn} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
      <WhatsAppButton />
    </div>
  );
};

export default App;
