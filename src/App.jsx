import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import CommandPalette from './components/CommandPalette';
import OverviewTab from './components/OverviewTab';
import ProjectsTab from './components/ProjectsTab';
import SkillsTab from './components/SkillsTab';
import ExperienceTab from './components/ExperienceTab';
import LearningTab from './components/LearningTab';
import ContactTab from './components/ContactTab';
import { Search, Command, Activity, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab setActiveTab={setActiveTab} />;
      case 'projects':
        return <ProjectsTab />;
      case 'skills':
        return <SkillsTab />;
      case 'experience':
        return <ExperienceTab />;
      case 'learning':
        return <LearningTab />;
      case 'contact':
        return <ContactTab />;
      default:
        return <OverviewTab setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-bgPrimary text-textPrimary flex overflow-hidden">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none z-0"></div>

      {/* Command Palette Overlay */}
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        setIsOpen={setCommandPaletteOpen} 
        setActiveTab={setActiveTab} 
      />

      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
      />

      {/* Main Panel Viewport */}
      <div className="flex-1 flex flex-col min-w-0 z-10 pb-20 md:pb-6 lg:pl-[280px]">
        {/* Top Header Console Bar */}
        <header className="h-14 border-b border-borderSaaS px-6 flex items-center justify-between bg-bgSecondary/40 backdrop-blur-md sticky top-0 z-30">
          
          {/* Simulated Command Search Bar */}
          <button 
            onClick={() => setCommandPaletteOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-bgCard border border-borderSaaS hover:border-white/20 text-textSecondary hover:text-textPrimary transition text-xs font-light"
          >
            <Search size={14} />
            <span>Search or command...</span>
            <div className="flex items-center gap-0.5 ml-4 px-1.5 py-0.5 bg-bgSecondary border border-borderSaaS rounded text-[9px] font-mono">
              <Command size={8} />
              <span>K</span>
            </div>
          </button>

          {/* System status dashboard details */}
          <div className="flex items-center gap-4 text-[10px] font-mono text-textSecondary">
            {/* Server load */}
            <div className="hidden sm:flex items-center gap-1.5">
              <Activity size={12} className="text-accent" />
              <span>SYS HEALTH: 99.9%</span>
            </div>
            
            <span className="hidden sm:inline text-borderSaaS font-bold">|</span>
            
            {/* Clocks */}
            <div className="flex items-center gap-1.5">
              <Cpu size={12} className="text-textSecondary" />
              <span className="w-20 text-right">{currentTime}</span>
            </div>
          </div>
        </header>

        {/* Content Viewport Wrapper */}
        <main className="p-6 md:p-8 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="w-full h-full"
            >
              {renderActiveTab()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
