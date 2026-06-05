import React from 'react';
import { motion } from 'framer-motion';
import { 
  Compass, 
  CheckCircle2, 
  Circle, 
  Play, 
  BookOpen, 
  Terminal, 
  GitBranch, 
  Network 
} from 'lucide-react';

export default function LearningTab() {
  const roadmaps = [
    {
      area: 'AWS Cloud Architecture',
      status: 'STAGED',
      color: 'border-violet-500/20 text-violet-400 bg-violet-500/5',
      accentColor: '#8B5CF6',
      desc: 'Mastering public cloud hosting, server scaling, IAM policies, and VPC architecture.',
      milestones: [
        { name: 'Identity & Access Management (IAM)', status: 'completed' },
        { name: 'EC2 Compute Nodes & Auto Scaling Groups', status: 'completed' },
        { name: 'VPC subnets, internet gateways & routing tables', status: 'in-progress' },
        { name: 'S3 storage & bucket access policies', status: 'planned' }
      ]
    },
    {
      area: 'Docker Container Systems',
      status: 'STAGED',
      color: 'border-sky-500/20 text-sky-400 bg-sky-500/5',
      accentColor: '#0ea5e9',
      desc: 'Containerizing multi-stage application builds for local isolation and cluster compatibility.',
      milestones: [
        { name: 'Writing performant lightweight Dockerfiles', status: 'completed' },
        { name: 'Multi-stage builds targeting development vs production', status: 'completed' },
        { name: 'Docker Compose orchestration for multi-container clusters', status: 'in-progress' },
        { name: 'Configuring network bridges and volume mounts', status: 'planned' }
      ]
    },
    {
      area: 'GitHub Actions CI/CD',
      status: 'TESTING',
      color: 'border-emerald-500/20 text-emerald-400 bg-emerald-500/5',
      accentColor: '#10b981',
      desc: 'Automating workspace tests, compilation verifications, and Vercel/AWS deployment pipelines.',
      milestones: [
        { name: 'Writing workflow yaml configurations', status: 'completed' },
        { name: 'Triggering actions on repository push/PR actions', status: 'completed' },
        { name: 'Encrypted action secrets & env mappings', status: 'in-progress' },
        { name: 'Integrating self-hosted runners & CD targets', status: 'planned' }
      ]
    },
    {
      area: 'DevOps & Systems Orchestration',
      status: 'BACKLOG',
      color: 'border-pink-500/20 text-pink-400 bg-pink-500/5',
      accentColor: '#ec4899',
      desc: 'Exploring systems reliability, infrastructure-as-code, and automated deployment patterns.',
      milestones: [
        { name: 'Continuous deployment configurations & rollbacks', status: 'completed' },
        { name: 'System logs management, metrics aggregations', status: 'in-progress' },
        { name: 'Infrastructure definitions with cloud scripts', status: 'planned' },
        { name: 'Automated performance monitoring dashboards', status: 'planned' }
      ]
    },
    {
      area: 'Kubernetes Cluster Control',
      status: 'BACKLOG',
      color: 'border-amber-500/20 text-amber-400 bg-amber-500/5',
      accentColor: '#f59e0b',
      desc: 'Configuring orchestrations for self-healing pods, ingress controllers, and load balancing.',
      milestones: [
        { name: 'Kubernetes core concepts (Pods, Services, Deployments)', status: 'in-progress' },
        { name: 'Configuring volume storage claims and access nodes', status: 'planned' },
        { name: 'Ingress rules & domain SSL routing', status: 'planned' },
        { name: 'Horizontal Pod Autoscalers (HPA) validation', status: 'planned' }
      ]
    }
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Header */}
      <div className="border-b border-borderSaaS pb-6">
        <h1 className="text-2xl font-bold text-textPrimary tracking-tight">Learning Roadmap</h1>
        <p className="text-xs text-textSecondary mt-1 font-light">
          Active system training pipelines. Designed as modular learning nodes (progress bars omitted).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roadmaps.map((road, idx) => (
          <div 
            key={idx}
            className={`p-6 bg-bgCard border rounded-3xl flex flex-col justify-between hover:border-white/10 transition duration-300 ${road.color.split(' ')[0]} ${road.color.split(' ')[2]}`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-sm text-textPrimary">{road.area}</h3>
                <span className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border border-white/5 bg-bgSecondary text-textSecondary">
                  {road.status}
                </span>
              </div>
              
              <p className="text-xs text-textSecondary/80 font-light leading-relaxed">
                {road.desc}
              </p>

              {/* Milestones list */}
              <div className="flex flex-col gap-2 mt-2">
                <span className="text-[9px] font-mono uppercase tracking-wider text-textSecondary/40">Syllabus Node Checkpoints</span>
                <div className="flex flex-col gap-1.5">
                  {road.milestones.map((mile, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      {mile.status === 'completed' && <CheckCircle2 size={12} className="text-accent shrink-0" />}
                      {mile.status === 'in-progress' && <Play size={12} className="text-sky-400 shrink-0" />}
                      {mile.status === 'planned' && <Circle size={12} className="text-textSecondary/30 shrink-0" />}
                      
                      <span className={`
                        font-light
                        ${mile.status === 'completed' ? 'text-textSecondary/50 line-through' : ''}
                        ${mile.status === 'in-progress' ? 'text-textPrimary font-normal' : 'text-textSecondary/80'}
                      `}>
                        {mile.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 mt-6 pt-3 border-t border-borderSaaS/40 text-[9px] text-textSecondary/40 font-mono">
              <span className="flex items-center gap-1">
                <BookOpen size={10} />
                <span>Standard DevOps Curriculum</span>
              </span>
              <span>EST. Completion: Q3 2026</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
