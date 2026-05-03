import Link from "next/link";
import { Mail, MessageCircle, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200 border-t border-slate-800">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <img src="/serverok-logo-light.svg" alt="ServerOK Logo" className="h-8 object-contain brightness-0 invert" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Expert Linux server management and cloud infrastructure support. Keeping your business online, secure, and blazing fast.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link href="/services" className="hover:text-primary transition-colors">Server Management</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Website Migration</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Cloud Solutions</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Malware Cleaning</Link></li>
              <li><Link href="/services#disaster-recovery" className="hover:text-primary transition-colors">Disaster Recovery</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="/order" className="hover:text-primary transition-colors">Order</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary shrink-0" /><a href="mailto:admin@serverok.in" className="hover:text-primary transition-colors">admin@serverok.in</a></li>
              <li className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-primary shrink-0" /><a href="https://wa.me/918606188125" className="hover:text-primary transition-colors">+918606188125</a></li>
              <li className="flex items-center gap-3"><Send className="h-4 w-4 text-primary shrink-0" /><a href="https://t.me/serverokin" className="hover:text-primary transition-colors">@serverokin</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} ServerOK. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
