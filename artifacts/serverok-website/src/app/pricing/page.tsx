import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Pricing — ServerOK",
  description: "Simple, transparent hourly pricing. $30/hour for expert Linux server management, migrations, fixes, and more.",
};

const included = [
  "Server setup & configuration",
  "Website & server migrations",
  "Security hardening & malware removal",
  "Database repair & optimisation",
  "DDoS mitigation & firewall setup",
  "Unbootable server recovery",
  "Cloud infrastructure (AWS, GCP, DigitalOcean)",
  "WordPress development & fixes",
  "Performance troubleshooting",
  "Any other Linux server task",
];

export default function Pricing() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="bg-slate-950 py-16 md:py-24 border-b border-slate-800">
        <div className="container max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <Clock className="w-4 h-4" />
            Simple, transparent pricing
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            One rate. No surprises.
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Tell us what you need, we get it done. You only pay for the time we spend working on your server.
          </p>
        </div>
      </section>

      {/* Price card */}
      <section className="py-20 bg-white">
        <div className="container max-w-2xl mx-auto">
          <div className="rounded-2xl border-2 border-primary shadow-xl shadow-primary/10 overflow-hidden">
            <div className="bg-primary px-10 py-10 text-center">
              <p className="text-white/70 text-sm font-medium uppercase tracking-widest mb-3">Hourly Rate</p>
              <div className="flex items-end justify-center gap-2 mb-2">
                <span className="text-7xl font-extrabold text-white leading-none">$30</span>
                <span className="text-white/70 text-xl mb-3">/ hour</span>
              </div>
              <p className="text-white/80 text-sm">Billed only for time worked. No retainers, no monthly fees.</p>
            </div>

            <div className="bg-white px-10 py-10">
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-5">What's covered</p>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mb-10">
                {included.map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" asChild className="w-full h-13 text-base font-semibold">
                <Link href="/contact">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-slate-950 text-white mt-auto">
        <div className="container text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Not sure how long your task will take?</h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Describe what you need and we'll give you a time estimate before any work begins.
          </p>
          <Button asChild size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white h-12 px-10">
            <Link href="/contact">Ask for an Estimate</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
