import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { ChevronRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/innovation", label: "Innovation" },
  { href: "/contact", label: "Contact" },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional pathname-only trigger
  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Header ──────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group"
              data-ocid="nav.link"
            >
              <div className="w-10 h-10 rounded bg-navy flex items-center justify-center flex-shrink-0 group-hover:bg-tech-blue transition-colors duration-200">
                <span className="text-white font-display font-bold text-lg leading-none">
                  A
                </span>
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-display font-bold text-lg leading-tight transition-colors duration-300 ${
                    scrolled ? "text-navy" : "text-white"
                  }`}
                >
                  Aditattva
                </span>
                <span
                  className={`text-xs font-medium tracking-widest uppercase transition-colors duration-300 ${
                    scrolled ? "text-muted-foreground" : "text-white/70"
                  }`}
                >
                  Technocrats
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  data-ocid="nav.link"
                  className={`nav-link text-sm font-medium transition-colors duration-200 ${
                    scrolled
                      ? location.pathname === link.href
                        ? "text-tech-blue active"
                        : "text-foreground hover:text-tech-blue"
                      : location.pathname === link.href
                        ? "text-tech-blue active"
                        : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                data-ocid="nav.primary_button"
                className="ml-2 px-5 py-2.5 bg-tech-blue text-white text-sm font-semibold rounded hover:bg-accent/90 transition-colors duration-200 shadow-sm"
              >
                Get in Touch
              </Link>
            </nav>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className={`lg:hidden p-2 rounded transition-colors ${
                scrolled
                  ? "text-navy hover:bg-secondary"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t border-border overflow-hidden"
            >
              <div className="container mx-auto px-6 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    data-ocid="nav.link"
                    className={`flex items-center justify-between px-3 py-3 rounded text-sm font-medium transition-colors ${
                      location.pathname === link.href
                        ? "bg-secondary text-tech-blue"
                        : "text-foreground hover:bg-secondary"
                    }`}
                  >
                    {link.label}
                    <ChevronRight className="w-4 h-4 opacity-40" />
                  </Link>
                ))}
                <Link
                  to="/contact"
                  data-ocid="nav.primary_button"
                  className="mt-2 px-4 py-3 bg-navy text-white text-sm font-semibold rounded text-center"
                >
                  Get in Touch
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Page content ────────────────────────────── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ── Footer ──────────────────────────────────── */}
      <footer className="bg-navy text-white">
        <div className="container mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded bg-tech-blue flex items-center justify-center">
                  <span className="text-white font-display font-bold text-lg">
                    A
                  </span>
                </div>
                <div>
                  <p className="font-display font-bold text-xl leading-tight">
                    Aditattva
                  </p>
                  <p className="text-white/50 text-xs tracking-widest uppercase">
                    Technocrats Pvt. Ltd.
                  </p>
                </div>
              </div>
              <p className="font-display italic text-tech-blue text-lg mb-3">
                Engineering Intelligence. Delivering Impact.
              </p>
              <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                An independent, multidisciplinary engineering and digital
                consulting firm delivering advisory, project management, and
                technology transformation services.
              </p>
              <div className="mt-6 flex flex-col gap-2 text-sm text-white/60">
                <span>📍 Ratu Road, Ranchi, Jharkhand – 834001, India</span>
                <span>📞 +91 92883 63351</span>
                <span>✉️ info@aditattva.com</span>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm tracking-wider uppercase">
                Navigation
              </h4>
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      data-ocid="nav.link"
                      className="text-white/60 hover:text-tech-blue text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm tracking-wider uppercase">
                Services
              </h4>
              <ul className="flex flex-col gap-2 text-sm text-white/60">
                {[
                  "Engineering Consulting",
                  "Project Management",
                  "Digital Transformation",
                  "ESG Advisory",
                  "Smart Systems",
                  "MEP Consulting",
                ].map((s) => (
                  <li key={s}>
                    <Link
                      to="/services"
                      className="hover:text-tech-blue transition-colors duration-200"
                    >
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">
              © {new Date().getFullYear()} Aditattva Technocrats Private
              Limited. All rights reserved.
            </p>
            <p className="text-white/30 text-xs">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-tech-blue transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
