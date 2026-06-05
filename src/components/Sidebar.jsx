import React from 'react';
import { 
  LayoutDashboard, 
  Terminal, 
  Cpu, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Github, 
  Linkedin, 
  Download, 
  Menu, 
  X,
  FileText
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) {
  const navItems = [
    { id: 'overview', name: 'Overview', icon: LayoutDashboard },
    { id: 'projects', name: 'Projects', icon: Terminal },
    { id: 'skills', name: 'Skills Matrix', icon: Cpu },
    { id: 'experience', name: 'Experience', icon: Briefcase },
    { id: 'learning', name: 'Learning', icon: GraduationCap },
    { id: 'contact', name: 'Contact', icon: Mail },
  ];

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com', icon: Github },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: Linkedin },
    { name: 'Email', url: 'mailto:nihal.nukmaan@gmail.com', icon: Mail },
  ];

  const handleResumeDownload = () => {
    // Generate a mock resume alert or download action
    alert('CV export triggered. Simulated download started.');
  };

  return (
    <>
      {/* Tablet Collapsible Toggle Button */}
      <div className="hidden md:flex lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-xl bg-bgCard border border-borderSaaS text-textPrimary hover:bg-bgSecondary transition"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 z-40 h-screen w-[280px] bg-bgSecondary border-r border-borderSaaS flex flex-col justify-between p-6 transition-transform duration-300
        lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:relative md:flex md:w-[280px]
        hidden lg:flex
      `}>
        <div className="flex flex-col gap-6">
          {/* Header Profile Panel */}
          <div className="flex items-center gap-3 p-2 bg-bgCard/50 border border-borderSaaS rounded-2xl">
            {/* Visual SaaS Profile/Avatar */}
            <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center font-bold text-lg text-textPrimary border border-white/10 shrink-0">
              MN
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-bgSecondary flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full animate-pulse"></span>
              </div>
            </div>
            <div className="min-w-0">
              <h2 className="font-semibold text-sm text-textPrimary truncate">Nukmaan Nihal</h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full led-indicator text-emerald-400 shrink-0"></span>
                <span className="text-[10px] font-medium text-emerald-400 uppercase tracking-wider truncate">Available</span>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider px-3 mb-2">Platform</span>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition duration-200 group
                    ${isActive 
                      ? 'bg-bgCard text-textPrimary border border-borderSaaS shadow-[0_0_15px_rgba(139,92,246,0.05)]' 
                      : 'text-textSecondary hover:text-textPrimary hover:bg-bgCard/30 border border-transparent'}
                  `}
                >
                  <Icon size={18} className={`transition-transform duration-200 group-hover:scale-105 ${isActive ? 'text-accent' : ''}`} />
                  {item.name}
                  {isActive && (
                    <div className="ml-auto w-1 h-4 bg-accent rounded-full"></div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer & Actions */}
        <div className="flex flex-col gap-4">
          <div className="h-[1px] bg-borderSaaS"></div>
          
          {/* Socials */}
          <div className="flex items-center justify-between px-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl text-textSecondary hover:text-textPrimary hover:bg-bgCard border border-transparent hover:border-borderSaaS transition duration-200"
                  title={social.name}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>

          {/* CV Button */}
          <button 
            onClick={handleResumeDownload}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-semibold text-textPrimary bg-bgCard border border-borderSaaS hover:bg-bgSecondary transition duration-200 shadow-sm"
          >
            <Download size={14} className="text-textSecondary" />
            <span>export-cv.sh</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-16 bg-bgSecondary/90 backdrop-blur-md border-t border-borderSaaS px-4 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg"
            >
              <Icon size={20} className={isActive ? 'text-accent' : 'text-textSecondary'} />
              <span className={`text-[9px] font-semibold tracking-wider ${isActive ? 'text-textPrimary' : 'text-textSecondary'}`}>
                {item.name.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
