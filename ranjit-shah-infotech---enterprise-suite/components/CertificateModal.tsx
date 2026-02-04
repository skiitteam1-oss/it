
import React from 'react';
import { Certificate } from '../types';

interface CertificateModalProps {
  certificate: Certificate;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl animate-zoom-in my-8">
        <button 
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 print:hidden"
        >
          <i className="fas fa-times text-2xl"></i>
        </button>

        <div id="printable-certificate" className="bg-white text-gray-900 p-1 md:p-12 shadow-2xl relative border-[12px] border-double border-gray-200">
          <div className="border-4 border-gray-100 p-8 md:p-16 text-center relative">
            {/* Branding Header */}
            <div className="flex flex-col items-center mb-10">
              <div className="bg-blue-600 p-3 rounded-xl mb-4">
                <i className="fas fa-microchip text-white text-3xl"></i>
              </div>
              <h1 className="text-3xl font-black tracking-tighter text-blue-900 leading-none">RANJIT SHAH</h1>
              <p className="text-xs font-bold text-blue-500 tracking-[0.4em] uppercase">INFOTECH SOLUTIONS</p>
            </div>

            <div className="mb-12">
              <h2 className="text-5xl font-serif italic text-gray-800 mb-6">Certificate of Completion</h2>
              <p className="text-lg text-gray-600">This is to certify that</p>
              <h3 className="text-4xl font-bold text-gray-900 my-6 underline decoration-blue-200 underline-offset-8">
                {certificate.candidateName}
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                has successfully completed their professional internship in 
                <span className="font-bold text-gray-800"> {certificate.position} </span> 
                at Ranjit Shah Infotech. During the tenure, they demonstrated exceptional 
                dedication, technical proficiency, and professional excellence.
              </p>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end mt-20 gap-10">
              <div className="text-left">
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Issue Date</p>
                <p className="font-bold text-gray-800">{certificate.issueDate}</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-32 h-1 bg-gray-300 mb-2"></div>
                <p className="text-xs font-bold text-gray-500 uppercase">Director Signature</p>
                <p className="font-serif italic text-lg text-blue-900 mt-2">Ranjit Shah</p>
              </div>

              <div className="text-right">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Verification ID</p>
                <p className="text-sm font-mono font-bold text-blue-600">{certificate.id}</p>
                <p className="text-[10px] text-gray-400">Verify at ranjitshahinfotech.com/verify</p>
              </div>
            </div>

            {/* Background watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
              <i className="fas fa-certificate text-[30rem]"></i>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-4 print:hidden">
          <button 
            onClick={handlePrint}
            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-xl transition-all flex items-center gap-3"
          >
            <i className="fas fa-print"></i> Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
};
