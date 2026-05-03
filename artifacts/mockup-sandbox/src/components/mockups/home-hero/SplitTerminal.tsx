import React, { useState, useEffect } from 'react';
import { ArrowRight, Terminal, Server, Shield } from 'lucide-react';

export function SplitTerminal() {
  const [activeLines, setActiveLines] = useState<number>(0);

  const terminalLines = [
    { cmd: "systemctl status nginx", out: "✓ active (running)" },
    { cmd: "df -h /", out: "→ 34% used (42GB free)" },
    { cmd: "uptime", out: "→ up 847 days, 12:44" },
    { cmd: "fail2ban-client status", out: "→ 3 IPs banned (ssh)" },
    { cmd: "ssl-cert-check", out: "→ valid 89 days remaining" },
    { cmd: "tail -f /var/log/syslog", out: "Monitoring secure logs..." }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLines(prev => (prev < terminalLines.length ? prev + 1 : prev));
    }, 800);
    return () => clearInterval(timer);
  }, [terminalLines.length]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 overflow-hidden relative font-sans">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-slate-200/50 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Copy */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              24/7 Expert Infrastructure Support
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6 leading-[1.1]">
              Linux Server Management <span className="text-blue-600">You Can Actually Trust</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
              We keep your servers fast, secure, and always online. From complex migrations to 2am emergency recovery, our expert engineers have your back.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors duration-200 group shadow-sm shadow-blue-600/20"
              >
                Get Expert Help Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="/services" 
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-500" />
                Proactive Security
              </div>
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-blue-500" />
                Zero Downtime
              </div>
            </div>
          </div>

          {/* Right Column - Terminal */}
          <div className="relative w-full max-w-xl mx-auto lg:mx-0 lg:ml-auto">
            {/* Glow effect behind terminal */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl blur opacity-20 transition duration-1000" />
            
            <div className="relative rounded-2xl bg-[#1e1e1e] border border-slate-700 shadow-2xl overflow-hidden flex flex-col h-[420px]">
              {/* macOS style header */}
              <div className="bg-[#2d2d2d] border-b border-slate-700 px-4 py-3 flex items-center gap-2 relative">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 text-slate-400 text-xs font-mono">
                  <Terminal className="w-3.5 h-3.5" />
                  root@serverok:~
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-sm leading-relaxed overflow-hidden flex-1 relative">
                <div className="space-y-4">
                  {terminalLines.map((line, idx) => (
                    <div 
                      key={idx} 
                      className={`transition-all duration-300 ${idx < activeLines ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 hidden'}`}
                    >
                      <div className="flex items-center gap-2 text-slate-300">
                        <span className="text-emerald-400 font-bold">$</span>
                        {line.cmd}
                      </div>
                      {idx < activeLines - 1 || activeLines === terminalLines.length ? (
                        <div className="text-slate-400 pl-4 mt-1">
                          {line.out}
                        </div>
                      ) : (
                        <div className="pl-4 mt-1 flex items-center h-5">
                          <span className="w-2 h-4 bg-slate-400 animate-pulse block"></span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Fade out bottom to make it look like continuous scroll if needed */}
                <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#1e1e1e] to-transparent pointer-events-none" />
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 hidden xl:block">
               <div className="px-4 py-3 bg-white rounded-xl shadow-lg border border-slate-100 flex flex-col gap-1 transform rotate-3">
                 <div className="text-xs text-slate-500 font-medium">System Status</div>
                 <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                   All Systems Operational
                 </div>
               </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
