import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import Button from "./ui/Button.jsx";
import Badge from "./ui/Badge.jsx";
import HeroBg from "../utils/Img.png";

const heroStats = [
  { value: "1k+", label: "Athletes" },
  { value: "8", label: "Disciplines" },
  { value: "120+", label: "Events" },
];

export default function HeroSection() {
  const [text] = useTypewriter({
    words: ["Train Like a Pro", "Build Confidence", "Defy Limits"],
    loop: true,
    delaySpeed: 2000,
  });

  return (
    <section className="relative isolate min-h-[85vh] overflow-hidden rounded-[2.5rem] border border-white/5 bg-bg">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HeroBg}
          alt="Background"
          className="h-full w-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/50 to-transparent" />
      </div>

      {/* Glow Effects */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary blur-[150px] opacity-40" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent blur-[150px] opacity-30" />

      <div className="relative z-10 flex h-full flex-col justify-center px-6 py-20 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl space-y-8"
        >
          <Badge variant="accent" className="backdrop-blur-md">
            Elite Sports Academy · Pune
          </Badge>

          <div className="space-y-4">
            <h1 className="font-display text-5xl font-bold leading-[1.1] text-text md:text-7xl lg:text-8xl">
              Unleash Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-primary">
                {text}
              </span>
              <Cursor cursorStyle="_" cursorColor="#3b82f6" />
            </h1>
            <p className="max-w-xl text-lg text-text-muted md:text-xl leading-relaxed">
              Cinematic training environments, elite coaches, and tournament-ready confidence.
              Join the academy that builds champions.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button as={Link} to="/contact" size="lg" icon="↗" iconPosition="right" className="h-14 px-8 text-lg">
              Start Your Journey
            </Button>
            <Button as={Link} to="/sports" variant="outline" size="lg" className="h-14 px-8 text-lg">
              Explore Programs
            </Button>
          </div>

          <div className="flex items-center gap-8 border-t border-glass-border pt-8">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-text">{stat.value}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

