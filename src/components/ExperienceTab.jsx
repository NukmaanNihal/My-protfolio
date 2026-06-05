import React from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Award, 
  Calendar, 
  ExternalLink, 
  FileCheck, 
  Cpu, 
  Zap, 
  Shield 
} from 'lucide-react';

export default function ExperienceTab() {
  const experiences = [
    {
      role: 'MERN Stack Web Developer',
      company: 'Software Engineering Projects',
      period: '2025 - Present',
      type: 'Developer Node',
      icon: Briefcase,
      bullets: [
        'Built full-stack applications using React, Node.js, Express.js and MongoDB databases.',
        'Implemented secure CRUD operations and REST API controller pipelines.',
        'Developed JWT-based token authentication systems and route middleware guards.',
        'Configured cloud architectures and deployed web applications on Amazon Web Services (AWS).'
      ],
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'AWS']
    },
    {
      role: 'Industrial Training Intern',
      company: 'Bosch Training Center',
      period: '2024',
      type: 'Training Node',
      icon: Zap,
      bullets: [
        'Studied industrial engineering concepts and automated manufacturing controls.',
        'Developed electro-hydraulic and pneumatic control circuits.',
        'Gained hands-on experience with hardware components in manufacturing assembly lines.'
      ],
      tags: ['Hydraulics', 'Pneumatics', 'Industrial Automation']
    },
    {
      role: 'VLSI Design Engineer',
      company: 'Electronic Systems Design',
      period: '2024',
      type: 'VLSI Node',
      icon: Cpu,
      bullets: [
        'Analyzed CMOS technology and integrated digital circuit layout architectures.',
        'Designed logic gates and mapped electronic schematics with EDA simulation tools.',
        'Validated propagation delays and power parameters of digital components.'
      ],
      tags: ['CMOS Technology', 'Digital Circuits', 'EDA Tools']
    },
    {
      role: 'PCB Design Specialist',
      company: 'Hardware Systems Lab',
      period: '2023',
      type: 'PCB Node',
      icon: Shield,
      bullets: [
        'Developed circuit designs and multi-layer board routing templates.',
        'Drafted schematic captures and generated hardware gerber files for fabrication.',
        'Prototyped hardware controllers and troubleshot signal noises in active assemblies.'
      ],
      tags: ['Circuit Design', 'Routing', 'Gerber Generation', 'Prototyping']
    }
  ];

  const certifications = [
    { name: 'MERN Stack Full Stack Development', issuer: 'Software Development Institute', date: '2025', code: 'CRT-MERN-894', link: '#' },
    { name: 'Bosch Industrial Training Certificate', issuer: 'Bosch Training Center', date: '2024', code: 'CRT-BOSCH-332', link: '#' },
    { name: 'VLSI Digital Circuit Design', issuer: 'EDA Systems Inc.', date: '2024', code: 'CRT-VLSI-402', link: '#' },
    { name: 'PCB Hardware Routing & Prototyping', issuer: 'Hardware Lab Academy', date: '2023', code: 'CRT-PCB-211', link: '#' },
    { name: 'C++ Programming Certification', issuer: 'Global Coding Authority', date: '2023', code: 'CRT-CPP-105', link: '#' }
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Page Header */}
      <div className="border-b border-borderSaaS pb-6">
        <h1 className="text-2xl font-bold text-textPrimary tracking-tight">Experience & Certifications</h1>
        <p className="text-xs text-textSecondary mt-1 font-light">
          Professional development log, industry training, and cloud/hardware credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Timeline */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider block mb-2">Development Log Timeline</span>
          
          <div className="relative pl-6 border-l border-borderSaaS flex flex-col gap-6">
            
            {experiences.map((exp, idx) => {
              const Icon = exp.icon;
              return (
                <div key={idx} className="relative">
                  
                  {/* Timeline bullet dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-bgSecondary border-2 border-accent flex items-center justify-center">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full led-indicator text-accent animate-pulse"></span>
                  </div>

                  {/* Timeline Card */}
                  <div className="p-5 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-3 hover:border-white/10 transition duration-300">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-sm text-textPrimary">{exp.role}</h3>
                        <p className="text-xs text-textSecondary/80 mt-0.5">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono text-textSecondary bg-bgSecondary border border-borderSaaS px-2 py-0.5 rounded">
                          {exp.period}
                        </span>
                        <span className="text-[8px] font-bold text-accent bg-accent/10 border border-accent/20 px-1.5 py-0.5 rounded uppercase font-mono">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <ul className="flex flex-col gap-1.5 text-xs text-textSecondary/90 font-light leading-relaxed pl-4 list-disc">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-2 pt-3 border-t border-borderSaaS/50">
                      {exp.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] font-mono bg-bgSecondary border border-borderSaaS/60 px-1.5 py-0.5 rounded text-textSecondary/80">{tag}</span>
                      ))}
                    </div>
                  </div>

                </div>
              );
            })}

          </div>
        </div>

        {/* Right Column: Certifications Grid */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider block mb-2">Verified Credentials</span>

          <div className="flex flex-col gap-3">
            {certifications.map((cert, idx) => (
              <div 
                key={idx} 
                className="p-4 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-2 hover:border-white/10 transition duration-200"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Award size={14} className="text-accent shrink-0" />
                    <h4 className="text-xs font-bold text-textPrimary leading-tight line-clamp-1">{cert.name}</h4>
                  </div>
                  <span className="text-[8px] font-mono text-textSecondary bg-bgSecondary border border-borderSaaS px-1 rounded shrink-0">{cert.date}</span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-textSecondary/60 mt-1">
                  <span>{cert.issuer}</span>
                </div>

                <div className="flex items-center justify-between gap-2 mt-1 pt-2 border-t border-borderSaaS/40 text-[9px] font-mono">
                  <span className="text-textSecondary/40">ID: {cert.code}</span>
                  <a 
                    href={cert.link} 
                    className="flex items-center gap-1 text-accent hover:underline"
                    onClick={(e) => { e.preventDefault(); alert(`Simulating certificate verification for: ${cert.code}`); }}
                  >
                    Verify Node <ExternalLink size={8} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
