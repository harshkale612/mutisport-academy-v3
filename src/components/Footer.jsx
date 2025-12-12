import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GiChessKing } from "react-icons/gi";
import Container from "./ui/Container.jsx";
import Button from "./ui/Button.jsx";
import { Card, CardContent } from "./ui/Card.jsx";

const linkGroups = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", to: "/" },
      { label: "Sports", to: "/sports" },
      { label: "Tournaments", to: "/tournaments" },
      { label: "Gallery", to: "/gallery" },
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Athlete Assessments", to: "/sports" },
      { label: "Seasonal Camps", to: "/tournaments" },
      { label: "Tournaments", to: "/tournaments" },
      { label: "Facilities", to: "/gallery" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/5 bg-bg pt-20">
      {/* Background Glows */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-accent blur-[120px]" />
      </div>

      <Container className="relative z-10 space-y-20 pb-10">
        {/* CTA Section */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-4xl font-bold leading-tight text-text md:text-6xl">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-primary">Level Up?</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-text-muted">
              Join the elite community of athletes. Professional coaching, world-class facilities, and a path to greatness.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:justify-end">
            <Button as={Link} to="/contact" size="lg" icon={<GiChessKing />}>
              Book a Trial
            </Button>
            <Button as={Link} to="/tournaments" variant="outline" size="lg">
              View Events
            </Button>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-glass-border to-transparent" />

        {/* Main Footer Content */}
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-2xl text-white shadow-glow-primary">
                ⚡
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold tracking-tight text-text">ELITE</span>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">Sports Academy</span>
              </div>
            </Link>
            <p className="max-w-sm text-text-muted">
              High-performance coaching across eight disciplines with data-driven training cycles, mental conditioning, and top-tier mentors.
            </p>
            <div className="flex gap-4">
              {/* Socials placeholders */}
              {['Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                <a key={social} href="#" className="text-text-muted transition-colors hover:text-text">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8">
            {linkGroups.map((group) => (
              <div key={group.title} className="space-y-4">
                <h4 className="font-display text-lg font-semibold text-text">{group.title}</h4>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-text-muted transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold text-text">Stay Updated</h4>
            <p className="text-sm text-text-muted">
              Subscribe to our newsletter for the latest tournament updates and training tips.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-glass-border bg-glass-bg px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <Button type="submit" variant="secondary" className="w-full">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-glass-border pt-8 text-sm text-text-muted md:flex-row">
          <p>© {new Date().getFullYear()} Elite Sports Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-text">Privacy Policy</a>
            <a href="#" className="hover:text-text">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

