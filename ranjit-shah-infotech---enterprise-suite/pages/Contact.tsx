
import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Reset after some time
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Let's <span className="gradient-text">Collaborate</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">Have a project in mind or just want to say hi? We're always open to new opportunities and interesting conversations.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        <div className="space-y-10">
          <div className="glass-morphism p-10 rounded-[3rem]">
            <h2 className="text-3xl font-bold mb-10">Reach Us Directly</h2>
            
            <div className="space-y-8">
              {[
                { icon: 'fa-envelope', title: 'Email Us', value: 'info@ranjitshahinfotech.com' },
                { icon: 'fa-phone', title: 'Call Support', value: '+91 98765 43210' },
                { icon: 'fa-location-dot', title: 'Headquarters', value: 'Tech Park, Sector 62, Noida, India' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all text-blue-500">
                    <i className={`fas ${item.icon} text-xl`}></i>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest">{item.title}</h4>
                    <p className="text-lg text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-morphism p-8 rounded-[2rem] border border-green-500/20">
            <h3 className="text-xl font-bold mb-4 text-green-500">Payment Channels</h3>
            <p className="text-gray-400 mb-6 text-sm">Official payment gateway integration for project advance and package subscriptions.</p>
            <div className="flex gap-4">
               <div className="bg-white/5 p-3 rounded-lg"><i className="fab fa-cc-visa text-2xl"></i></div>
               <div className="bg-white/5 p-3 rounded-lg"><i className="fab fa-cc-mastercard text-2xl"></i></div>
               <div className="bg-white/5 p-3 rounded-lg"><i className="fas fa-qrcode text-2xl"></i></div>
            </div>
          </div>
        </div>

        <div className="glass-morphism p-10 rounded-[3rem] shadow-2xl">
          {submitted ? (
            <div className="h-[400px] flex flex-col items-center justify-center text-center animate-fade-in">
               <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center text-4xl mb-6">
                 <i className="fas fa-check"></i>
               </div>
               <h2 className="text-2xl font-bold mb-4">Message Received!</h2>
               <p className="text-gray-400">Our team will reach out to you within 24 business hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-tighter">Full Name</label>
                  <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-tighter">Email</label>
                  <input type="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-tighter">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:ring-2 focus:ring-blue-500 outline-none appearance-none">
                  <option className="bg-slate-900">Project Inquiry</option>
                  <option className="bg-slate-900">Hiring / Careers</option>
                  <option className="bg-slate-900">Service Support</option>
                  <option className="bg-slate-900">Others</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-tighter">Message</label>
                <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Tell us more about your requirements..."></textarea>
              </div>
              <button className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl transition-all shadow-xl shadow-blue-500/25">
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
