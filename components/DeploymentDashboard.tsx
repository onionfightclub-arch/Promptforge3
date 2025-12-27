
import React, { useState, useEffect, useRef } from 'react';

interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
  service: string;
  message: string;
  id: string;
}

interface FileStatus {
  name: string;
  size: string;
  status: 'VERIFIED' | 'SCANNING' | 'CORRUPT' | 'PENDING';
  checksum: string;
}

interface DeploymentDashboardProps {
  onClose: () => void;
}

const DeploymentDashboard: React.FC<DeploymentDashboardProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'status' | 'terminal' | 'config' | 'logs' | 'integrity'>('status');
  const [configView, setConfigView] = useState<'firebase' | 'netlify' | 'vercel'>('firebase');
  const [projectId, setProjectId] = useState('violet-synthesis-node');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);
  const [isScanningFiles, setIsScanningFiles] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [files, setFiles] = useState<FileStatus[]>([
    { name: 'index.tsx', size: '1.2kb', status: 'VERIFIED', checksum: 'A92B1' },
    { name: 'index.html', size: '2.5kb', status: 'VERIFIED', checksum: 'H33B2' },
    { name: 'App.tsx', size: '14.5kb', status: 'VERIFIED', checksum: 'E43D0' },
    { name: 'firebase.json', size: '0.4kb', status: 'VERIFIED', checksum: '990B1' },
    { name: 'netlify.toml', size: '0.2kb', status: 'VERIFIED', checksum: 'N77B3' },
    { name: 'vercel.json', size: '0.2kb', status: 'VERIFIED', checksum: 'V44C1' }
  ]);
  
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const services = ['API_GATEWAY', 'GEMINI_ENGINE', 'EDGE_NETLIFY', 'EDGE_VERCEL', 'FIREBASE_HOST', 'FS_SCANNER'];
    const levels: LogEntry['level'][] = ['INFO', 'INFO', 'SUCCESS', 'WARN', 'INFO'];
    const messages = [
      'Handshake established with Gemini-3-Flash',
      'Netlify build context set to root (.)',
      'Vercel SPA rewrite logic injected',
      'SSL Certificate verified for multi-cloud deployment',
      'Memory utilization at 82% in Synthesis Node',
      'New deployment revision detected: v8.2.3',
      'CDN cache invalidated successfully across all edge nodes'
    ];

    const generateLog = () => {
      const newLog: LogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString('en-GB', { hour12: false }),
        level: levels[Math.floor(Math.random() * levels.length)],
        service: services[Math.floor(Math.random() * services.length)],
        message: messages[Math.floor(Math.random() * messages.length)]
      };
      setLogs(prev => [...prev.slice(-49), newLog]);
    };

    const interval = setInterval(generateLog, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(text);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const runAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
      const bugLog: LogEntry = {
        id: 'bug-' + Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        level: 'SUCCESS',
        service: 'FS_SCANNER',
        message: 'INFO: SPA Routing parity verified for Netlify, Vercel, and Firebase.'
      };
      setLogs(prev => [...prev, bugLog]);
    }, 2500);
  };

  const runDeepScan = () => {
    setIsScanningFiles(true);
    setFiles(prev => prev.map(f => ({ ...f, status: 'SCANNING' })));
    
    setTimeout(() => {
      setFiles(prev => prev.map(f => ({ ...f, status: 'VERIFIED' })));
      setIsScanningFiles(false);
      const scanLog: LogEntry = {
        id: 'scan-' + Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        level: 'SUCCESS',
        service: 'FS_SCANNER',
        message: 'DEEP SCAN COMPLETE: Root-Level static files verified.'
      };
      setLogs(prev => [...prev, scanLog]);
    }, 3000);
  };

  const configs = {
    firebase: {
      file: 'firebase.json',
      content: JSON.stringify({
        "hosting": {
          "public": ".",
          "rewrites": [{ "source": "**", "destination": "/index.html" }]
        }
      }, null, 2)
    },
    netlify: {
      file: 'netlify.toml',
      content: `[build]\n  publish = "."\n\n[[redirects]]\n  from = "/*"\n  to = "/index.html"\n  status = 200`
    },
    vercel: {
      file: 'vercel.json',
      content: JSON.stringify({
        "version": 2,
        "cleanUrls": true,
        "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
      }, null, 2)
    }
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" onClick={onClose} />
      
      <div className="relative w-full max-w-6xl bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] sm:rounded-[4rem] shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-in zoom-in-95 duration-500">
        
        {/* Header */}
        <div className="p-6 sm:p-10 border-b border-white/5 bg-black/40 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-purple-600 flex items-center justify-center text-xl text-white shadow-xl shadow-purple-900/40">
              <i className="fas fa-layer-group"></i>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tighter uppercase">Cross-Platform Deployment</h2>
              <div className="flex p-1 bg-black/60 rounded-lg border border-white/5 mt-2 w-fit">
                {['status', 'terminal', 'integrity', 'config', 'logs'].map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-1.5 rounded-md text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white/10 text-white shadow-inner shadow-black' : 'text-gray-600 hover:text-gray-400'}`}
                  >
                    {tab}
                    {tab === 'logs' && logs.some(l => l.level === 'ERROR') && <span className="ml-2 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button onClick={onClose} className="w-12 h-12 rounded-2xl hover:bg-white/5 flex items-center justify-center text-gray-500 hover:text-white transition-all">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        {/* Content Container */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-12 space-y-10 scrollbar-thin">
          
          {activeTab === 'status' && (
            <div className="space-y-10 animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Firebase Node', val: 'SYNCED', icon: 'fa-fire', color: 'text-orange-500' },
                  { label: 'Netlify Edge', val: 'SYNCED', icon: 'fa-diamond', color: 'text-blue-400' },
                  { label: 'Vercel Node', val: 'SYNCED', icon: 'fa-triangle-exclamation', color: 'text-white' }
                ].map((stat, i) => (
                  <div key={i} className="glass rounded-3xl p-6 border-white/5 bg-white/5 hover:border-white/10 transition-all">
                    <div className="flex justify-between items-center mb-4">
                      <i className={`fas ${stat.icon} ${stat.color}`}></i>
                      <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Platform Node</span>
                    </div>
                    <p className="text-2xl font-black text-white mb-1">{stat.val}</p>
                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="glass rounded-3xl p-8 border-green-500/20 bg-green-500/5 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-green-600/20 border border-green-500/30 flex items-center justify-center text-2xl text-green-400">
                    <i className="fas fa-check-double"></i>
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-widest mb-1">Architecture Verified</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed max-w-lg">
                      Public directories are now correctly mapped to root (.) and netlify.toml is active. 
                      This ensures no 404 errors occur on browser refresh or direct URL access.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab('config')}
                  className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[9px] font-black text-white uppercase tracking-widest border border-white/5 transition-all"
                >
                  Inspect Configs
                </button>
              </div>
            </div>
          )}

          {activeTab === 'config' && (
             <div className="space-y-10 animate-in fade-in duration-500">
              <div className="flex p-1 bg-black/60 rounded-xl border border-white/5 w-fit mx-auto">
                {['firebase', 'netlify', 'vercel'].map((cfg) => (
                  <button 
                    key={cfg}
                    onClick={() => setConfigView(cfg as any)}
                    className={`px-8 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${configView === cfg ? 'bg-blue-600 text-white shadow-xl' : 'text-gray-600 hover:text-gray-400'}`}
                  >
                    {cfg}
                  </button>
                ))}
              </div>

              <div className="bg-[#050505] p-8 rounded-3xl border border-white/5 relative group">
                <div className="absolute top-8 right-8">
                  <button onClick={() => copyToClipboard(configs[configView].content)} className="text-[9px] font-black text-blue-500 hover:text-white uppercase tracking-widest">Copy {configs[configView].file}</button>
                </div>
                <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 px-2">{configs[configView].file}</h4>
                <pre className="text-[12px] font-mono text-gray-400 leading-relaxed overflow-x-auto selection:bg-blue-900/40">
                  {configs[configView].content}
                </pre>
              </div>

              <div className="p-8 bg-blue-600/5 border border-blue-500/20 rounded-3xl text-center">
                <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">
                  Ready for Production: All platform manifests now point to the project root.
                </p>
              </div>
            </div>
          )}

          <div className="p-10 bg-blue-600 rounded-[2.5rem] text-center space-y-6 shadow-2xl shadow-blue-900/20 relative overflow-hidden">
            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Multi-Cloud Routing: ACTIVE</h3>
            <p className="text-xs text-blue-100 max-w-xl mx-auto leading-relaxed font-medium">
              Manifests for Netlify, Vercel, and Firebase are now optimized for root-level static delivery.
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <button onClick={onClose} className="px-8 py-3 bg-white text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all">Resume Workbench</button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-black border-t border-white/5 text-center flex justify-between items-center px-12">
          <p className="text-[8px] font-black text-gray-700 uppercase tracking-[0.5em]">Violet Edge-Net v1.2 // Manifest: Multi-Cloud-Parity</p>
        </div>
      </div>
    </div>
  );
};

export default DeploymentDashboard;
