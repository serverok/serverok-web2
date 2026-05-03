"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2 } from "lucide-react";

const plans = [
  { name: "Managed Server", price: 50, desc: "1 server — security, OS & kernel updates, monitoring, 2hrs admin time" },
  { name: "Managed WordPress", price: 10, desc: "WordPress updates, security hardening, free malware cleaning" },
];

const serverTypes = ["Ubuntu", "Debian", "CentOS / AlmaLinux / Rocky Linux", "Other Linux", "Windows Server", "Not sure yet"];
const controlPanels = ["cPanel / WHM", "Plesk", "DirectAdmin", "Webmin", "No panel (CLI only)", "Not sure"];

function OrderFormInner() {
  const searchParams = useSearchParams();
  const [selectedPlan, setSelectedPlan] = useState("Managed Server");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", company: "", serverType: "", controlPanel: "",
    serverCount: "1", serverHost: "", notes: "",
  });

  useEffect(() => {
    const planFromUrl = searchParams.get("plan");
    if (planFromUrl && plans.some((p) => p.name === planFromUrl)) {
      setSelectedPlan(planFromUrl);
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4 py-16">
          <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-8 w-8 text-accent" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Order Received</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            Thanks, <strong>{form.name || "there"}</strong>. We've received your order for the <strong>{selectedPlan}</strong> plan and will reach out to <strong>{form.email}</strong> within a few hours to get you set up.
          </p>
          <p className="text-sm text-slate-500">
            Need something urgently? Email us directly at{" "}
            <a href="mailto:admin@serverok.in" className="text-primary underline">admin@serverok.in</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-4">1. Choose a plan</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {plans.map((plan) => (
            <button
              key={plan.name}
              type="button"
              onClick={() => setSelectedPlan(plan.name)}
              className={`text-left rounded-xl border-2 p-4 transition-all ${
                selectedPlan === plan.name ? "border-primary bg-primary/5" : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-900">{plan.name}</span>
                {plan.price ? (
                  <span className="text-primary font-bold">${plan.price}<span className="text-slate-400 font-normal text-xs">/mo</span></span>
                ) : (
                  <span className="text-primary font-bold text-sm">Custom</span>
                )}
              </div>
              <p className="text-xs text-slate-500">{plan.desc}</p>
              {selectedPlan === plan.name && (
                <div className="mt-2 flex items-center gap-1 text-xs text-primary font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Selected
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-4">2. Your contact details</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full name <span className="text-red-500">*</span></Label>
            <Input id="name" name="name" placeholder="Jane Smith" required value={form.name} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email address <span className="text-red-500">*</span></Label>
            <Input id="email" name="email" type="email" placeholder="jane@example.com" required value={form.email} onChange={handleChange} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="company">Company / website (optional)</Label>
            <Input id="company" name="company" placeholder="Acme Inc. or example.com" value={form.company} onChange={handleChange} />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-4">3. Server details</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="serverType">Operating system</Label>
            <select
              id="serverType" name="serverType" value={form.serverType} onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Select OS...</option>
              {serverTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="controlPanel">Control panel</Label>
            <select
              id="controlPanel" name="controlPanel" value={form.controlPanel} onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Select panel...</option>
              {controlPanels.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="serverCount">Number of servers</Label>
            <Input id="serverCount" name="serverCount" type="number" min="1" value={form.serverCount} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="serverHost">Hosting provider (optional)</Label>
            <Input id="serverHost" name="serverHost" placeholder="e.g. DigitalOcean, AWS, Hetzner" value={form.serverHost} onChange={handleChange} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="notes">Additional notes</Label>
            <Textarea
              id="notes" name="notes" rows={4}
              placeholder="Describe anything specific about your setup, current issues, or what you need help with..."
              value={form.notes} onChange={handleChange} className="resize-none"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm text-slate-500 mb-0.5">Selected plan</div>
            <div className="font-bold text-slate-900 text-lg">{selectedPlan}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500 mb-0.5">Starting at</div>
            <div className="font-bold text-primary text-2xl">
              {plans.find((p) => p.name === selectedPlan)?.price
                ? `$${plans.find((p) => p.name === selectedPlan)?.price}/mo`
                : "Custom quote"}
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-500 mb-5">
          No payment required now. We'll review your setup and confirm everything before you're charged. Cancel anytime.
        </p>
        <Button type="submit" size="lg" className="w-full font-semibold text-base h-12">
          Submit Order
        </Button>
      </div>
    </form>
  );
}

export function OrderForm() {
  return (
    <Suspense fallback={<div className="h-96 flex items-center justify-center text-slate-500">Loading...</div>}>
      <OrderFormInner />
    </Suspense>
  );
}
