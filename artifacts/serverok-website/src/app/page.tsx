import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Server, Shield, Cloud, Activity, CheckCircle2, ArrowRight, Clock, Plus, Globe } from "lucide-react";
import cloudMigration from "@/assets/cloud-migration.png";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1e40af] to-[#4f46e5] py-24 md:py-36">
        <div className="container max-w-4xl mx-auto text-center space-y-10">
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
            <Link href="/contact">
              <Button size="lg" className="h-14 px-8 text-lg bg-white text-blue-900 hover:bg-blue-50 hover:text-blue-950 rounded-full font-semibold">
                Get Expert Help Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 text-white hover:bg-white/10 hover:text-white rounded-full font-semibold backdrop-blur-sm">
                Explore Services
              </Button>
            </Link>
          </div>

          <div className="pt-16 pb-4 border-t border-white/10">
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
      </section>

      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Enterprise-Grade Solutions</h2>
            <p className="text-slate-600 text-lg">Comprehensive management and consulting for mission-critical infrastructure.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Server, title: "Server Management", desc: "Expert Linux administration, performance tuning, and proactive monitoring." },
              { icon: Cloud, title: "Cloud Architecture", desc: "AWS, Google Cloud, and DigitalOcean setup, optimization, and management." },
              { icon: Shield, title: "Security & Recovery", desc: "Malware removal, hardening, and emergency disaster recovery services." },
            ].map((service, i) => (
              <Card key={i} className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
                  <Link href="/services" className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80">
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-950 text-white overflow-hidden">
        <div className="container grid md:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 order-2 md:order-1">
            <img src={cloudMigration.src} alt="Cloud Migration" className="w-full h-auto" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Zero-Downtime Migrations</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Moving to a new server shouldn't mean losing traffic or sleep. Our battle-tested migration process ensures your applications move seamlessly, securely, and without interruption.
            </p>
            <ul className="space-y-4 mb-8">
              {["Comprehensive pre-migration testing", "Full data integrity verification", "DNS routing optimization", "Post-migration performance tuning"].map((item, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mr-3" />
                  <span className="text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Schedule a Migration</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-600 text-lg">No hidden fees. Pick what fits and we'll take it from there.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Managed Server */}
            <div className="rounded-2xl border-2 border-primary bg-primary shadow-xl shadow-primary/15 overflow-hidden flex flex-col">
              <div className="px-8 py-8 text-center">
                <div className="h-11 w-11 rounded-xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                  <Server className="h-5 w-5 text-white" />
                </div>
                <p className="text-white/70 text-sm font-medium uppercase tracking-widest mb-3">Managed Server</p>
                <div className="flex items-end justify-center gap-1 mb-2">
                  <span className="text-6xl font-extrabold text-white leading-none">$50</span>
                  <span className="text-white/70 text-lg mb-2">/ month</span>
                </div>
                <p className="text-white/80 text-sm">Per server. Cancel any time.</p>
              </div>
              <div className="bg-white px-8 py-8 flex flex-col flex-1">
                <ul className="space-y-3 mb-6 flex-1">
                  {[
                    "Server security updates",
                    "OS updates",
                    "Kernel updates",
                    "Server monitoring",
                    "2 hours admin time per month",
                  ].map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 mb-6">
                  <Plus className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600">Extra work billed at <strong className="text-slate-900">$30 / hr</strong>.</p>
                </div>
                <Button asChild size="lg" className="w-full font-semibold">
                  <Link href="/order">Order Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>

            {/* Managed WordPress */}
            <div className="rounded-2xl border-2 border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
              <div className="px-8 py-8 text-center bg-slate-900">
                <div className="h-11 w-11 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-5 w-5 text-white" />
                </div>
                <p className="text-white/70 text-sm font-medium uppercase tracking-widest mb-3">Managed WordPress</p>
                <div className="flex items-end justify-center gap-1 mb-2">
                  <span className="text-6xl font-extrabold text-white leading-none">$10</span>
                  <span className="text-white/70 text-lg mb-2">/ month</span>
                </div>
                <p className="text-white/70 text-sm">Per site. Cancel any time.</p>
              </div>
              <div className="px-8 py-8 flex flex-col flex-1">
                <ul className="space-y-3 mb-6 flex-1">
                  {[
                    "WordPress core updates",
                    "Plugin & theme updates",
                    "Security hardening",
                    "Free malware cleaning if infected",
                  ].map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="h-[52px] mb-6" />
                <Button asChild size="lg" variant="outline" className="w-full font-semibold border-primary/30 hover:bg-primary/5 text-primary">
                  <Link href="/order">Order Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary">
        <div className="container text-center text-primary-foreground max-w-3xl mx-auto">
          <Activity className="h-12 w-12 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to stabilize your infrastructure?</h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10">
            Stop worrying about server uptime and let our experts handle the heavy lifting.
          </p>
          <Button size="lg" variant="secondary" className="text-primary font-bold h-14 px-10 text-lg" asChild>
            <Link href="/contact">Talk to an Expert</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
