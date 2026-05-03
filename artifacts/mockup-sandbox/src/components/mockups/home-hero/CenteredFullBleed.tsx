import { ArrowRight, CheckCircle2, Server, Clock, Activity } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function CenteredFullBleed() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e40af] to-[#4f46e5] p-6">
      <div className="max-w-4xl mx-auto text-center space-y-10">
        <div className="space-y-6">
          <Badge variant="outline" className="border-blue-300/30 text-blue-100 bg-blue-900/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm">
            <CheckCircle2 className="w-4 h-4 mr-2 text-blue-300" />
            24/7 Expert Infrastructure Support
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
            Linux Server Management You Can Actually Trust
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed font-light">
            We keep your servers fast, secure, and always online. From complex migrations to fixing critical server issues, our expert engineers have your back.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a href="/contact">
            <Button size="lg" className="h-14 px-8 text-lg bg-white text-blue-900 hover:bg-blue-50 hover:text-blue-950 rounded-full font-semibold">
              Get Expert Help Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>
          <a href="/services">
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 text-white hover:bg-white/10 hover:text-white rounded-full font-semibold backdrop-blur-sm">
              Explore Services
            </Button>
          </a>
        </div>

        <div className="pt-16 pb-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-blue-200">
            <div className="flex items-center gap-2 bg-black/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/5 shadow-inner">
              <Server className="w-5 h-5 text-blue-300" />
              <span className="font-medium">2,000+ servers managed</span>
            </div>
            <div className="flex items-center gap-2 bg-black/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/5 shadow-inner">
              <Clock className="w-5 h-5 text-blue-300" />
              <span className="font-medium">15+ years experience</span>
            </div>
            <div className="flex items-center gap-2 bg-black/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/5 shadow-inner">
              <Activity className="w-5 h-5 text-blue-300" />
              <span className="font-medium">Migrations, fixes &amp; more</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
