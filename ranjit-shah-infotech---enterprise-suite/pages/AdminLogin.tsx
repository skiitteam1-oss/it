
import React, { useState } from 'react';
import { UserRole } from '../types';

interface AdminLoginProps {
  onLogin: (role: UserRole) => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      onLogin(UserRole.ADMIN);
    } else if (username === 'hr' && password === 'hr123') {
      onLogin(UserRole.HR);
    } else {
      setError('Invalid credentials. Hint: admin/admin123 or hr/hr123');
    }
  };

  return (
    <div className="pt-32 pb-24 px-4 flex items-center justify-center">
      <div className="glass-morphism w-full max-w-md p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"></div>
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30">
            <i className="fas fa-lock text-2xl text-white"></i>
          </div>
          <h1 className="text-3xl font-bold mb-2">Staff Login</h1>
          <p className="text-gray-400">Ranjit Shah Infotech Corporate Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
            <div className="relative">
               <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
               <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Username"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
            <div className="relative">
              <i className="fas fa-key absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>
          
          {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}
          
          <button 
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-blue-500/25"
          >
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};
