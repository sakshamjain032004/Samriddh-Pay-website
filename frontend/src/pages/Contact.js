import React, { useState } from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { api, formatApiError } from "@/lib/api";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Loader2 } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", org: "", message: "" });
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/contact", form);
      toast.success(data.message || "Message sent");
      setForm({ name: "", email: "", org: "", message: "" });
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || "Could not send message");
    } finally {
      setLoading(false);
    }
  };

  const info = [
    { icon: Mail, label: "Email", value: "[INSERT VERIFIED EMAIL]" },
    { icon: Phone, label: "Phone", value: "[INSERT VERIFIED PHONE]" },
    { icon: MapPin, label: "Location", value: "Uttar Pradesh, India" },
  ];

  return (
    <PageShell>
      <PageHeader eyebrow="Contact" title="Get in Touch with Samriddh Pay" subtitle="For partnerships, pilots or evaluations — we'd be glad to connect." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="font-display text-xl font-bold text-slate-900">Reach out</h3>
            <p className="mt-2 text-sm text-slate-500">We're an early-stage team. Contact details will be updated with verified information.</p>
            <div className="mt-6 space-y-4">
              {info.map((it) => (
                <div key={it.label} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 soft-shadow">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50"><it.icon className="h-5 w-5 text-indigo-600" /></span>
                  <div>
                    <p className="text-xs font-medium text-slate-400">{it.label}</p>
                    <p className="text-sm font-semibold text-slate-800">{it.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={submit} className="rounded-3xl border border-slate-100 bg-white p-7 soft-shadow lg:col-span-3" data-testid="contact-form">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="c-name">Name</Label>
                <Input id="c-name" required value={form.name} onChange={set("name")} className="mt-1.5" data-testid="contact-name" placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="c-email">Email</Label>
                <Input id="c-email" type="email" required value={form.email} onChange={set("email")} className="mt-1.5" data-testid="contact-email" placeholder="you@example.com" />
              </div>
            </div>
            <div className="mt-5">
              <Label htmlFor="c-org">Organisation (optional)</Label>
              <Input id="c-org" value={form.org} onChange={set("org")} className="mt-1.5" data-testid="contact-org" placeholder="Company / FPO / Institution" />
            </div>
            <div className="mt-5">
              <Label htmlFor="c-msg">Message</Label>
              <Textarea id="c-msg" required rows={5} value={form.message} onChange={set("message")} className="mt-1.5" data-testid="contact-message" placeholder="How can we help?" />
            </div>
            <Button type="submit" disabled={loading} className="mt-6 w-full bg-indigo-600 text-white hover:bg-indigo-700" data-testid="contact-submit">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send Message"}
            </Button>
          </form>
        </div>
      </Section>
    </PageShell>
  );
}
