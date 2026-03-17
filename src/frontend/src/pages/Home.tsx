import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  Cpu,
  Globe,
  Layers,
  Leaf,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const services = [
  {
    icon: Building2,
    title: "Engineering Consulting & Advisory",
    desc: "Independent Engineer, Lender's Engineer, and Owner's Representative — unbiased guidance ensuring projects are viable and bankable.",
    color: "text-tech-blue",
    bg: "bg-tech-blue/10",
  },
  {
    icon: Layers,
    title: "Project Management (PMC/PMO)",
    desc: "End-to-end governance, cost control, schedule management, and quality oversight as your trusted Owner's Engineer.",
    color: "text-esg-green",
    bg: "bg-esg-green/10",
  },
  {
    icon: Cpu,
    title: "Digital Transformation & IT/OT",
    desc: "Modernizing enterprise IT landscapes, bridging IT and OT systems, and unlocking data-driven intelligence.",
    color: "text-gold",
    bg: "bg-gold/10",
  },
  {
    icon: Leaf,
    title: "ESG, Sustainability & Climate",
    desc: "Net-zero roadmaps, carbon accounting, EIA, green building certification, and climate resilience planning.",
    color: "text-esg-green",
    bg: "bg-esg-green/10",
  },
  {
    icon: Zap,
    title: "Smart Systems & Industry 4.0",
    desc: "IoT, digital twins, smart factory, IT–OT convergence, and intelligent building solutions.",
    color: "text-tech-blue",
    bg: "bg-tech-blue/10",
  },
  {
    icon: Globe,
    title: "Strategy & International Advisory",
    desc: "Cross-border advisory supporting Indian EPC contractors and international clients entering the Indian market.",
    color: "text-gold",
    bg: "bg-gold/10",
  },
];

const differentiators = [
  {
    icon: Shield,
    title: "100% Independent & Conflict-Free",
    desc: "We never supply equipment, undertake construction, or accept vendor fees. Your interests, always first.",
  },
  {
    icon: Cpu,
    title: "Digital-First & BIM-Enabled",
    desc: "BIM, digital twins, IoT, AI, and advanced analytics embedded across every service and project.",
  },
  {
    icon: Award,
    title: "Global Standards, Indian Value",
    desc: "Delivery benchmarked against ISO, World Bank, IFC standards at cost-competitive rates.",
  },
  {
    icon: Leaf,
    title: "ESG at Core",
    desc: "Sustainability embedded in our design philosophy — not a compliance checkbox.",
  },
  {
    icon: TrendingUp,
    title: "Outcome-Based Engagement",
    desc: "Clear KPIs, shared accountability, and measurable value at every stage of client relationship.",
  },
  {
    icon: Users,
    title: "Knowledge Partner",
    desc: "We build client capability and institutional self-sufficiency — not consultant dependency.",
  },
];

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "5", label: "Practice Pillars" },
  { value: "10+", label: "Industry Sectors" },
  { value: "3", label: "Proprietary Platforms" },
];

const clients = [
  {
    label: "Central & State Governments",
    sub: "Ministries, Smart City SPVs, Urban Bodies",
  },
  {
    label: "Public Sector Enterprises",
    sub: "Coal India, SAIL, NTPC, DVC, JSEB",
  },
  { label: "Multilateral Agencies", sub: "World Bank, ADB, KfW" },
  {
    label: "Infrastructure Developers",
    sub: "PPP developers, Road & Port concessionaires",
  },
  {
    label: "Industrial & Manufacturing",
    sub: "Steel, Cement, Chemicals, Auto",
  },
  {
    label: "Technology Providers",
    sub: "Telecom, Cloud, Smart City Platforms",
  },
];

export default function Home() {
  return (
    <div>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.15 0.055 250) 0%, oklch(0.22 0.06 248) 50%, oklch(0.18 0.08 230) 100%)",
        }}
      >
        {/* Hero background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-engineering.dim_1600x800.jpg')",
          }}
        />
        {/* Geometric overlay */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-tech-blue/5 blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full bg-esg-green/8 blur-3xl" />
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full opacity-5"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <pattern
                id="grid"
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
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative container mx-auto px-6 lg:px-8 pt-32 pb-20">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={0}
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-esg-green animate-pulse" />
              Independent Engineering & Digital Consulting
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial="hidden"
              animate="visible"
              custom={1}
              variants={fadeUp}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 text-balance"
            >
              Engineering
              <span className="block text-gradient-blue">Intelligence.</span>
              Delivering Impact.
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial="hidden"
              animate="visible"
              custom={2}
              variants={fadeUp}
              className="font-display italic text-tech-blue/90 text-xl md:text-2xl mb-4"
            >
              Āditattvāt Navonmeṣaḥ
            </motion.p>
            <motion.p
              initial="hidden"
              animate="visible"
              custom={3}
              variants={fadeUp}
              className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mb-10"
            >
              A strategy-led, independent consulting firm delivering engineering
              advisory, project management, digital transformation, and ESG
              services across infrastructure, industrial, and enterprise
              technology sectors.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={4}
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/services"
                data-ocid="home.primary_button"
                className="inline-flex items-center gap-2 px-8 py-4 bg-tech-blue text-white font-semibold rounded hover:bg-tech-blue/90 transition-all duration-200 shadow-glow hover:shadow-glow text-base"
              >
                Explore Services <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                data-ocid="home.secondary_button"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded border border-white/30 hover:bg-white/20 transition-all duration-200 text-base"
              >
                Request a Consultation
              </Link>
            </motion.div>

            {/* Pillars */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={5}
              variants={fadeUp}
              className="mt-16 flex flex-wrap gap-3"
            >
              {[
                "Advisory-led",
                "Independent",
                "Expertise-driven",
                "ESG-aligned",
                "Digitally Enabled",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-white/60 border border-white/20 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-white/40 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ── Stats bar ──────────────────────────────────────────── */}
      <section className="bg-navy border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {stats.map((stat) => (
              <div key={stat.label} className="py-8 px-6 text-center">
                <p className="font-display text-4xl font-bold text-tech-blue">
                  {stat.value}
                </p>
                <p className="text-white/60 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About snapshot ─────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              }}
            >
              <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
                Who We Are
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-6 heading-underline">
                First-Principles
                <br />
                Thinking Applied
              </h2>
              <div className="pt-6">
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  <strong className="text-foreground">Adi</strong> — The
                  primordial or foundational.
                  <strong className="text-foreground"> Tattva</strong> — The
                  fundamental principle or truth. Together, Aditattva embodies
                  the application of first-principles thinking — stripping away
                  assumptions to solve complex engineering and technology
                  challenges from the ground up.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  We act as an independent strategic partner — not a contractor
                  or supplier — providing unbiased technical, commercial, and
                  strategic counsel across the entire asset and enterprise
                  lifecycle.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/about"
                    data-ocid="home.secondary_button"
                    className="inline-flex items-center gap-2 text-tech-blue font-semibold hover:gap-3 transition-all duration-200"
                  >
                    Learn About Us <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                {
                  label: "Independent Advisory",
                  desc: "Pure-play consulting — zero conflicts of interest",
                  icon: Shield,
                },
                {
                  label: "Multidisciplinary",
                  desc: "Engineering, IT, and management under one roof",
                  icon: Layers,
                },
                {
                  label: "Digital-First",
                  desc: "BIM, twins, AI, IoT across every service line",
                  icon: Cpu,
                },
                {
                  label: "ESG-Committed",
                  desc: "Sustainability from concept through operations",
                  icon: Leaf,
                },
              ].map(({ label, desc, icon: Icon }) => (
                <div
                  key={label}
                  className="p-5 rounded-lg bg-secondary border border-border card-lift"
                >
                  <Icon className="w-8 h-8 text-tech-blue mb-3" />
                  <h4 className="font-semibold text-navy text-sm mb-1">
                    {label}
                  </h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Services grid ──────────────────────────────────────── */}
      <section className="py-24 bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3"
            >
              What We Do
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display text-4xl md:text-5xl font-bold text-navy mb-4"
            >
              Integrated Service Portfolio
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-2xl mx-auto text-lg"
            >
              Ten integrated practice areas covering the full spectrum of
              engineering, project management, digital transformation, and
              sustainability advisory.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  key={svc.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  className="group relative bg-white rounded-xl p-7 service-card-accent card-lift shadow-card border border-border"
                  data-ocid={`services.item.${i + 1}`}
                >
                  {/* Icon */}
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${svc.bg} mb-5`}
                  >
                    <Icon className={`w-6 h-6 ${svc.color}`} />
                  </div>
                  {/* Title */}
                  <h3 className="font-display font-bold text-navy text-lg mb-3 group-hover:text-tech-blue transition-colors duration-200">
                    {svc.title}
                  </h3>
                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {svc.desc}
                  </p>
                  {/* Link */}
                  <Link
                    to="/services"
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${svc.color} group-hover:gap-2.5 transition-all duration-200`}
                  >
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              data-ocid="home.primary_button"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy text-white font-semibold rounded hover:bg-navy/90 transition-colors duration-200"
            >
              View All Services <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Who we serve ───────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2">
              <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
                Our Clients
              </p>
              <h2 className="font-display text-4xl font-bold text-navy mb-6 heading-underline">
                Who We Serve
              </h2>
              <div className="pt-6">
                <p className="text-muted-foreground leading-relaxed mb-8">
                  We partner with a diverse range of public and private sector
                  clients across India and internationally — from government
                  bodies to technology enterprises.
                </p>
                <Link
                  to="/industries"
                  data-ocid="home.secondary_button"
                  className="inline-flex items-center gap-2 text-tech-blue font-semibold hover:gap-3 transition-all duration-200"
                >
                  View Industries <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
              {clients.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  className="flex gap-4 p-5 rounded-lg border border-border bg-secondary/30 hover:bg-secondary hover:border-tech-blue/30 transition-colors duration-200"
                >
                  <div className="w-2 h-2 rounded-full bg-tech-blue mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-navy text-sm">{c.label}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {c.sub}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Aditattva ──────────────────────────────────────── */}
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.97 0.006 252) 0%, oklch(0.93 0.012 252) 100%)",
        }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
              The Aditattva Advantage
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-4">
              Why Choose Us
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  className="bg-white rounded-xl p-7 shadow-card border border-border hover:border-tech-blue/30 hover:shadow-card-hover transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-navy" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">{d.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {d.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Innovation teaser ──────────────────────────────────── */}
      <section className="py-24 bg-navy text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-tech-blue/30 to-transparent" />
        </div>
        <div className="relative container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
                Innovation Labs
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
                Proprietary Platforms
                <span className="block text-tech-blue">Powering Our Work</span>
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                Our dedicated R&D wing incubates next-generation solutions at
                the intersection of engineering, AI, data science, and
                sustainability.
              </p>
              <Link
                to="/innovation"
                data-ocid="home.primary_button"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-tech-blue text-white font-semibold rounded hover:bg-tech-blue/90 transition-colors duration-200"
              >
                Explore Innovation <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  name: "AditaSim™",
                  desc: "Multi-physics simulation & performance modelling for plants and infrastructure.",
                  icon: BarChart3,
                },
                {
                  name: "AditaTwin™",
                  desc: "Real-time digital replicas for predictive maintenance and operational optimization.",
                  icon: Cpu,
                },
                {
                  name: "AditaBuild™",
                  desc: "Integrated project controls, progress monitoring, and owner-contractor collaboration.",
                  icon: Building2,
                },
              ].map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.name}
                    className="flex gap-4 p-5 rounded-xl bg-white/8 border border-white/15 hover:bg-white/12 hover:border-tech-blue/40 transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-tech-blue/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-tech-blue" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-white">
                        {p.name}
                      </p>
                      <p className="text-white/60 text-sm mt-0.5">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-4">
              Ready to Partner?
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-6">
              Start a Conversation
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
              Whether you have a complex engineering challenge, a digital
              transformation agenda, or an ESG goal — we are ready to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                data-ocid="home.primary_button"
                className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white font-semibold rounded hover:bg-navy/90 transition-colors duration-200 text-base"
              >
                Contact Us <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/services"
                data-ocid="home.secondary_button"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-navy text-navy font-semibold rounded hover:bg-navy hover:text-white transition-colors duration-200 text-base"
              >
                View Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
