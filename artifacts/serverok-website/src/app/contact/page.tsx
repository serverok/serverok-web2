"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, Clock, Server, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  service: z.string({ required_error: "Please select a service." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", service: "", message: "" },
  });

  function onSubmit(_values: z.infer<typeof formSchema>) {
    setTimeout(() => {
      setIsSubmitted(true);
      form.reset();
    }, 1000);
  }

  return (
    <div className="flex flex-col min-h-screen pb-20">
      <section className="bg-slate-950 text-white py-16 md:py-24">
        <div className="container max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Support</h1>
          <p className="text-lg text-slate-400">
            Whether you're facing an emergency outage or planning a complex migration, our team is ready to help.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 -mt-12 relative z-10">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Mail, title: "Email", desc: "Send us your requirements or questions.", link: { href: "mailto:admin@serverok.in", label: "admin@serverok.in" } },
              { icon: Phone, title: "WhatsApp", desc: "Message us directly for fast responses.", link: { href: "https://wa.me/918606188125", label: "+918606188125" } },
              { icon: Clock, title: "Working Hours", desc: "GMT/UTC: 3:00–9:00 AM & 3:30–9:00 PM", text: "EST: 11:30 AM–5 PM & 11 PM–5:30 AM" },
            ].map((item, i) => (
              <Card key={i} className="border-slate-200 shadow-md">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-500 mb-2">{item.desc}</p>
                  {item.link ? (
                    <a href={item.link.href} className="text-primary font-medium hover:underline">{item.link.label}</a>
                  ) : (
                    <span className="text-primary font-medium">{item.text}</span>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-900">Send us a message</h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Fill out the form below detailing your infrastructure needs. One of our senior Linux administrators will review your request and get back to you within 2 hours.
              </p>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mt-8">
                <h4 className="font-semibold text-slate-900 mb-4 flex items-center">
                  <Server className="h-5 w-5 mr-2 text-primary" /> Why choose ServerOK?
                </h4>
                <ul className="space-y-3">
                  {["15+ years Linux administration experience", "Guaranteed response times", "Transparent, hourly pricing", "Direct access to senior engineers"].map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-accent mr-2 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Request Received</h3>
                  <p className="text-slate-600 mb-8">
                    Thank you for contacting ServerOK. One of our engineers will review your details and respond shortly.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">Send another message</Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl><Input placeholder="john@company.com" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="service" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Service Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a service" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="server-management">Server Management</SelectItem>
                            <SelectItem value="migration">Website Migration</SelectItem>
                            <SelectItem value="malware">Malware Cleaning</SelectItem>
                            <SelectItem value="cloud">Cloud Solutions</SelectItem>
                            <SelectItem value="wordpress">WordPress Development</SelectItem>

                            <SelectItem value="other">Other Inquiry</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="message" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Details</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Please describe your infrastructure needs..." className="min-h-[120px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting ? "Sending..." : "Submit Request"}
                    </Button>
                  </form>
                </Form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
