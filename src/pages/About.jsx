import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaChessKing,
  FaUsers,
  FaAward,
  FaChalkboardTeacher,
} from "react-icons/fa";
import Container from "../components/ui/Container.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Card, CardContent, CardMedia } from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";

const features = [
  {
    icon: <FaChessKing />,
    title: "Expert Coaches",
    text: "Guidance from national & international trainers.",
  },
  {
    icon: <FaUsers />,
    title: "Personal Attention",
    text: "Small-batch training with focused mentorship.",
  },
  {
    icon: <FaAward />,
    title: "Proven Success",
    text: "Students ranked in national & state tournaments.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Modern Curriculum",
    text: "Structured lessons, analytics, and strategy training.",
  },
];

const coaches = [
  {
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    name: "GM Aryan Bhatt",
    role: "Grandmaster & Head Coach",
    desc: "Former national champion with 18+ years of elite coaching. Leads Olympiad squads and mentors top 200 FIDE talents.",
    specialties: ["Opening Prep", "Tournament Strategy", "Endgame Mastery"],
  },
  {
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    name: "IM Riya Sethi",
    role: "International Master",
    desc: "Specialises in building disciplined calculation, resilience, and creative attacking play for rising prodigies.",
    specialties: ["Dynamic Attacks", "Game Analysis", "Mindset Coaching"],
  },
  {
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    name: "Coach Rahul Mehra",
    role: "National Certified Trainer",
    desc: "Certified mentor designing structured journeys for scholastic teams and competitive youth achievers.",
    specialties: ["Curriculum Design", "Youth Development", "Strategy Labs"],
  },
  {
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80",
    name: "Coach Sarah Jenkins",
    role: "Performance Psychologist",
    desc: "Helping athletes build mental toughness, focus, and competitive resilience.",
    specialties: ["Mental Conditioning", "Performance Anxiety", "Goal Setting"],
  },
];

export default function About() {
  return (
    <div className="space-y-24 pb-24">
      {/* HERO */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/20 blur-[120px] rounded-full" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl space-y-6"
          >
            <Badge variant="accent" className="mx-auto">About Us</Badge>
            <h1 className="font-display text-5xl font-bold leading-tight text-text md:text-7xl">
              Forging <span className="text-transparent bg-clip-text bg-gradient-primary">Champions</span> of Tomorrow
            </h1>
            <p className="text-xl text-text-muted">
              We are a high-performance, multi-sport academy helping young athletes grow in football,
              basketball, racket sports, swimming, athletics, and chess with structured, holistic training
              programs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-16 relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-glass-border shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&w=1600&q=80"
              alt="Grandmaster teaching chess"
              className="w-full h-[500px] object-cover"
            />
          </motion.div>
        </Container>
      </section>

      {/* MISSION */}
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <SectionHeading
              eyebrow="Our Mission"
              title="Shaping Complete Athletes"
              description="We believe in building skill, game IQ, resilience, and decision-making across multiple sports. Tactical sports like chess train the mind, while field and court sports build physical strength, teamwork, and confidence."
            />
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-2xl border border-glass-border bg-glass-bg p-6">
                <div className="text-3xl font-bold text-primary">8+</div>
                <div className="text-sm text-text-muted">Sports Disciplines</div>
              </div>
              <div className="rounded-2xl border border-glass-border bg-glass-bg p-6">
                <div className="text-3xl font-bold text-accent">100%</div>
                <div className="text-sm text-text-muted">Certified Coaches</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.5rem] border border-glass-border"
          >
            <img
              src="https://images.unsplash.com/photo-1528819622765-d6bcf132f793?auto=format&fit=crop&w=1400&q=80"
              alt="Students learning chess"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </Container>

      {/* FEATURES */}
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Elite Advantage"
          className="mb-12 text-center"
          align="center"
        />
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full border-glass-border bg-glass-bg text-center hover:border-primary/30 transition-colors">
                <CardContent className="flex flex-col items-center p-8">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-3xl text-primary shadow-glow-primary">
                    {f.icon}
                  </div>
                  <h3 className="mb-3 font-display text-lg font-bold text-text">{f.title}</h3>
                  <p className="text-sm text-text-muted">{f.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* COACHES */}
      <Container>
        <SectionHeading
          eyebrow="Team"
          title="Meet Our Coaches"
          description="A world-class coaching team blending championship experience in field, court, and mind sports with compassionate mentorship."
          className="mb-12"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {coaches.map((coach, index) => (
            <motion.div
              key={coach.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-glass-border bg-glass-bg overflow-hidden group">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={coach.img}
                    alt={coach.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-display text-lg font-bold text-text">{coach.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary mb-3">{coach.role}</p>
                  <p className="text-sm text-text-muted mb-4 line-clamp-3">{coach.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {coach.specialties.slice(0, 2).map((item) => (
                      <Badge key={item} variant="subtle" className="text-[10px]">{item}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* CTA */}
      <Container>
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-primary px-6 py-20 text-center shadow-glow-strong md:px-20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10 mx-auto max-w-3xl space-y-8">
            <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
              Ready to Train Like a Champion?
            </h2>
            <p className="text-xl text-white/90">
              Start learning from the best and unlock your full potential.
            </p>
            <Button as={Link} to="/contact" size="lg" className="bg-white text-primary hover:bg-white/90 shadow-none">
              Join the Academy
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

