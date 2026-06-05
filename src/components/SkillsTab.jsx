import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  Database, 
  Cloud, 
  Terminal, 
  Cpu, 
  Server, 
  ArrowRight, 
  CheckCircle2, 
  Activity, 
  ShieldCheck,
  Search,
  Sliders,
  Share2
} from 'lucide-react';

export default function SkillsTab() {
  const [selectedLayer, setSelectedLayer] = useState('frontend');

  const layers = [
    {
      id: 'cloud',
      name: 'Cloud & Infrastructure Layer',
      icon: Cloud,
      color: 'border-violet-500/20 hover:border-violet-500/40 text-violet-400 bg-violet-500/5',
      accentColor: '#8B5CF6',
      status: 'OPERATIONAL',
      details: 'Routing gateway, DNS resolution, and global CDN deployments.',
      skills: [
        { name: 'AWS', details: 'EC2, S3 bucket storage, IAM accounts, VPS setups.', projects: ['Portfolio', 'Backend deployments'] },
        { name: 'Vercel', details: 'Continuous global CDN hosting, automated previews, Edge routing.', projects: ['VoxTranslate'] }
      ]
    },
    {
      id: 'devops',
      name: 'DevOps & Pipeline Layer',
      icon: Terminal,
      color: 'border-sky-500/20 hover:border-sky-500/40 text-sky-400 bg-sky-500/5',
      accentColor: '#0ea5e9',
      status: 'PIPELINE ACTIVE',
      details: 'Containerization, continuous integration automation, and deployment workflows.',
      skills: [
        { name: 'Docker', details: 'Container microservices, custom multi-stage Dockerfiles.', projects: ['Local development containers'] },
        { name: 'GitHub Actions', details: 'Automated test suites and deploy triggers on main push.', projects: ['CI/CD workflow setups'] }
      ]
    },
    {
      id: 'frontend',
      name: 'Frontend Render Layer',
      icon: Layers,
      color: 'border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 bg-emerald-500/5',
      accentColor: '#10b981',
      status: 'DOM RENDER READY',
      details: 'User interface components, reactive state nodes, and styling systems.',
      skills: [
        { name: 'React.js', details: 'Functional components, custom hooks, context modules.', projects: ['VoxTranslate', 'Exam Portal Client'] },
        { name: 'Tailwind CSS', details: 'Design tokens, custom utility architectures, responsive UI.', projects: ['VoxTranslate', 'Portfolio'] },
        { name: 'JavaScript (ES6+)', details: 'Asynchronous fetches, DOM mutations, state manipulation.', projects: ['All applications'] },
        { name: 'HTML5 & CSS3', details: 'Semantic trees, layout patterns, responsive styling frameworks.', projects: ['All applications'] }
      ]
    },
    {
      id: 'backend',
      name: 'Backend Controller Layer',
      icon: Server,
      color: 'border-pink-500/20 hover:border-pink-500/40 text-pink-400 bg-pink-500/5',
      accentColor: '#ec4899',
      status: 'GATEWAY LISTENING',
      details: 'REST controllers, middleware validations, and hardware gateway loops.',
      skills: [
        { name: 'Node.js', details: 'V8 runtime scripting, NPM modules, file system controls.', projects: ['Exam Portal Server', 'VoxTranslate proxy'] },
        { name: 'Express.js', details: 'Server routers, authentication checks, custom middlewares.', projects: ['Exam Portal Server'] },
        { name: 'REST APIs', details: 'Secure endpoints, body parsing, JSON data streams.', projects: ['VoxTranslate', 'Exam Portal Server'] }
      ]
    },
    {
      id: 'database',
      name: 'Database Storage Layer',
      icon: Database,
      color: 'border-amber-500/20 hover:border-amber-500/40 text-amber-400 bg-amber-500/5',
      accentColor: '#f59e0b',
      status: 'INDEXED & STABLE',
      details: 'Persistent record nodes, data structures, and relational collections.',
      skills: [
        { name: 'MongoDB', details: 'NoSQL document models, dynamic collections, indexing.', projects: ['Exam Portal Database'] },
        { name: 'SQL', details: 'Structured relational schemas, joints, complex select queries.', projects: ['Academic projects'] }
      ]
    }
  ];

  const currentLayerData = layers.find(l => l.id === selectedLayer);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Tab Title */}
      <div className="border-b border-borderSaaS pb-6">
        <h1 className="text-2xl font-bold text-textPrimary tracking-tight">Skills Matrix</h1>
        <p className="text-xs text-textSecondary mt-1 font-light">
          System infrastructure layers. Click a node block to view details and telemetry records.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Infrastructure Flow Stack */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">System Stack Layout</span>

          <div className="flex flex-col gap-3 p-6 bg-bgCard border border-borderSaaS rounded-3xl relative overflow-hidden">
            {/* Background scanner grid overlay */}
            <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none"></div>

            {layers.map((layer) => {
              const Icon = layer.icon;
              const isSelected = selectedLayer === layer.id;

              return (
                <div key={layer.id} className="relative flex flex-col items-center">
                  
                  {/* Connection Line from above, if not first */}
                  {layers.indexOf(layer) > 0 && (
                    <div className={`w-[2px] h-4 border-l-2 border-dashed transition duration-300
                      ${isSelected ? 'border-accent' : 'border-borderSaaS'}
                    `} />
                  )}

                  {/* Rack Card */}
                  <button
                    onClick={() => setSelectedLayer(layer.id)}
                    className={`
                      w-full p-4 rounded-2xl border flex items-center gap-4 transition duration-300 text-left relative z-10
                      ${isSelected 
                        ? 'bg-bgSecondary text-textPrimary border-accent shadow-[0_0_20px_rgba(139,92,246,0.1)]' 
                        : 'bg-bgSecondary/40 text-textSecondary border-borderSaaS hover:bg-bgSecondary/70 hover:text-textPrimary'}
                    `}
                  >
                    {/* Led indicator */}
                    <div className="shrink-0">
                      <Icon size={20} className={isSelected ? 'text-accent' : 'text-textSecondary'} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-semibold text-sm truncate">{layer.name}</h3>
                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded font-mono shrink-0
                          ${isSelected ? 'bg-accent/10 text-accent border border-accent/20' : 'bg-white/5 text-textSecondary/60 border border-white/5'}
                        `}>
                          {layer.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-textSecondary/60 truncate mt-1">{layer.details}</p>
                    </div>

                    <ArrowRight size={14} className={`shrink-0 transition-transform duration-200 ${isSelected ? 'translate-x-1 text-accent' : 'text-textSecondary/40'}`} />
                  </button>

                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Layer Inspector Dashboard */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Node Inspector</span>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedLayer}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="bg-[#0F0F11] border border-borderSaaS rounded-3xl p-6 shadow-xl relative overflow-hidden terminal-glow flex flex-col gap-5"
            >
              {/* Header Info */}
              <div className="flex items-start justify-between border-b border-borderSaaS/40 pb-4">
                <div className="min-w-0">
                  <span className="text-[9px] font-mono text-textSecondary/50 uppercase">Layer Inspector v1.0</span>
                  <h3 className="font-bold text-md text-textPrimary truncate mt-1">{currentLayerData.name}</h3>
                </div>
                
                <div className="flex items-center gap-1 text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full shrink-0">
                  <ShieldCheck size={10} />
                  <span>SECURE</span>
                </div>
              </div>

              {/* Skill Nodes Grid */}
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-mono font-bold text-textSecondary/60 uppercase tracking-wider">Active Services</span>

                <div className="flex flex-col gap-3">
                  {currentLayerData.skills.map((skill, idx) => (
                    <div 
                      key={idx} 
                      className="p-3 bg-bgSecondary border border-borderSaaS/60 rounded-2xl flex flex-col gap-1.5 hover:border-white/10 transition"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-textPrimary">{skill.name}</span>
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span className="text-[8px] font-mono text-emerald-400">ACTIVE</span>
                        </div>
                      </div>
                      
                      <p className="text-[10px] text-textSecondary/80 leading-normal font-light">{skill.details}</p>

                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        <span className="text-[8px] font-mono text-textSecondary/40 mr-1 uppercase">Hosts:</span>
                        {skill.projects.map((proj, i) => (
                          <span key={i} className="text-[8px] font-mono bg-bgCard border border-borderSaaS/60 px-1 rounded text-textSecondary/70">{proj}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Layer Telemetry Stats */}
              <div className="p-3 bg-bgSecondary/40 border border-borderSaaS rounded-2xl flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-2">
                  <Activity size={12} className="text-accent" />
                  <span className="font-mono text-textSecondary/70">Health Score:</span>
                </div>
                <span className="font-mono font-bold text-textPrimary">99.8%</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
