import {
  Cpu,
  Globe,
  Leaf,
  Shield,
  Star,
  Target,
  TrendingUp,
  Users,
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

const values = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "Ethical, transparent, independent advisory at every stage. No conflicts. No compromises.",
  },
  {
    icon: Star,
    title: "Innovation",
    desc: "Technology-driven problem solving and continuous improvement embedded in our culture.",
  },
  {
    icon: TrendingUp,
    title: "Excellence",
    desc: "Delivery aligned to global standards in quality, safety, and technical performance.",
  },
  {
    icon: Users,
    title: "Collaboration",
    desc: "Partnership-led engagement models with clients, communities, and stakeholders.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    desc: "Environmental, social, and economic responsibility across every decision.",
  },
  {
    icon: Target,
    title: "Resilience",
    desc: "Future-ready, adaptable solutions built to withstand technological and climate disruption.",
  },
];

const independence = [
  {
    commitment: "We do not undertake EPC or construction works",
    means:
      "No conflict of interest in recommending solutions, contractors, or designs",
  },
  {
    commitment: "We do not supply equipment or materials",
    means:
      "Technology and vendor recommendations are driven solely by client value",
  },
  {
    commitment: "We do not accept vendor commissions or referral fees",
    means:
      "Every recommendation is transparent, unbiased, and commercially independent",
  },
  {
    commitment: "We represent only the client's interest",
    means:
      "Our success is defined entirely by your outcomes — not our order books",
  },
  {
    commitment: "We provide Lender's Engineer and IE services",
    means:
      "Trusted by banks, DFIs, and multilateral agencies to protect their capital",
  },
];

const lifecycle = [
  {
    phase: "01",
    stage: "Discovery & Assessment",
    activities:
      "Stakeholder interviews, due diligence, site surveys, infrastructure audits, risk identification",
  },
  {
    phase: "02",
    stage: "Strategy & Solution Design",
    activities:
      "Conceptualization, techno-economic analysis, business case, FEED, regulatory roadmap",
  },
  {
    phase: "03",
    stage: "Engineering & Architecture",
    activities:
      "Detailed engineering, BIM/digital engineering, IT architecture, cloud and security design",
  },
  {
    phase: "04",
    stage: "Tendering & Procurement",
    activities:
      "Bid process management, tender documentation, vendor evaluation, contract structuring",
  },
  {
    phase: "05",
    stage: "Construction Supervision",
    activities:
      "Site supervision, QA/QC, HSE monitoring, contract administration, progress reporting",
  },
  {
    phase: "06",
    stage: "Testing & Commissioning",
    activities:
      "FAT, SAT, SIT, UAT, cybersecurity assessment, performance validation, handover",
  },
  {
    phase: "07",
    stage: "Optimization & Capacity Building",
    activities:
      "Operations advisory, digital twin utilization, continuous improvement, training",
  },
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Page hero */}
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
                id="about-grid"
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
            <rect width="100%" height="100%" fill="url(#about-grid)" />
          </svg>
        </div>
        <div className="relative container mx-auto px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3"
          >
            About Aditattva
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-5xl md:text-6xl font-bold text-white max-w-3xl"
          >
            Built on First-Principles Thinking
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/70 text-lg mt-4 max-w-2xl"
          >
            The name Aditattva derives from Sanskrit: Adi (primordial /
            foundational) + Tattva (fundamental principle / truth).
          </motion.p>
        </div>
      </section>

      {/* Identity */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
                Our Identity
              </p>
              <h2 className="font-display text-4xl font-bold text-navy mb-8 heading-underline">
                Who We Are
              </h2>
              <div className="pt-4 space-y-5 text-muted-foreground leading-relaxed">
                <p>
                  Aditattva Technocrats is a{" "}
                  <strong className="text-foreground">
                    strategy-led, independent consulting firm
                  </strong>{" "}
                  that brings together engineers, architects, planners, project
                  managers, IT professionals, data scientists, and domain
                  experts to deliver integrated, lifecycle-spanning solutions.
                </p>
                <p>
                  We act as an independent strategic partner — not a contractor
                  or supplier — providing unbiased technical, commercial, and
                  strategic counsel across the entire asset and enterprise
                  lifecycle: from concept and feasibility through engineering
                  design, project management, digital transformation, and
                  operations optimization.
                </p>
                <p>
                  Headquartered in Ranchi, Jharkhand — India's mineral and
                  industrial heartland — Aditattva operates at the convergence
                  of physical assets and digital intelligence.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Shield,
                  label: "Independent Advisory",
                  desc: "Pure-play consulting — zero conflicts",
                },
                {
                  icon: Users,
                  label: "Multidisciplinary",
                  desc: "Engineering, IT, management together",
                },
                {
                  icon: Cpu,
                  label: "Digital-First",
                  desc: "BIM, twins, AI, IoT at the core",
                },
                {
                  icon: Globe,
                  label: "Globally Scalable",
                  desc: "India-rooted, internationally benchmarked",
                },
              ].map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="p-5 rounded-xl bg-secondary border border-border card-lift"
                >
                  <Icon className="w-7 h-7 text-tech-blue mb-3" />
                  <h4 className="font-semibold text-navy text-sm mb-1">
                    {label}
                  </h4>
                  <p className="text-muted-foreground text-xs">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={fadeUp}
              className="md:col-span-1 p-8 bg-navy text-white rounded-xl"
            >
              <p className="text-tech-blue text-xs font-semibold tracking-wider uppercase mb-3">
                Our Purpose
              </p>
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                Vision
              </h3>
              <p className="text-white/70 leading-relaxed text-sm">
                To be a globally trusted engineering and digital consulting
                partner — enabling sustainable growth, intelligent
                infrastructure, and digitally empowered enterprises across India
                and the world.
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              variants={fadeUp}
              className="md:col-span-2 p-8 bg-white rounded-xl border border-border shadow-card"
            >
              <p className="text-tech-blue text-xs font-semibold tracking-wider uppercase mb-3">
                Our Direction
              </p>
              <h3 className="font-display text-2xl font-bold text-navy mb-5">
                Mission
              </h3>
              <ul className="space-y-3">
                {[
                  "Deliver world-class engineering, project management, and IT advisory with precision and reliability.",
                  "Act as a trusted, independent advisor — always representing the client's best interests.",
                  "Engineer sustainable, resilient, and intelligent infrastructure for future generations.",
                  "Enable enterprise-wide digital transformation through scalable, secure, and future-ready solutions.",
                  "Build enduring partnerships founded on integrity, transparency, and measurable outcomes.",
                ].map((m) => (
                  <li
                    key={m}
                    className="flex gap-3 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-tech-blue mt-2 flex-shrink-0" />
                    {m}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
              What We Stand For
            </p>
            <h2 className="font-display text-4xl font-bold text-navy">
              Core Values
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  className="p-7 rounded-xl bg-secondary border border-border service-card-accent card-lift"
                >
                  <Icon className="w-8 h-8 text-tech-blue mb-4" />
                  <h3 className="font-display font-bold text-navy text-xl mb-2">
                    {v.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {v.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Independence commitment */}
      <section className="py-20 bg-navy text-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
              Our Promise
            </p>
            <h2 className="font-display text-4xl font-bold text-white">
              Independence Commitment
            </h2>
            <p className="text-white/60 mt-4 max-w-2xl">
              Our independence is our most critical asset and the foundation of
              trust with every client we serve.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]" data-ocid="about.table">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-4 pr-8 text-sm font-semibold text-white/60 uppercase tracking-wider">
                    Our Commitment
                  </th>
                  <th className="text-left py-4 text-sm font-semibold text-white/60 uppercase tracking-wider">
                    What This Means for You
                  </th>
                </tr>
              </thead>
              <tbody>
                {independence.map((row) => (
                  <tr
                    key={row.commitment}
                    className="border-b border-white/10 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-5 pr-8 text-sm font-medium text-white">
                      {row.commitment}
                    </td>
                    <td className="py-5 text-sm text-white/60">{row.means}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
              How We Work
            </p>
            <h2 className="font-display text-4xl font-bold text-navy">
              End-to-End Consulting Lifecycle
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />
            <div className="space-y-6">
              {lifecycle.map((phase, i) => (
                <motion.div
                  key={phase.phase}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i * 0.5}
                  variants={fadeUp}
                  className="md:pl-16 relative flex gap-5 md:gap-0"
                >
                  <div className="absolute left-0 top-5 w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center font-bold text-sm flex-shrink-0 z-10 hidden md:flex">
                    {phase.phase}
                  </div>
                  <div className="flex gap-4 md:gap-0 bg-white rounded-xl p-6 border border-border shadow-xs flex-1 card-lift">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-tech-blue text-white font-bold text-sm flex-shrink-0 md:hidden">
                      {phase.phase}
                    </div>
                    <div className="md:block">
                      <h3 className="font-semibold text-navy mb-1">
                        {phase.stage}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {phase.activities}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
                Leadership
              </p>
              <h2 className="font-display text-4xl font-bold text-navy mb-6 heading-underline">
                Founder & Managing Director
              </h2>
              <div className="pt-4 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Aditattva Technocrats is founded and led by an engineering and
                  consulting professional with over 10 years of
                  multidisciplinary experience spanning infrastructure
                  development, power systems, information technology,
                  telecommunications, and advanced audio-visual systems.
                </p>
                <p>
                  The Founder brings a distinctive cross-domain perspective —
                  bridging physical infrastructure and digital technologies,
                  with particular strength in IT–OT convergence, smart systems,
                  and technology-enabled project delivery.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Shield,
                  title: "Ethical Governance",
                  desc: "Accountability and integrity embedded in every engagement.",
                },
                {
                  icon: Users,
                  title: "Long-Term Relationships",
                  desc: "Built on trust, consistent performance, and aligned interests.",
                },
                {
                  icon: TrendingUp,
                  title: "Strategic Risk-Taking",
                  desc: "Bold in vision, rigorous in execution.",
                },
                {
                  icon: Target,
                  title: "Empowerment & Accountability",
                  desc: "Teams given ownership with resources to excel.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-5 rounded-xl bg-secondary border border-border card-lift"
                >
                  <Icon className="w-6 h-6 text-tech-blue mb-3" />
                  <h4 className="font-semibold text-navy text-sm mb-1">
                    {title}
                  </h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
