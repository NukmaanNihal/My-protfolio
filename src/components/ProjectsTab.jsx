import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  Cpu, 
  ArrowRight, 
  Play, 
  Layers, 
  GitBranch, 
  Clock, 
  Compass, 
  Volume2, 
  CheckCircle2, 
  AlertTriangle, 
  Wifi, 
  Database,
  Radio,
  FileText
} from 'lucide-react';

export default function ProjectsTab() {
  const [activeProject, setActiveProject] = useState('vox'); // 'vox' or 'railway'

  // VoxTranslate translation mock states
  const [inputText, setInputText] = useState('Building scalable IoT systems.');
  const [translatedText, setTranslatedText] = useState('Construyendo sistemas de IoT escalables.');
  const [isTranslating, setIsTranslating] = useState(false);
  const [audioWaveform, setAudioWaveform] = useState(false);

  // Smart Railway live telemetry mock states
  const [sensorStatus, setSensorStatus] = useState('SAFE');
  const [distance, setDistance] = useState(120); // cm/meters
  const [alerts, setAlerts] = useState([
    { time: '10:14:02', status: 'SYS', msg: 'ESP8266 connection established' },
    { time: '10:14:05', status: 'OK', msg: 'Ultrasonic sensor calibrated' },
    { time: '10:15:30', status: 'INFO', msg: 'Blink cycle telemetry packet sent' }
  ]);

  // Simulate translation action
  const handleTranslate = () => {
    setIsTranslating(true);
    setAudioWaveform(true);
    setTimeout(() => {
      setIsTranslating(false);
      setAudioWaveform(false);
      if (inputText.toLowerCase().includes('iot')) {
        setTranslatedText('Construyendo sistemas de IoT escalables.');
      } else {
        setTranslatedText('Traducción en tiempo real completada.');
      }
    }, 1500);
  };

  // Simulate Smart Railway live warning/alert telemetry
  useEffect(() => {
    const timer = setInterval(() => {
      const isAnimalDetected = Math.random() > 0.75;
      if (isAnimalDetected) {
        setSensorStatus('WARNING');
        const d = Math.floor(Math.random() * 25) + 5; // close animal distance (5-30cm)
        setDistance(d);
        
        const timestamp = new Date().toLocaleTimeString();
        setAlerts(prev => [
          { time: timestamp, status: 'ALERT', msg: `Obstacle detected at ${d}cm. Warning packet broadcasted.` },
          ...prev.slice(0, 4)
        ]);

        // Automatically clear back to SAFE after 4 seconds
        setTimeout(() => {
          setSensorStatus('SAFE');
          setDistance(120);
          const tClear = new Date().toLocaleTimeString();
          setAlerts(prev => [
            { time: tClear, status: 'RESOLVED', msg: 'Track cleared. System returned to standby.' },
            ...prev.slice(0, 4)
          ]);
        }, 4000);
      }
    }, 8000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Tab Header Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-borderSaaS pb-6">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary tracking-tight">Project Workspace</h1>
          <p className="text-xs text-textSecondary mt-1">Product engineering consoles, live runtimes, and system layouts.</p>
        </div>
        
        {/* Toggle between projects */}
        <div className="flex p-1 bg-bgCard border border-borderSaaS rounded-2xl self-start">
          <button
            onClick={() => setActiveProject('vox')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition duration-200 flex items-center gap-2 ${activeProject === 'vox' ? 'bg-bgSecondary text-textPrimary border border-borderSaaS shadow-sm' : 'text-textSecondary hover:text-textPrimary'}`}
          >
            <Layers size={14} className={activeProject === 'vox' ? 'text-accent' : ''} />
            VoxTranslate
          </button>
          <button
            onClick={() => setActiveProject('railway')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition duration-200 flex items-center gap-2 ${activeProject === 'railway' ? 'bg-bgSecondary text-textPrimary border border-borderSaaS shadow-sm' : 'text-textSecondary hover:text-textPrimary'}`}
          >
            <Radio size={14} className={activeProject === 'railway' ? 'text-accent' : ''} />
            Smart Railway Tracker
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeProject === 'vox' ? (
          /* =========================================================================
             VOXTRANSLATE PRODUCT PAGE
             ========================================================================= */
          <motion.div
            key="vox"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left Column: Product Info & Architecture */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Product Info Card */}
              <div className="p-6 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center font-bold text-violet-400">
                    VT
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-textPrimary tracking-tight">VoxTranslate</h2>
                    <span className="text-[10px] font-bold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">Featured Product</span>
                  </div>
                </div>

                <p className="text-sm font-light text-textSecondary leading-relaxed">
                  A modern web platform bridging languages through cloud translation nodes and speech synthesis APIs. Designed for micro-second request cycles and robust audio stream processing.
                </p>

                {/* Key Features List */}
                <div className="flex flex-col gap-2 mt-2">
                  <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Product Core Capabilities</span>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { title: 'Voice Recognition', desc: 'Real-time speech detection to trigger hands-free input pipelines.' },
                      { title: 'Text Translation', desc: 'Fast semantic translations with contextual dialect matches.' },
                      { title: 'Multi-language Support', desc: 'Broad translation support covering dozens of regional languages.' },
                      { title: 'Responsive Interface', desc: 'High-performance layout built for mobile, tablet, and desktop dashboards.' }
                    ].map((feat, idx) => (
                      <div key={idx} className="p-3 bg-bgSecondary/60 border border-borderSaaS/60 rounded-2xl">
                        <h4 className="text-xs font-bold text-textPrimary flex items-center gap-1.5">
                          <CheckCircle2 size={12} className="text-accent shrink-0" />
                          {feat.title}
                        </h4>
                        <p className="text-[10px] text-textSecondary/80 leading-normal mt-1">{feat.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Badge Row */}
                <div className="flex flex-wrap items-center gap-2 mt-2 pt-4 border-t border-borderSaaS/50">
                  <span className="text-[10px] text-textSecondary/60 font-mono">Tech Stack:</span>
                  {['React.js', 'Speech Recognition API', 'Translation API', 'Tailwind CSS'].map((stack) => (
                    <span key={stack} className="text-[10px] font-mono bg-bgSecondary border border-borderSaaS px-2 py-0.5 rounded-lg text-textSecondary">{stack}</span>
                  ))}
                </div>
              </div>

              {/* Architecture Layer Card */}
              <div className="p-6 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-textSecondary">Platform Architecture View</span>
                
                {/* Node Connection Flow */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-bgSecondary/50 border border-borderSaaS/60 rounded-2xl relative">
                  
                  {/* Layer 1 */}
                  <div className="flex flex-col items-center p-3 bg-bgCard border border-borderSaaS/80 rounded-xl w-36 text-center z-10">
                    <Layers size={16} className="text-violet-400 mb-1.5" />
                    <span className="font-mono text-[10px] font-bold text-textPrimary">React Frontend</span>
                    <span className="text-[8px] text-textSecondary/70 mt-0.5">Vite Client Node</span>
                  </div>

                  <ArrowRight size={16} className="text-textSecondary/40 rotate-90 md:rotate-0" />

                  {/* Layer 2 */}
                  <div className="flex flex-col items-center p-3 bg-bgCard border border-borderSaaS/80 rounded-xl w-36 text-center z-10">
                    <Database size={16} className="text-violet-400 mb-1.5" />
                    <span className="font-mono text-[10px] font-bold text-textPrimary">Translation API</span>
                    <span className="text-[8px] text-textSecondary/70 mt-0.5">Deep Translation Engine</span>
                  </div>

                  <ArrowRight size={16} className="text-textSecondary/40 rotate-90 md:rotate-0" />

                  {/* Layer 3 */}
                  <div className="flex flex-col items-center p-3 bg-bgCard border border-borderSaaS/80 rounded-xl w-36 text-center z-10">
                    <Cpu size={16} className="text-violet-400 mb-1.5" />
                    <span className="font-mono text-[10px] font-bold text-textPrimary">Speech Processor</span>
                    <span className="text-[8px] text-textSecondary/70 mt-0.5">Browser SpeechRecognition</span>
                  </div>

                </div>
              </div>

              {/* Future Product Roadmap */}
              <div className="p-6 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-textSecondary">Product Release Roadmap</span>
                <div className="flex flex-col gap-3 font-mono">
                  {[
                    { release: 'v1.1.0', desc: 'Offline support with browser-cached vocabulary packs.', status: 'planning' },
                    { release: 'v1.2.0', desc: 'Integrate deep translation models using WebGL custom shaders.', status: 'scheduled' },
                    { release: 'v2.0.0', desc: 'Add real-time multi-agent conference translation calls.', status: 'future' }
                  ].map((r, i) => (
                    <div key={i} className="flex items-start gap-4 text-xs">
                      <span className="text-accent font-bold min-w-[50px]">{r.release}</span>
                      <span className="text-textSecondary/40 font-bold shrink-0">|</span>
                      <span className="text-textSecondary leading-normal flex-1">{r.desc}</span>
                      <span className="text-[9px] uppercase font-bold text-textSecondary/60 bg-bgSecondary border border-borderSaaS px-1.5 rounded">{r.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Live Translation Demo (Mock Sandbox UI) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              <div className="flex flex-col gap-3">
                <span className="text-sm font-bold uppercase tracking-wider text-textSecondary">Live Product Sandbox</span>
                
                {/* Translator UI Mockup */}
                <div className="bg-[#0F0F11] border border-borderSaaS rounded-3xl p-5 flex flex-col gap-4 shadow-xl relative overflow-hidden terminal-glow">
                  {/* Header bar */}
                  <div className="flex items-center justify-between border-b border-borderSaaS/40 pb-3 mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                    </div>
                    <span className="text-[10px] font-mono text-textSecondary/50 uppercase">VoxTranslate Sandbox</span>
                  </div>

                  {/* Translator Controls */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase font-bold text-textSecondary/60 tracking-wider">Input (EN)</label>
                      <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        className="p-3 text-xs glass-input rounded-2xl font-light"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase font-bold text-textSecondary/60 tracking-wider">Output (ES)</label>
                      <div className="p-3 text-xs bg-bgSecondary/80 border border-borderSaaS rounded-2xl min-h-[42px] flex items-center text-textPrimary/90 font-light select-all">
                        {isTranslating ? 'Processing node routing...' : translatedText}
                      </div>
                    </div>
                  </div>

                  {/* Audio wave animation container */}
                  <div className="h-14 bg-bgSecondary/40 border border-borderSaaS/60 rounded-2xl flex items-center justify-center p-3 overflow-hidden">
                    {audioWaveform ? (
                      <div className="flex items-end gap-1.5 h-full">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((val, i) => (
                          <motion.div 
                            key={i}
                            animate={{ height: [10, val * 5, 10] }}
                            transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.03 }}
                            className="w-1 bg-accent rounded-full"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-[10px] text-textSecondary/40 font-mono">
                        <Volume2 size={14} />
                        <span>Ready for speech input node</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <button 
                    onClick={handleTranslate}
                    disabled={isTranslating}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-accent hover:bg-violet-600 active:scale-95 text-white text-xs font-semibold transition"
                  >
                    {isTranslating ? 'Running Pipeline...' : 'Run Translation API'}
                    <Play size={12} fill="white" />
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        ) : (
          /* =========================================================================
             SMART RAILWAY TRACKING SYSTEM PAGE
             ========================================================================= */
          <motion.div
            key="railway"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left Column: Project Telemetry Console */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Product Info */}
              <div className="p-6 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center font-bold text-emerald-400">
                    SR
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-textPrimary tracking-tight">Smart Railway Tracking System</h2>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">IoT Workspace</span>
                  </div>
                </div>

                <p className="text-sm font-light text-textSecondary leading-relaxed">
                  An embedded IoT solution designed to safeguard wildlife and humans near train pathways. Utilizes an ESP8266 node connected with distance and motion detectors to instantly publish alerts.
                </p>

                {/* Features */}
                <div className="flex flex-col gap-2 mt-2">
                  <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">System Capabilities</span>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { title: 'Animal Detection', desc: 'Ultrasonic tracking algorithm filters environmental noise from physical triggers.' },
                      { title: 'Real-time Monitoring', desc: 'Continuous sensor polling and wireless telemetry packets published to dashboard nodes.' },
                      { title: 'Wireless Alerts', desc: 'Sub-second emergency broadcasting via ESP8266 radio modules.' },
                      { title: 'Safety Automation', desc: 'Triggers signal flags, lights, and auditory alerts when threats are identified.' }
                    ].map((feat, idx) => (
                      <div key={idx} className="p-3 bg-bgSecondary/60 border border-borderSaaS/60 rounded-2xl">
                        <h4 className="text-xs font-bold text-textPrimary flex items-center gap-1.5">
                          <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                          {feat.title}
                        </h4>
                        <p className="text-[10px] text-textSecondary/80 leading-normal mt-1">{feat.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap items-center gap-2 mt-2 pt-4 border-t border-borderSaaS/50">
                  <span className="text-[10px] text-textSecondary/60 font-mono">Hardware Node:</span>
                  {['ESP8266 WiFi', 'HC-SR04 Sensors', 'Embedded C++', 'Wireless Telemetry'].map((stack) => (
                    <span key={stack} className="text-[10px] font-mono bg-bgSecondary border border-borderSaaS px-2 py-0.5 rounded-lg text-textSecondary">{stack}</span>
                  ))}
                </div>
              </div>

              {/* Hardware Connection Architecture Flow */}
              <div className="p-6 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-textSecondary">Hardware Signal Architecture</span>
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-bgSecondary/50 border border-borderSaaS/60 rounded-2xl">
                  
                  <div className="flex flex-col items-center p-3 bg-bgCard border border-borderSaaS/80 rounded-xl w-36 text-center">
                    <Cpu size={16} className="text-emerald-400 mb-1.5" />
                    <span className="font-mono text-[10px] font-bold text-textPrimary">Ultrasonic Sensor</span>
                    <span className="text-[8px] text-textSecondary/70 mt-0.5">HC-SR04 Module</span>
                  </div>

                  <ArrowRight size={16} className="text-textSecondary/40 rotate-90 md:rotate-0" />

                  <div className="flex flex-col items-center p-3 bg-bgCard border border-borderSaaS/80 rounded-xl w-36 text-center">
                    <Radio size={16} className="text-emerald-400 mb-1.5" />
                    <span className="font-mono text-[10px] font-bold text-textPrimary">ESP8266 Node</span>
                    <span className="text-[8px] text-textSecondary/70 mt-0.5">Microcontroller Unit</span>
                  </div>

                  <ArrowRight size={16} className="text-textSecondary/40 rotate-90 md:rotate-0" />

                  <div className="flex flex-col items-center p-3 bg-bgCard border border-borderSaaS/80 rounded-xl w-36 text-center">
                    <Terminal size={16} className="text-emerald-400 mb-1.5" />
                    <span className="font-mono text-[10px] font-bold text-textPrimary">Cloud Alert Node</span>
                    <span className="text-[8px] text-textSecondary/70 mt-0.5">MQTT Broker / API</span>
                  </div>

                </div>
              </div>

              {/* Hardware Project Timeline */}
              <div className="p-6 bg-bgCard border border-borderSaaS rounded-3xl flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-textSecondary">Hardware Development Timeline</span>
                <div className="flex flex-col gap-3 font-mono">
                  {[
                    { phase: '01', desc: 'Breadboard circuit validation & sensor integration tests.', date: 'May 2026' },
                    { phase: '02', desc: 'Optimizing wireless sleep intervals and telemetry formats.', date: 'Jun 2026' },
                    { phase: '03', desc: 'Packaging custom enclosures and track-side mounting test.', date: 'Jul 2026' }
                  ].map((t, i) => (
                    <div key={i} className="flex items-start gap-4 text-xs">
                      <span className="text-emerald-400 font-bold">Phase {t.phase}</span>
                      <span className="text-textSecondary/40 font-bold shrink-0">|</span>
                      <span className="text-textSecondary leading-normal flex-1">{t.desc}</span>
                      <span className="text-[10px] text-textSecondary/50 shrink-0 font-light">{t.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Live ESP8266 Telemetry Simulator */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              <div className="flex flex-col gap-3">
                <span className="text-sm font-bold uppercase tracking-wider text-textSecondary">IoT Dashboard Console</span>
                
                <div className="bg-[#0F0F11] border border-borderSaaS rounded-3xl p-5 flex flex-col gap-4 shadow-xl terminal-glow">
                  {/* Console Header */}
                  <div className="flex items-center justify-between border-b border-borderSaaS/40 pb-3 mb-1">
                    <div className="flex items-center gap-1.5">
                      <Wifi size={14} className={sensorStatus === 'WARNING' ? 'text-rose-400 animate-pulse' : 'text-emerald-400'} />
                      <span className="text-[10px] font-mono uppercase text-textPrimary tracking-tight">esp8266-controller-node</span>
                    </div>
                    <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider
                      ${sensorStatus === 'SAFE' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}
                    `}>
                      {sensorStatus}
                    </span>
                  </div>

                  {/* Telemetry Metrics Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-bgSecondary/80 border border-borderSaaS rounded-2xl">
                      <span className="text-[9px] uppercase font-bold text-textSecondary/60 tracking-wider block">Obstacle Distance</span>
                      <span className={`text-xl font-mono font-bold block mt-1 ${sensorStatus === 'WARNING' ? 'text-rose-400' : 'text-textPrimary'}`}>
                        {distance} cm
                      </span>
                    </div>
                    <div className="p-3 bg-bgSecondary/80 border border-borderSaaS rounded-2xl">
                      <span className="text-[9px] uppercase font-bold text-textSecondary/60 tracking-wider block">Signal Power</span>
                      <span className="text-xl font-mono font-bold text-textPrimary block mt-1">-67 dBm</span>
                    </div>
                  </div>

                  {/* Telemetry Event Stream */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] uppercase font-bold text-textSecondary/60 tracking-wider">Device Stream logs</span>
                    <div className="p-3 bg-bgSecondary border border-borderSaaS rounded-2xl font-mono text-[10px] text-textSecondary flex flex-col gap-2 h-44 overflow-y-auto">
                      {alerts.map((alert, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 leading-relaxed">
                          <span className="text-textSecondary/40 shrink-0">{alert.time}</span>
                          <span className={`font-bold shrink-0
                            ${alert.status === 'ALERT' ? 'text-red-400' : ''}
                            ${alert.status === 'RESOLVED' ? 'text-emerald-400' : ''}
                            ${alert.status === 'OK' ? 'text-sky-400' : ''}
                            ${alert.status === 'INFO' ? 'text-zinc-500' : ''}
                          `}>
                            [{alert.status}]
                          </span>
                          <span className="text-textPrimary/80 font-light truncate">{alert.msg}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
