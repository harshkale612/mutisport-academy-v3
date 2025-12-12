import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import SportCard from "../components/SportCard.jsx";
import { sportsData } from "../data/sports.js";
import Container from "../components/ui/Container.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import Badge from "../components/ui/Badge.jsx";

const sports = sportsData.map(({ slug, title, meta, image, alt, description }) => ({
  slug,
  title,
  meta,
  image,
  alt,
  description,
}));

export default function Sports() {
  const navigate = useNavigate();

  const handleSportSelect = (slug) => {
    if (!slug) return;
    navigate(`/sports/${slug}`);
  };

  return (
    <div className="space-y-24 pb-24">
      {/* HERO */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full opacity-50" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/20 blur-[120px] rounded-full opacity-50" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl space-y-6"
          >
            <Badge variant="accent" className="mx-auto">Our Programs</Badge>
            <h1 className="font-display text-5xl font-bold leading-tight text-text md:text-7xl">
              Elite <span className="text-transparent bg-clip-text bg-gradient-primary">Training</span> Programs
            </h1>
            <p className="text-xl text-text-muted">
              Select your sport to explore structured training plans, batches, and coaching focus areas designed for every skill level.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-12 space-y-4"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-text-muted">Quick Navigation</p>
            <div className="flex flex-wrap justify-center gap-3">
              {sports.map((sport) => (
                <button
                  key={sport.slug}
                  type="button"
                  onClick={() => handleSportSelect(sport.slug)}
                  className="group"
                >
                  <Badge
                    variant="subtle"
                    className="cursor-pointer transition-all group-hover:bg-glass-hover group-hover:text-text px-4 py-2 text-sm"
                  >
                    {sport.title}
                  </Badge>
                </button>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* SPORTS GRID */}
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sports.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <SportCard {...s} />
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}

