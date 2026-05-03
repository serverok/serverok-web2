import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Server, Shield, Cloud, HardDrive, Code, ArrowRight, Zap, Database, ServerCrash, CheckCircle2, PhoneCall, Wrench } from "lucide-react";
import securityShield from "@/assets/security-shield.png";

export const metadata = {
  title: "Services — ServerOK",
  description: "Expert Linux server management, cloud solutions, malware cleaning, migrations, WordPress development, disaster recovery, and PHP coding.",
};

const allServices = [
  {
    icon: Server,
    title: "Server Management",
    description: "Expert Linux administration, troubleshooting, and security hardening. We keep your servers fast, safe, and always online with proactive monitoring.",
    features: ["24/7 Monitoring", "Performance Tuning", "OS Updates & Patching", "Emergency Response"],
  },
  {
    icon: HardDrive,
    title: "Website Migration",
    description: "Smooth, zero-downtime transfer to new servers. We handle backups, testing, and full setup to ensure no lost data or traffic.",
    features: ["Zero-Downtime Guarantee", "Data Integrity Checks", "DNS Management", "Post-migration Testing"],
  },
  {
    icon: Shield,
    title: "WordPress Malware Cleaning",
    description: "Virus removal, hacked site recovery, and security hardening. Get your WordPress site back clean, protected, and removed from blacklists.",
    features: ["Backdoor Removal", "Core File Restoration", "Blacklist Removal", "Security Hardening"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Architecture, administration and setup for major cloud providers including Google Cloud Platform, Amazon AWS, and DigitalOcean.",
    features: ["Infrastructure Design", "Auto-scaling Setup", "Cost Optimization", "Managed Kubernetes"],
  },
  {
    icon: Zap,
    title: "DDoS Attack Mitigation",
    description: "Emergency response to denial-of-service attacks. We analyse malicious traffic patterns, implement firewall rules, configure rate limiting, and set up upstream protection to restore normal service.",
    features: ["Real-time traffic analysis", "Firewall & iptables rules", "Rate limiting configuration", "CDN / upstream protection setup"],
  },
  {
    icon: Database,
    title: "Database Repair",
    description: "Emergency repair of crashed or corrupted MySQL, MariaDB, and PostgreSQL databases. We recover tables, fix replication failures, and get your application back online with minimal data loss.",
    features: ["MySQL / MariaDB table repair", "PostgreSQL corruption recovery", "Replication lag & failure fixes", "InnoDB recovery mode"],
  },
  {
    icon: ServerCrash,
    title: "Unbootable Server Recovery",
    description: "When your server won't boot we diagnose and fix the root cause — whether it's a broken GRUB configuration, failed kernel update, corrupted filesystem, or misconfigured fstab.",
    features: ["GRUB / bootloader repair", "Kernel panic diagnosis & fix", "Filesystem check & repair (fsck)", "fstab & mount point recovery"],
  },
  {
    icon: Code,
    title: "WordPress Development",
    description: "Custom website design and development using the WordPress CMS. Optimized for speed, security, and scalability from the ground up.",
    features: ["Custom Theme Development", "Plugin Creation", "Performance Optimization", "Headless WordPress"],
  },
];

export default function Services() {
  return (
    <div className="flex flex-col min-h-screen pb-20">
      {/* Hero */}
      <section className="bg-slate-950 py-16 md:py-24 border-b border-slate-800">
        <div className="container max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <Wrench className="w-4 h-4" />
            Senior Linux Engineers
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Expert Infrastructure Services
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-8">
            From emergency server recovery to complex cloud architecture, our team of senior Linux administrators and developers provide the technical excellence your business demands.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-500 text-white h-12 px-8">
              <Link href="/contact">
                <PhoneCall className="mr-2 h-4 w-4" />
                Get in Touch
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white h-12 px-8">
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Unified services grid */}
      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {allServices.map((service, index) => (
              <Card key={index} className="border-slate-200 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      <service.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-slate-600 mb-6 leading-relaxed flex-1 text-sm">{service.description}</p>
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-slate-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary mr-2.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full sm:w-auto self-start" asChild>
                    <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>Request Service</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Contact Us", body: "Describe your issue via the contact form or email. We respond quickly to assess the situation." },
              { step: "02", title: "Diagnosis", body: "A senior engineer reviews your server, identifies the root cause, and proposes a plan." },
              { step: "03", title: "We Fix It", body: "We execute the fix, verify everything is working correctly, and harden the server against recurrence." },
            ].map(({ step, title, body }) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {step}
                </div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">{title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security callout */}
      <section className="py-16 md:py-24 bg-slate-950 text-white">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Security is Not an Add-on</h2>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              Every service we provide includes foundational security hardening. We don't just fix the immediate problem; we secure the environment to prevent future incidents.
            </p>
            <Button asChild>
              <Link href="/contact">Talk to a Security Expert <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="relative rounded-xl overflow-hidden border border-slate-800">
            <img src={securityShield.src} alt="Cybersecurity" className="w-full h-auto mix-blend-screen" />
          </div>
        </div>
      </section>
    </div>
  );
}
