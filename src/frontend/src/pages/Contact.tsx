import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Globe, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  inquiryType: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  inquiryType: "",
  message: "",
};

const inquiryTypes = [
  "Engineering Consulting & Advisory",
  "Project Management (PMC/PMO)",
  "Digital Transformation",
  "ESG & Sustainability",
  "Smart Systems & Industry 4.0",
  "MEP Consulting",
  "International Advisory",
  "General Inquiry",
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Your message has been sent. We'll be in touch shortly!");
  };

  return (
    <div className="pt-20">
      <Toaster />
      {/* Hero */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg
            aria-hidden="true"
            className="w-full h-full"
            viewBox="0 0 1200 400"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <pattern
                id="cg"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 60 0 L 0 0 0 60"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cg)" />
          </svg>
        </div>
        <div className="relative container mx-auto px-6 lg:px-8">
          <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
            Get in Touch
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white max-w-2xl">
            Let's Start a Conversation
          </h1>
          <p className="text-white/70 text-lg mt-4 max-w-xl">
            Whether you have a complex engineering challenge or a digital
            transformation agenda — we are ready to help.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-bold text-navy mb-8">
                Contact Information
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    label: "Address",
                    value: "Ratu Road, Ranchi, Jharkhand – 834001, India",
                  },
                  { icon: Phone, label: "Phone", value: "+91 92883 63351" },
                  { icon: Mail, label: "Email", value: "info@aditattva.com" },
                  { icon: Globe, label: "Website", value: "www.aditattva.com" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-tech-blue" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-0.5">
                        {label}
                      </p>
                      <p className="text-foreground text-sm font-medium">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 bg-secondary rounded-xl border border-border">
                <h3 className="font-semibold text-navy mb-3">Global Reach</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>🇮🇳 India (Core Market)</p>
                  <p>🌍 Middle East (Expanding)</p>
                  <p>🌍 Africa (Expanding)</p>
                  <p>🌏 Southeast Asia (Expanding)</p>
                </div>
              </div>

              <div className="mt-6 p-6 bg-navy rounded-xl text-white">
                <h3 className="font-semibold mb-2">Engagement Models</h3>
                <ul className="space-y-1.5 text-sm text-white/70">
                  {[
                    "Advisory-Led Engagements",
                    "Project-Based Consulting",
                    "Retainer & Framework Agreements",
                    "Managed Services",
                    "Outcome-Based Models",
                  ].map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-tech-blue flex-shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle className="w-16 h-16 text-esg-green mb-6" />
                  <h2 className="font-display text-3xl font-bold text-navy mb-3">
                    Message Sent!
                  </h2>
                  <p className="text-muted-foreground max-w-sm">
                    Thank you for reaching out. Our team will contact you within
                    24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL);
                    }}
                    className="mt-8 text-tech-blue font-semibold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-ocid="contact.modal"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        placeholder="John Smith"
                        value={form.name}
                        onChange={update("name")}
                        data-ocid="contact.input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email">
                        Email Address{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        value={form.email}
                        onChange={update("email")}
                        data-ocid="contact.input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={update("phone")}
                        data-ocid="contact.input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="company">Company / Organization</Label>
                      <Input
                        id="company"
                        placeholder="Your Company"
                        value={form.company}
                        onChange={update("company")}
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Inquiry Type</Label>
                    <Select
                      onValueChange={(v) =>
                        setForm((prev) => ({ ...prev, inquiryType: v }))
                      }
                      data-ocid="contact.select"
                    >
                      <SelectTrigger data-ocid="contact.select">
                        <SelectValue placeholder="Select the nature of your inquiry" />
                      </SelectTrigger>
                      <SelectContent>
                        {inquiryTypes.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="message">
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your project, challenge, or inquiry in detail..."
                      rows={6}
                      value={form.message}
                      onChange={update("message")}
                      data-ocid="contact.textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    data-ocid="contact.submit_button"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-navy text-white font-semibold rounded hover:bg-navy/90 disabled:opacity-60 transition-colors duration-200"
                  >
                    {submitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
