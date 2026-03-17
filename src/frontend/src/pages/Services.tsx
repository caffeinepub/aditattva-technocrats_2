import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Cpu,
  Globe,
  GraduationCap,
  HardHat,
  Layers,
  Leaf,
  Network,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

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

const services = [
  {
    id: "engineering-consulting",
    icon: Building2,
    title: "Engineering Consulting & Advisory",
    shortDesc:
      "Independent Engineer, Lender's Engineer, Owner's Representative",
    color: "tech-blue",
    overview:
      "We bridge the gap between strategic intent and technical execution — acting as Independent Engineer, Lender's Engineer, and Owner's Representative to provide unbiased guidance.",
    offerings: [
      "Project Conceptualization & Feasibility Studies",
      "Independent Engineer (IE) Services",
      "Lender's Engineer Services",
      "Technology Selection & Evaluation",
      "Risk Assessment & Mitigation Planning",
      "Regulatory, Statutory & Compliance Advisory",
      "Technical Due Diligence",
      "Tendering, Bid Evaluation & Contract Advisory",
    ],
  },
  {
    id: "engineering-design",
    icon: Wrench,
    title: "Engineering Design Services",
    shortDesc: "Full-spectrum engineering design across all disciplines",
    color: "esg-green",
    overview:
      "Comprehensive engineering and design services across the full asset lifecycle — from conceptualization and FEED to detailed engineering, leveraging advanced BIM.",
    offerings: [
      "Conceptual & FEED Engineering",
      "Civil & Structural Engineering",
      "Mechanical & Process Engineering",
      "Electrical, Instrumentation & Control",
      "HVAC, Plumbing & Fire Protection",
      "BIM & Digital Engineering",
      "Value Engineering & Design Optimization",
      "As-Built Documentation",
    ],
  },
  {
    id: "project-management",
    icon: Layers,
    title: "Project Management Consultancy (PMC/PMO)",
    shortDesc: "End-to-end governance, cost control, and quality oversight",
    color: "tech-blue",
    overview:
      "We act as the client's trusted Owner's Engineer and PMC, providing end-to-end governance, cost control, schedule management, and quality oversight.",
    offerings: [
      "Owner's Engineer & Client Representative",
      "Project Planning & Scheduling (Primavera/MSP)",
      "Program Management Office (PMO) Setup",
      "Cost Management & Budget Control",
      "Procurement Advisory & Bid Management",
      "QA/QC, HSE Oversight, Construction Supervision",
      "Project Health Checks & Independent Reviews",
      "Commissioning Support & Handover Management",
    ],
  },
  {
    id: "epcm",
    icon: HardHat,
    title: "EPCM & Construction Management",
    shortDesc: "Client-side EPCM advisory without direct contracting",
    color: "gold",
    overview:
      "Through EPCM advisory, Aditattva provides comprehensive management oversight of complex projects — acting solely as client's representative.",
    offerings: [
      "EPCM Strategy & Project Structuring",
      "Procurement Strategy & Vendor Evaluation",
      "Construction Supervision & Contract Administration",
      "Project Controls: Cost, Schedule, Risk",
      "QA/QC Management & Third-Party Inspection",
      "HSE Program Management",
      "Commissioning Support & Project Close-Out",
    ],
  },
  {
    id: "mep-consulting",
    icon: Network,
    title: "MEP & Specialized Systems Consulting",
    shortDesc: "Mechanical, electrical, plumbing, and building systems",
    color: "esg-green",
    overview:
      "Design and technical supervision of efficient, safe MEP and building technology systems for commercial, healthcare, data center, and industrial environments.",
    offerings: [
      "HVAC & Mechanical Services",
      "Electrical Systems (MV/LV)",
      "Plumbing & Public Health Engineering",
      "BMS / IBMS & Building Automation",
      "Fire Detection & Protection",
      "ELV & ICT Systems",
      "Data Center & Mission-Critical MEP",
      "Solar PV & Energy Management",
    ],
  },
  {
    id: "digital-transformation",
    icon: Cpu,
    title: "Digital Transformation & IT/OT Consulting",
    shortDesc: "Enterprise IT modernization, cloud, AI, cybersecurity",
    color: "tech-blue",
    overview:
      "Advising organizations on modernizing enterprise IT landscapes, bridging IT and OT systems, and unlocking data-driven intelligence.",
    offerings: [
      "Digital Strategy & IT Advisory",
      "Cloud Architecture & Infrastructure",
      "Enterprise Platforms (ERP, CRM, HRMS)",
      "Application Development & Modernization",
      "Data, AI & Advanced Analytics",
      "Cybersecurity & IT Assurance",
      "IT/OT Convergence & Industrial IoT",
      "Managed IT & Support Services",
    ],
  },
  {
    id: "smart-systems",
    icon: Zap,
    title: "Smart Systems & Industry 4.0/5.0/6.0",
    shortDesc: "IoT, digital twins, smart factory, Industry 4.0+",
    color: "gold",
    overview:
      "Guiding organizations to intelligent, connected ecosystems by integrating automation, AI, sustainability, and digital intelligence with physical infrastructure.",
    offerings: [
      "Industrial IoT (IIoT) & Connected Asset Advisory",
      "Smart Factory & Manufacturing Automation",
      "Digital Twin Development",
      "IT–OT Convergence Strategy",
      "Intelligent Building & Smart City Solutions",
      "Edge Computing & Real-Time Analytics",
      "GIS-Enabled Urban Platforms",
      "Industry 5.0 Human-Centric Automation",
    ],
  },
  {
    id: "esg",
    icon: Leaf,
    title: "ESG, Sustainability & Climate Advisory",
    shortDesc: "Net-zero roadmaps, carbon advisory, green building",
    color: "esg-green",
    overview:
      "Helping organizations achieve environmental goals, comply with evolving regulations, and build long-term climate resilience — while monetizing sustainability-linked value.",
    offerings: [
      "ESG Framework Development & Reporting",
      "Environmental Impact Assessment (EIA)",
      "Climate Risk & Resilience Advisory",
      "Carbon Accounting & Net-Zero Roadmaps",
      "Carbon Credit & CDM Advisory",
      "Social Impact & CSR Advisory",
      "Green Building Certification (LEED, IGBC, GRIHA)",
      "Energy Transition Advisory",
    ],
  },
  {
    id: "training",
    icon: GraduationCap,
    title: "Capacity Building & Training",
    shortDesc:
      "Technical training, certifications, institutional strengthening",
    color: "tech-blue",
    overview:
      "Empowering organizations, governments, and development agencies with the skills, knowledge, and systems to sustain and continuously improve their assets.",
    offerings: [
      "Engineering & Technical Skills Training",
      "PMP, PRINCE2, PMI-ACP Certification Preparation",
      "BIM & Digital Engineering Training",
      "Institutional Strengthening for Govt & PSUs",
      "Digital Literacy & Industry 4.0 Workshops",
      "ESG & Sustainability Awareness Programs",
    ],
  },
  {
    id: "international-advisory",
    icon: Globe,
    title: "Cross-Border & International Advisory",
    shortDesc: "Indian EPC support, international market entry",
    color: "gold",
    overview:
      "Leveraging India's engineering talent and global standards expertise to support both Indian companies expanding internationally and international clients entering India.",
    offerings: [
      "Advisory for Indian EPC contractors on international bids",
      "Regulatory framework advisory & market entry strategy",
      "Cross-border risk management",
      "World Bank, ADB, IFC-aligned project management",
      "Technical advisory for Middle East, Africa, SE Asia",
    ],
  },
];

export default function Services() {
  const [active, setActive] = useState(services[0].id);
  const activeService = services.find((s) => s.id === active) ?? services[0];
  const Icon = activeService.icon;

  return (
    <div className="pt-20">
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
                id="sg"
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
            <rect width="100%" height="100%" fill="url(#sg)" />
          </svg>
        </div>
        <div className="relative container mx-auto px-6 lg:px-8">
          <p className="text-tech-blue text-sm font-semibold tracking-wider uppercase mb-3">
            What We Offer
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white max-w-3xl">
            Comprehensive Service Portfolio
          </h1>
          <p className="text-white/70 text-lg mt-4 max-w-2xl">
            Ten integrated practice areas covering the full spectrum of
            engineering, project management, digital transformation, and
            sustainability.
          </p>
        </div>
      </section>

      {/* Service explorer */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Sidebar nav */}
            <div className="lg:col-span-1">
              <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase mb-4">
                Select Service
              </p>
              <nav className="flex flex-col gap-1">
                {services.map((svc) => {
                  const SIcon = svc.icon;
                  return (
                    <button
                      type="button"
                      key={svc.id}
                      onClick={() => setActive(svc.id)}
                      data-ocid="services.tab"
                      className={`group flex items-center gap-3 px-4 py-3 rounded-lg text-left text-sm transition-all duration-200 ${
                        active === svc.id
                          ? "bg-navy text-white"
                          : "text-foreground hover:bg-secondary"
                      }`}
                    >
                      <SIcon
                        className={`w-4 h-4 flex-shrink-0 ${active === svc.id ? "text-tech-blue" : "text-muted-foreground"}`}
                      />
                      <span className="font-medium leading-tight">
                        {svc.title}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Detail panel */}
            <div className="lg:col-span-2">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="bg-secondary rounded-2xl p-8 border border-border min-h-[480px]"
              >
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-${activeService.color}/15 mb-6`}
                >
                  <Icon className={`w-7 h-7 text-${activeService.color}`} />
                </div>
                <h2 className="font-display text-3xl font-bold text-navy mb-3">
                  {activeService.title}
                </h2>
                <p
                  className={`text-${activeService.color} text-sm font-semibold mb-5`}
                >
                  {activeService.shortDesc}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {activeService.overview}
                </p>

                <h4 className="font-semibold text-navy text-sm uppercase tracking-wider mb-4">
                  Key Offerings
                </h4>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {activeService.offerings.map((o) => (
                    <li
                      key={o}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-${activeService.color} mt-1.5 flex-shrink-0`}
                      />
                      {o}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-border">
                  <Link
                    to="/contact"
                    data-ocid="services.primary_button"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white font-semibold rounded hover:bg-navy/90 transition-colors duration-200"
                  >
                    Enquire About This Service{" "}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* All services grid */}
      <section className="py-16 bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-navy mb-10 text-center">
            All Practice Areas
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((svc, i) => {
              const SIcon = svc.icon;
              return (
                <motion.button
                  key={svc.id}
                  onClick={() => {
                    setActive(svc.id);
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  data-ocid={`services.item.${i + 1}`}
                  className="group text-left p-6 bg-white rounded-xl border border-border service-card-accent card-lift shadow-card"
                >
                  <div
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-${svc.color}/10 mb-4`}
                  >
                    <SIcon className={`w-5 h-5 text-${svc.color}`} />
                  </div>
                  <h3 className="font-semibold text-navy text-sm group-hover:text-tech-blue transition-colors duration-200 mb-2 leading-tight">
                    {svc.title}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {svc.shortDesc}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
