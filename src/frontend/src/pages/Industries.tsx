import { Link } from "@tanstack/react-router";
import {
  Building2,
  Cpu,
  Droplets,
  Factory,
  HeartPulse,
  Landmark,
  Pickaxe,
  Server,
  Tractor,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const sectors = [
  {
    icon: Building2,
    title: "Infrastructure, Smart Cities & Urban Development",
    services: [
      "Master planning",
      "Urban transport",
      "Smart city platforms",
      "Water & waste",
      "Roads & bridges",
    ],
    color: "tech-blue",
  },
  {
    icon: Zap,
    title: "Power & Renewable Energy",
    services: [
      "Thermal, hydro, solar, wind advisory",
      "Grid management",
      "Energy audits",
      "Storage systems",
    ],
    color: "gold",
  },
  {
    icon: Factory,
    title: "Oil & Gas, Refineries & Petrochemicals",
    services: [
      "Process engineering advisory",
      "FEED",
      "HAZOP",
      "HSE",
      "EIA",
      "Project management",
    ],
    color: "esg-green",
  },
  {
    icon: Pickaxe,
    title: "Mining, Metals & Cement",
    services: [
      "Mine planning advisory",
      "Mineral processing",
      "DGMS compliance",
      "Digital mine consulting",
    ],
    color: "tech-blue",
  },
  {
    icon: Droplets,
    title: "Water, Environment & Waste Management",
    services: [
      "WTP/STP design advisory",
      "Environmental compliance",
      "EIA",
      "Reclamation planning",
    ],
    color: "esg-green",
  },
  {
    icon: Cpu,
    title: "Manufacturing & Process Industries",
    services: [
      "Factory automation advisory",
      "Industry 4.0",
      "OEE improvement",
      "Supply chain optimization",
    ],
    color: "tech-blue",
  },
  {
    icon: Server,
    title: "Real Estate, Data Centers & Digital Infrastructure",
    services: [
      "MEP design",
      "Data center tier advisory",
      "Campus smart systems",
      "BIM coordination",
    ],
    color: "gold",
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Education Infrastructure",
    services: [
      "Hospital engineering",
      "Campus planning",
      "Specialized MEP design",
      "Regulatory compliance",
    ],
    color: "esg-green",
  },
  {
    icon: Tractor,
    title: "Agriculture & Rural Development",
    services: [
      "Rural infrastructure advisory",
      "Irrigation systems",
      "Storage & cold chain consulting",
    ],
    color: "tech-blue",
  },
  {
    icon: Landmark,
    title: "Government & Public Sector",
    services: [
      "Policy advisory",
      "PSU consulting",
      "Institutional strengthening",
      "PMU services",
    ],
    color: "gold",
  },
];

export default function Industries() {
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
                id="ig"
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
            <rect width="100%" height="100%" fill="url(#ig)" />
          </svg>
        </div>
        <div className="relative container mx-auto px-6 lg:px-8">
          <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
            Where We Work
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white max-w-3xl">
            Industry Sectors & Domain Expertise
          </h1>
          <p className="text-white/70 text-lg mt-4 max-w-2xl">
            Multidisciplinary capabilities enabling specialized solutions across
            a wide spectrum of industry sectors.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector, i) => {
              const Icon = sector.icon;
              return (
                <motion.div
                  key={sector.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  data-ocid={`industries.item.${i + 1}`}
                  className="group p-7 rounded-xl bg-white border border-border service-card-accent card-lift shadow-card hover:border-tech-blue/30"
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${sector.color}/10 mb-5`}
                  >
                    <Icon className={`w-6 h-6 text-${sector.color}`} />
                  </div>
                  <h3 className="font-display font-bold text-navy text-lg mb-4 group-hover:text-tech-blue transition-colors duration-200">
                    {sector.title}
                  </h3>
                  <ul className="flex flex-col gap-1.5">
                    {sector.services.map((s) => (
                      <li
                        key={s}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span
                          className={`w-1 h-1 rounded-full bg-${sector.color} flex-shrink-0`}
                        />
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-16 p-8 bg-secondary rounded-2xl border border-border">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-display text-3xl font-bold text-navy mb-4">
                  Global Delivery Model
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Aditattva operates a scalable global delivery model ensuring
                  agility, cost efficiency, and consistent quality across
                  geographies and sectors.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  {
                    mode: "Onsite",
                    desc: "Dedicated team at client location",
                    best: "Owner's Engineer, PMC",
                  },
                  {
                    mode: "Offshore",
                    desc: "Delivered from Ranchi center",
                    best: "Design, IT, Analytics",
                  },
                  {
                    mode: "Hybrid",
                    desc: "Blended onsite + offshore",
                    best: "Large programs, Digital",
                  },
                ].map((m) => (
                  <div
                    key={m.mode}
                    className="p-4 bg-white rounded-xl border border-border text-center"
                  >
                    <p className="font-bold text-navy text-sm">{m.mode}</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      {m.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              data-ocid="industries.primary_button"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy text-white font-semibold rounded hover:bg-navy/90 transition-colors duration-200"
            >
              Discuss Your Sector
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
