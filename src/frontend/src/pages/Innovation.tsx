import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  Building2,
  Cpu,
  Globe,
  Leaf,
  Lightbulb,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const platforms = [
  {
    name: "AditaSim™",
    icon: BarChart3,
    tagline: "Simulation & Performance Modelling",
    desc: "Multi-physics simulation, scenario analysis, energy efficiency studies, and performance optimization for plants and infrastructure assets.",
    capabilities: [
      "Multi-physics simulation",
      "Scenario analysis",
      "Energy efficiency studies",
      "Performance optimization",
    ],
    color: "tech-blue",
  },
  {
    name: "AditaTwin™",
    icon: Cpu,
    tagline: "Digital Twin & Asset Intelligence",
    desc: "Real-time digital replicas of plants, buildings, and infrastructure for predictive maintenance, scenario planning, and operational optimization.",
    capabilities: [
      "Real-time digital replicas",
      "Predictive maintenance",
      "Scenario planning",
      "Operational optimization",
    ],
    color: "esg-green",
  },
  {
    name: "AditaBuild™",
    icon: Building2,
    tagline: "Digital Construction & EPC Platform",
    desc: "Integrated project controls, progress monitoring, document management, and owner-contractor collaboration hub.",
    capabilities: [
      "Project controls",
      "Progress monitoring",
      "Document management",
      "Owner-contractor collaboration",
    ],
    color: "gold",
  },
];

const challenges = [
  {
    icon: Users,
    title: "Future of Work",
    desc: "AI-driven project scheduling and autonomous construction monitoring to enhance productivity and safety on capital projects.",
    color: "tech-blue",
  },
  {
    icon: Leaf,
    title: "Green Technology",
    desc: "Carbon capture utilization and storage (CCUS) engineering to support industrial decarbonization and energy transition.",
    color: "esg-green",
  },
  {
    icon: Globe,
    title: "Smart Cities",
    desc: "Urban Operating Systems (UOS) — integrating mobility, utilities, environment, and governance into a unified digital platform.",
    color: "tech-blue",
  },
  {
    icon: Lightbulb,
    title: "Digital Asset Intelligence",
    desc: "Advanced simulation and multi-physics modelling for plant, infrastructure, and asset performance optimization.",
    color: "gold",
  },
];

const techPartners = [
  "Microsoft",
  "SAP",
  "Oracle",
  "AWS",
  "Google Cloud",
  "Siemens",
  "Autodesk",
  "Bentley",
  "Schneider Electric",
];

export default function Innovation() {
  return (
    <div className="pt-20">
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
                id="inno-grid"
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
            <rect width="100%" height="100%" fill="url(#inno-grid)" />
          </svg>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-tech-blue/20 to-transparent" />
        <div className="relative container mx-auto px-6 lg:px-8">
          <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
            R&D Wing
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white max-w-3xl">
            Aditattva Innovation Labs
          </h1>
          <p className="text-white/70 text-lg mt-4 max-w-2xl">
            Incubating next-generation solutions at the intersection of
            engineering, AI, data science, and sustainability.
          </p>
        </div>
      </section>

      {/* Grand challenges */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
              Our Focus
            </p>
            <h2 className="font-display text-4xl font-bold text-navy">
              Solving Grand Challenges
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {challenges.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  className="p-7 bg-secondary rounded-xl border border-border card-lift text-center"
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${c.color}/10 mx-auto mb-5`}
                  >
                    <Icon className={`w-6 h-6 text-${c.color}`} />
                  </div>
                  <h3 className="font-display font-bold text-navy mb-3">
                    {c.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {c.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 bg-navy text-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
              Proprietary Technology
            </p>
            <h2 className="font-display text-4xl font-bold text-white">
              Our Platforms
            </h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {platforms.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  data-ocid={`innovation.item.${i + 1}`}
                  className="p-8 rounded-2xl bg-white/8 border border-white/15 hover:bg-white/12 hover:border-tech-blue/40 transition-all duration-300"
                >
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-${p.color}/20 mb-6`}
                  >
                    <Icon className={`w-7 h-7 text-${p.color}`} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    {p.name}
                  </h3>
                  <p className={`text-${p.color} text-sm font-semibold mb-4`}>
                    {p.tagline}
                  </p>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {p.desc}
                  </p>
                  <ul className="space-y-2">
                    {p.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2.5 text-sm text-white/70"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full bg-${p.color} flex-shrink-0`}
                        />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech partners */}
      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
              Strategic Alliances
            </p>
            <h2 className="font-display text-3xl font-bold text-navy">
              Technology Partners
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {techPartners.map((partner) => (
              <div
                key={partner}
                className="px-6 py-3 bg-white border border-border rounded-full text-sm font-semibold text-navy shadow-xs hover:border-tech-blue/40 hover:text-tech-blue transition-colors duration-200"
              >
                {partner}
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link
              to="/contact"
              data-ocid="innovation.primary_button"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy text-white font-semibold rounded hover:bg-navy/90 transition-colors duration-200"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
