import React from 'react';
import { Terminal, ShieldCheck, Activity, ChevronRight, Server, Cpu, Database } from 'lucide-react';

export function BoldDark() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden font-sans" style={{ background: "#0f172a" }}>
      {/* Subtle grid background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />
      
      {/* Top right subtle glow */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto px-6 lg:px-8 py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Content */}
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
              <ShieldCheck className="w-4 h-4" />
              <span>24/7 Expert Infrastructure Support</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
              Linux Server Management You Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Actually Trust</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10 max-w-xl">
              We keep your servers fast, secure, and always online. From complex migrations to 2am emergency recovery, our expert engineers have your back.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 text-white font-semibold text-base hover:bg-blue-500 transition-all duration-200 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)]"
              >
                Get Expert Help Now
                <ChevronRight className="w-4 h-4" />
              </a>
              <a 
                href="/services" 
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-800/50 text-slate-300 font-semibold text-base hover:bg-slate-800 transition-all duration-200 border border-slate-700 hover:border-slate-600"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right Column - Terminal Visual */}
          <div className="relative">
            {/* Decorative background block */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent rounded-2xl transform translate-x-4 translate-y-4 -z-10 border border-slate-800" />
            
            <div className="bg-[#0b1121] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden font-mono text-sm">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/50 border-b border-slate-800">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="ml-4 flex items-center gap-2 text-slate-500 text-xs">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>serverok-core-prod-01</span>
                </div>
              </div>
              
              {/* Terminal Body */}
              <div className="p-6">
                <div className="space-y-4">
                  {/* Status row 1 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-emerald-400">
                      <Activity className="w-4 h-4" />
                      <span>System Status: ALL SYSTEMS NOMINAL</span>
                    </div>
                    <span className="text-slate-500">99.999%</span>
                  </div>
                  
                  <div className="h-px bg-slate-800/60 my-2" />
                  
                  {/* Metrics Grid */}
                  <div className="grid grid-cols-3 gap-4 py-2">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wider">
                        <Cpu className="w-3.5 h-3.5" /> CPU
                      </div>
                      <div className="text-lg text-white">12% <span className="text-slate-500 text-xs">/ 128 cores</span></div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wider">
                        <Database className="w-3.5 h-3.5" /> MEM
                      </div>
                      <div className="text-lg text-white">43% <span className="text-slate-500 text-xs">/ 512 GB</span></div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wider">
                        <Server className="w-3.5 h-3.5" /> I/O
                      </div>
                      <div className="text-lg text-white">4.2 <span className="text-slate-500 text-xs">MB/s</span></div>
                    </div>
                  </div>
                  
                  <div className="h-px bg-slate-800/60 my-2" />
                  
                  {/* Log stream */}
                  <div className="space-y-1 text-xs">
                    <div className="flex gap-3">
                      <span className="text-slate-500">08:42:12</span>
                      <span className="text-blue-400">[info]</span>
                      <span className="text-slate-300">Automated kernel live patching completed</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-slate-500">08:42:15</span>
                      <span className="text-emerald-400">[success]</span>
                      <span className="text-slate-300">Database replication lag resolved (0ms)</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-slate-500">08:42:18</span>
                      <span className="text-blue-400">[info]</span>
                      <span className="text-slate-300">Proactive load balancing initiated...</span>
                    </div>
                    <div className="flex gap-3 items-center mt-2">
                      <span className="text-slate-500">08:42:19</span>
                      <span className="text-white">root@serverok:~# <span className="animate-pulse">_</span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
