import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FolderCode, 
  Cpu, 
  Award, 
  BookOpen, 
  ArrowUpRight, 
  GitBranch, 
  GitCommit, 
  GitPullRequest, 
  Activity,
  Server,
  Cloud,
  ChevronRight,
  Terminal as TerminalIcon
} from 'lucide-react';

export default function OverviewTab({ setActiveTab }) {
  const [latency, setLatency] = useState(24);
  const [cpuLoad, setCpuLoad] = useState(12);
  const [logs, setLogs] = useState([
    'SYSTEM: Booting portfolio console v1.0.0...',
    'NET: Connected to gateway-aws-us-east.dev',
    'DB: Connected to portfolio-metadata-cluster (replicas: 3)',
    'API: Live telemetry streaming active'
  ]);

  // Simulate live fluctuations in latency and logs
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => {
        const change = Math.floor(Math.random() * 5) - 2;
        const next = prev + change;
        return next > 40 ? 40 : next < 12 ? 12 : next;
      });
      setCpuLoad(prev => {
        const change = Math.floor(Math.random() * 3) - 1;
        const next = prev + change;
        return next > 25 ? 25 : next < 8 ? 8 : next;
      });

      // Add random dev logs
      const mockLogs = [
        'Vite dev server hot reload optimized',
        'VoxTranslate SpeechRecognition API status: OK',
        'ESP8266 track telemetry polling: 200 OK',
        'AWS EC2 pipeline run success in 45s',
        'MongoDB Atlas indexing completed for /analytics',
        'Query optimizer triggered: execution time 2ms'
      ];
      if (Math.random() > 0.6) {
        setLogs(prev => {
          const nextLogs = [...prev, `LOG: ${mockLogs[Math.floor(Math.random() * mockLogs.length)]}`];
          if (nextLogs.length > 5) nextLogs.shift();
          return nextLogs;
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const kpis = [
    { 
      title: 'Projects Built', 
      value: '12+', 
      indicator: '2 Featured SaaS Products', 
      icon: FolderCode,
      color: 'text-violet-400 border-violet-500/10 hover:border-violet-500/30 bg-violet-500/5',
      tab: 'projects'
    },
    { 
      title: 'Technologies Used', 
      value: '15+', 
      indicator: 'React, Node, Cloud & IoT', 
      icon: Cpu,
      color: 'text-emerald-400 border-emerald-500/10 hover:border-emerald-500/30 bg-emerald-500/5',
      tab: 'skills'
    },
    { 
      title: 'Certifications', 
      value: '5+', 
      indicator: 'MERN, Bosch, HW Design', 
      icon: Award,
      color: 'text-sky-400 border-sky-500/10 hover:border-sky-500/30 bg-sky-500/5',
      tab: 'experience'
    },
    { 
      title: 'Learning Roadmap', 
      value: '4 Areas', 
      indicator: 'DevOps, Cloud, Kubernetes', 
      icon: BookOpen,
      color: 'text-amber-400 border-amber-500/10 hover:border-amber-500/30 bg-amber-500/5',
      tab: 'learning'
    },
  ];

  const roadmaps = [
    { name: 'AWS Cloud Integration', status: 'In Progress', phase: 'Phase 1: VPC & EC2 Deployment', tech: ['EC2', 'S3', 'IAM', 'VPC'], desc: 'Architecting secure multi-tier infrastructure and automated deployment groups.' },
    { name: 'Docker Containerization', status: 'In Progress', phase: 'Phase 2: Multi-stage Builds', tech: ['Dockerfiles', 'Compose', 'Multi-stage'], desc: 'Containerizing Node/React microservices to minimize build weights and unify runtimes.' },
    { name: 'GitHub Actions CI/CD', status: 'Next Sprint', phase: 'Phase 3: Automation pipelines', tech: ['Workflows', 'Runners', 'Artifacts'], desc: 'Designing build-on-push actions, testing automations, and Vercel hosting integration.' },
    { name: 'Kubernetes Orchestration', status: 'Backlog', phase: 'Phase 4: Autoscaling Clusters', tech: ['K8s', 'Pods', 'Services', 'Minikube'], desc: 'Configuring load balancers, configuration secrets, and resilient service meshes.' },
  ];

  const recentCommits = [
    { repo: 'vox-translate', message: 'feat: add real-time SpeechRecognition API fallback handlers', author: 'nukmaan-nihal', time: '10m ago', type: 'commit' },
    { repo: 'smart-railway-tracker', message: 'fix: optimize ESP8266 sleep cycle state flags', author: 'nukmaan-nihal', time: '2h ago', type: 'pull-request' },
    { repo: 'aws-infrastructure', message: 'release: deploy production api cluster on ECS fargate', author: 'nukmaan-nihal', time: '1d ago', type: 'branch' },
  ];

  const repoCards = [
    { name: 'vox-translate', desc: 'Voice and text translation dashboard using speech synthesis & deep translation APIs.', lang: 'React', stars: 24, forks: 8 },
    { name: 'smart-railway-tracker', desc: 'ESP8266-driven IoT solution to prevent wildlife accidents on tracks with telemetry.', lang: 'C++', stars: 18, forks: 3 },
  ];

  // Generate GitHub contribution grid (52 weeks x 7 days = mock representation)
  const renderGithubGrid = () => {
    const cells = [];
    const colors = [
      'bg-zinc-900 border-transparent', // 0 commits
      'bg-emerald-950/40 border-emerald-900/10', // 1-3 commits
      'bg-emerald-900/60 border-emerald-800/20', // 4-6 commits
      'bg-emerald-700/60 border-emerald-600/30', // 7-9 commits
      'bg-emerald-500/80 border-emerald-400/40', // 10+ commits
    ];

    // Build 24 columns of 7 cells for compact dashboard grid representation
    for (let i = 0; i < 28 * 7; i++) {
      const val = Math.random();
      let colorClass = colors[0];
      if (val > 0.85) colorClass = colors[4];
      else if (val > 0.7) colorClass = colors[3];
      else if (val > 0.5) colorClass = colors[2];
      else if (val > 0.3) colorClass = colors[1];
      
      cells.push(
        <div 
          key={i} 
          className={`w-[10px] h-[10px] rounded-[2px] border ${colorClass} transition-colors duration-300 hover:scale-125`}
        />
      );
    }
    return cells;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6 w-full"
    >
      {/* Top Banner / System Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-borderSaaS pb-6">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary tracking-tight">System Console</h1>
          <p className="text-xs text-textSecondary mt-1">Telemetry overview, learning cycles, and live repository pipelines.</p>
        </div>
        
        {/* System Health Indicators */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-bgCard border border-borderSaaS">
            <Server size={12} className="text-emerald-400" />
            <span className="text-textSecondary">API Gateway:</span>
            <span className="font-semibold text-emerald-400">ONLINE</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-bgCard border border-borderSaaS">
            <Cloud size={12} className="text-violet-400" />
            <span className="text-textSecondary">Latency:</span>
            <span className="font-mono font-semibold text-violet-400 w-8">{latency}ms</span>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div 
              key={idx}
              variants={itemVariants}
              onClick={() => setActiveTab(kpi.tab)}
              className={`
                p-5 rounded-3xl border ${kpi.color} flex flex-col justify-between h-36 cursor-pointer group transition duration-300 hover:-translate-y-1 shadow-sm
              `}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-textSecondary/80">{kpi.title}</span>
                <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 group-hover:scale-105 transition-transform duration-200">
                  <Icon size={16} />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-3xl font-bold text-textPrimary tracking-tight">{kpi.value}</h3>
                <div className="flex items-center gap-1 mt-1 text-[10px] text-textSecondary">
                  <span>{kpi.indicator}</span>
                  <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Grid: Roadmap & GitHub Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Learning Roadmap (SaaS style) */}
        <motion.div variants={itemVariants} className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-textSecondary">Learning Roadmap</h2>
            <button 
              onClick={() => setActiveTab('learning')}
              className="text-xs text-accent hover:underline flex items-center gap-1 font-medium"
            >
              Expand Roadmaps <ChevronRight size={12} />
            </button>
          </div>
          
          <div className="flex flex-col gap-3">
            {roadmaps.map((road, idx) => (
              <div 
                key={idx} 
                className="p-4 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-2 hover:border-white/10 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-2 h-2 rounded-full bg-violet-500 led-indicator text-violet-400 shrink-0"></div>
                    <h3 className="font-semibold text-sm text-textPrimary truncate">{road.name}</h3>
                  </div>
                  <span className={`
                    text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0
                    ${road.status === 'In Progress' ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20' : ''}
                    ${road.status === 'Next Sprint' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : ''}
                    ${road.status === 'Backlog' ? 'bg-zinc-800 text-textSecondary border border-zinc-700/50' : ''}
                  `}>
                    {road.status}
                  </span>
                </div>
                
                <p className="text-xs text-textSecondary/80 leading-relaxed font-light">{road.desc}</p>
                
                <div className="flex flex-wrap items-center justify-between gap-3 mt-1 pt-2 border-t border-borderSaaS/50">
                  <span className="text-[10px] text-textSecondary/60 font-mono">{road.phase}</span>
                  <div className="flex items-center gap-1">
                    {road.tech.map((t, i) => (
                      <span key={i} className="text-[9px] font-semibold bg-bgSecondary border border-borderSaaS px-1.5 py-0.5 rounded text-textSecondary">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: GitHub & Real-Time telemetry logs */}
        <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-6">
          
          {/* GitHub Mock Section */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-textSecondary">GitHub Activity Workspace</h2>
              <span className="text-[10px] font-semibold text-textSecondary/60 font-mono">github.com/nukmaan-nihal</span>
            </div>

            <div className="p-5 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-4">
              {/* Contribution Grid */}
              <div>
                <span className="text-[10px] font-bold text-textSecondary/60 uppercase tracking-wider block mb-2">Contributions (last 6 months)</span>
                <div className="grid grid-flow-col grid-rows-7 gap-[3px] overflow-hidden p-1.5 bg-bgSecondary/50 border border-borderSaaS/60 rounded-xl justify-center">
                  {renderGithubGrid()}
                </div>
              </div>

              {/* Repositories */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold text-textSecondary/60 uppercase tracking-wider block">Recent Repositories</span>
                <div className="grid grid-cols-2 gap-3">
                  {repoCards.map((repo, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setActiveTab('projects')}
                      className="p-3 bg-bgSecondary/60 border border-borderSaaS hover:border-white/10 rounded-2xl flex flex-col justify-between h-28 cursor-pointer transition"
                    >
                      <h4 className="font-mono text-xs font-bold text-textPrimary hover:text-accent flex items-center gap-1.5 truncate">
                        <FolderCode size={12} className="text-textSecondary shrink-0" />
                        {repo.name}
                      </h4>
                      <p className="text-[10px] text-textSecondary leading-normal line-clamp-2 mt-1">{repo.desc}</p>
                      <div className="flex items-center gap-3 text-[9px] text-textSecondary/60 mt-2">
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-500"></span>
                          {repo.lang}
                        </span>
                        <span>★ {repo.stars}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Commits List */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold text-textSecondary/60 uppercase tracking-wider block">Activity Feed</span>
                <div className="flex flex-col gap-2.5">
                  {recentCommits.map((commit, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-[11px] leading-tight">
                      <div className="mt-0.5 text-textSecondary shrink-0">
                        {commit.type === 'commit' && <GitCommit size={12} className="text-emerald-400" />}
                        {commit.type === 'pull-request' && <GitPullRequest size={12} className="text-violet-400" />}
                        {commit.type === 'branch' && <GitBranch size={12} className="text-sky-400" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="font-mono font-bold text-textPrimary mr-1">{commit.repo}:</span>
                        <span className="text-textSecondary font-light">{commit.message}</span>
                      </div>
                      <span className="text-[9px] text-textSecondary/40 shrink-0 mt-0.5">{commit.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Simulated Logs / Live Terminal */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-wider text-textSecondary">System Telemetry Log</span>
              <div className="flex items-center gap-1 text-[10px] text-textSecondary/50">
                <Activity size={10} className="animate-pulse text-emerald-400" />
                <span className="font-mono">CPU: {cpuLoad}%</span>
              </div>
            </div>
            
            <div className="p-4 bg-[#0F0F11] border border-borderSaaS rounded-3xl font-mono text-[10px] text-emerald-400/90 flex flex-col gap-1.5 terminal-glow h-36 overflow-y-auto">
              <div className="flex items-center gap-1.5 border-b border-borderSaaS/40 pb-1.5 mb-1.5 text-textSecondary">
                <TerminalIcon size={12} />
                <span>workspace-telemetry.sh</span>
                <span className="ml-auto text-[8px] bg-white/5 border border-white/10 px-1 rounded uppercase">Stream</span>
              </div>
              {logs.map((log, idx) => (
                <div key={idx} className="truncate select-none font-mono">
                  <span className="text-textSecondary/40 mr-1.5">&gt;</span>
                  {log}
                </div>
              ))}
            </div>
          </div>

        </motion.div>

      </div>
    </motion.div>
  );
}
