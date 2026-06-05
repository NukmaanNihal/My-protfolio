import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Terminal, 
  ArrowRight, 
  CornerDownLeft, 
  LayoutDashboard,
  Cpu,
  Briefcase,
  GraduationCap,
  Mail,
  Github,
  Linkedin,
  FileText
} from 'lucide-react';

export default function CommandPalette({ isOpen, setIsOpen, setActiveTab }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const commands = [
    { id: 'nav-overview', name: 'Go to Overview', category: 'Navigation', icon: LayoutDashboard, action: () => { setActiveTab('overview'); setIsOpen(false); } },
    { id: 'nav-projects', name: 'Go to Projects Workspace', category: 'Navigation', icon: Terminal, action: () => { setActiveTab('projects'); setIsOpen(false); } },
    { id: 'nav-skills', name: 'Go to Skills Matrix', category: 'Navigation', icon: Cpu, action: () => { setActiveTab('skills'); setIsOpen(false); } },
    { id: 'nav-experience', name: 'Go to Experience Timeline', category: 'Navigation', icon: Briefcase, action: () => { setActiveTab('experience'); setIsOpen(false); } },
    { id: 'nav-learning', name: 'Go to Learning Roadmap', category: 'Navigation', icon: GraduationCap, action: () => { setActiveTab('learning'); setIsOpen(false); } },
    { id: 'nav-contact', name: 'Go to Contact Terminal', category: 'Navigation', icon: Mail, action: () => { setActiveTab('contact'); setIsOpen(false); } },
    
    { id: 'act-resume', name: 'Export Resume (PDF)', category: 'Actions', icon: FileText, action: () => { alert('Resuming CV export...'); setIsOpen(false); } },
    { id: 'act-github', name: 'Open GitHub Profile', category: 'Social', icon: Github, action: () => { window.open('https://github.com', '_blank'); setIsOpen(false); } },
    { id: 'act-linkedin', name: 'Open LinkedIn Profile', category: 'Social', icon: Linkedin, action: () => { window.open('https://linkedin.com', '_blank'); setIsOpen(false); } },
  ];

  // Filter commands based on input query
  const filteredCommands = commands.filter(cmd => 
    cmd.name.toLowerCase().includes(query.toLowerCase()) || 
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  // Key event listeners
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsOpen]);

  // Handle navigation inside list
  useEffect(() => {
    if (isOpen) {
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen, query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    }
  };

  // Close when clicking outside
  const handleOverlayClick = (e) => {
    if (containerRef.current && !containerRef.current.contains(e.target)) {
      setIsOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          onClick={handleOverlayClick}
          className="fixed inset-0 z-50 bg-[#0A0A0B]/80 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4"
        >
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[640px] bg-bgCard border border-borderSaaS rounded-2xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8),0_0_50px_rgba(139,92,246,0.15)] flex flex-col"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-borderSaaS bg-bgSecondary/50">
              <Search size={18} className="text-textSecondary" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search commands, navigate tabs, trigger actions..."
                className="flex-1 bg-transparent border-none text-textPrimary placeholder:text-textSecondary/50 text-sm focus:outline-none focus:ring-0"
              />
              <span className="text-[10px] font-bold text-textSecondary/40 bg-bgSecondary border border-borderSaaS px-1.5 py-0.5 rounded">ESC</span>
            </div>

            {/* List area */}
            <div className="max-h-[360px] overflow-y-auto p-2 flex flex-col gap-1">
              {filteredCommands.length > 0 ? (
                // Group by Category
                Object.entries(
                  filteredCommands.reduce((acc, cmd) => {
                    acc[cmd.category] = acc[cmd.category] || [];
                    acc[cmd.category].push(cmd);
                    return acc;
                  }, {})
                ).map(([category, items]) => (
                  <div key={category} className="flex flex-col">
                    <span className="text-[10px] font-bold text-textSecondary/50 uppercase tracking-wider px-3 py-2">{category}</span>
                    {items.map((cmd) => {
                      const Icon = cmd.icon;
                      // Find absolute index of item in filtered list
                      const absoluteIndex = filteredCommands.findIndex(c => c.id === cmd.id);
                      const isSelected = selectedIndex === absoluteIndex;

                      return (
                        <button
                          key={cmd.id}
                          onClick={cmd.action}
                          onMouseEnter={() => setSelectedIndex(absoluteIndex)}
                          className={`
                            flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition duration-150 text-left
                            ${isSelected 
                              ? 'bg-bgSecondary text-textPrimary border border-borderSaaS' 
                              : 'text-textSecondary border border-transparent'}
                          `}
                        >
                          <Icon size={16} className={isSelected ? 'text-accent' : 'text-textSecondary'} />
                          <span className="flex-1 font-medium">{cmd.name}</span>
                          
                          {isSelected && (
                            <span className="flex items-center gap-1 text-[10px] text-textSecondary bg-bgCard border border-borderSaaS px-1.5 py-0.5 rounded">
                              <span>Enter</span>
                              <CornerDownLeft size={8} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Terminal size={28} className="text-textSecondary/30 mb-2" />
                  <p className="text-sm font-semibold text-textSecondary">No commands matched "{query}"</p>
                  <p className="text-xs text-textSecondary/50 mt-1">Try searching another query or category.</p>
                </div>
              )}
            </div>

            {/* Footer help line */}
            <div className="flex items-center gap-4 px-4 py-2 border-t border-borderSaaS bg-bgSecondary/20 text-[10px] text-textSecondary/60 justify-between">
              <div className="flex items-center gap-2">
                <span>↑↓ to navigate</span>
                <span className="w-1.5 h-1.5 bg-textSecondary/30 rounded-full"></span>
                <span>Enter to select</span>
              </div>
              <div>
                <span>Press <span className="font-semibold">Ctrl + K</span> to toggle from anywhere</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
