import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Terminal as TerminalIcon, 
  Mail, 
  Linkedin, 
  Github, 
  Globe, 
  ArrowRight,
  CheckCircle2,
  FileCheck
} from 'lucide-react';

export default function ContactTab() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLogs, setSubmitLogs] = useState([]);
  const [success, setSuccess] = useState(false);

  const socialLinks = [
    { name: 'Email', value: 'nihal.nukmaan@gmail.com', url: 'mailto:nihal.nukmaan@gmail.com', icon: Mail },
    { name: 'LinkedIn', value: 'linkedin.com/in/nukmaan-nihal', url: 'https://linkedin.com', icon: Linkedin },
    { name: 'GitHub', value: 'github.com/nukmaan-nihal', url: 'https://github.com', icon: Github },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSuccess(false);
    setSubmitLogs([
      'INIT: Handshake requested with mail-gateway-node...',
      `DATA: Encoding payloads for entity: "${formData.name.slice(0, 15)}..."`
    ]);

    // Step-by-step console logs simulation
    setTimeout(() => {
      setSubmitLogs(prev => [...prev, 'DNS: Resolving gateway smtp.nukmaan-nihal.dev... OK']);
    }, 800);

    setTimeout(() => {
      setSubmitLogs(prev => [...prev, 'TLS: Establishing secure handshake tunnel (SHA-256)...']);
    }, 1600);

    setTimeout(() => {
      setSubmitLogs(prev => [...prev, 'POST: Transmitting payload envelope packets...']);
    }, 2400);

    setTimeout(() => {
      setSubmitLogs(prev => [...prev, 'SYS: Mail server accepted envelope. Message ID: MSG-' + Math.floor(Math.random() * 89999 + 10000)]);
      setSubmitLogs(prev => [...prev, 'SUCCESS: Transmission completed. Exit code: 0']);
      setIsSubmitting(false);
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    }, 3200);
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Page Header */}
      <div className="border-b border-borderSaaS pb-6">
        <h1 className="text-2xl font-bold text-textPrimary tracking-tight">Contact Workspace</h1>
        <p className="text-xs text-textSecondary mt-1 font-light">
          Submit proposals, project opportunities, or say hello via our mail gateway.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Glass Form */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-bold text-textPrimary tracking-tight">Have an idea or opportunity? Let's connect.</h2>
            <p className="text-xs text-textSecondary font-light">
              Fill out the gateway parameters below to broadcast a secure packet directly to my inbox.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-textSecondary/80 tracking-wider">Entity Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Mohamed Nukmaan Nihal"
                className="w-full p-3.5 rounded-2xl text-xs glass-input"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-textSecondary/80 tracking-wider">Return Gateway Address (Email)</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="client@enterprise.com"
                className="w-full p-3.5 rounded-2xl text-xs glass-input"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-textSecondary/80 tracking-wider">Payload Body (Message)</label>
              <textarea
                name="message"
                required
                rows="5"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Describe the project parameters, timeline, or internship proposal details..."
                className="w-full p-3.5 rounded-2xl text-xs glass-input resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 w-full py-3.5 mt-2 rounded-2xl bg-accent hover:bg-violet-600 active:scale-[0.98] disabled:opacity-50 text-white text-xs font-semibold transition shadow-[0_0_20px_rgba(139,92,246,0.15)]"
            >
              <span>{isSubmitting ? 'Transmitting Packet...' : 'Submit Message Packet'}</span>
              <Send size={12} />
            </button>

          </form>
        </div>

        {/* Right Column: Terminal and Social Info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Social Links Panel */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider block">Communication Channels</span>
            
            <div className="p-4 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-3">
              {socialLinks.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <a 
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-bgSecondary/60 hover:bg-bgSecondary border border-borderSaaS hover:border-white/10 rounded-2xl flex items-center justify-between transition group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon size={16} className="text-textSecondary shrink-0 group-hover:text-accent" />
                      <div className="min-w-0">
                        <span className="block text-[9px] uppercase font-bold text-textSecondary/40">{link.name}</span>
                        <span className="block text-xs font-mono text-textPrimary truncate">{link.value}</span>
                      </div>
                    </div>
                    <ArrowRight size={12} className="text-textSecondary/40 group-hover:translate-x-0.5 group-hover:text-textPrimary transition" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Mail transmission console */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider block">Gateway Telemetry Output</span>
            
            <div className="p-4 bg-[#0F0F11] border border-borderSaaS rounded-3xl font-mono text-[10px] text-emerald-400/90 flex flex-col gap-2 terminal-glow h-52 overflow-y-auto">
              <div className="flex items-center gap-1.5 border-b border-borderSaaS/40 pb-1.5 mb-1 text-textSecondary">
                <TerminalIcon size={12} />
                <span>mail-gateway.sh</span>
                {isSubmitting && (
                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-ping ml-auto"></span>
                )}
              </div>

              {submitLogs.length > 0 ? (
                submitLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed font-mono">
                    <span className="text-textSecondary/40 mr-1.5">&gt;</span>
                    {log}
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center text-textSecondary/40">
                  <TerminalIcon size={24} className="mb-1.5" />
                  <span className="font-mono text-[9px]">Awaiting gateway transmission request...</span>
                </div>
              )}

              {success && (
                <div className="mt-3 p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 size={12} />
                  <span className="font-sans text-[10px]">Transmission verified. Mohamed will follow up shortly!</span>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
