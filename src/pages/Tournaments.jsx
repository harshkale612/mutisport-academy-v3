import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import TournamentCard from "../components/TournamentCard.jsx";
import { sportsData } from "../data/sports.js";
import Container from "../components/ui/Container.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import { Card, CardContent, CardMedia } from "../components/ui/Card.jsx";

const past = [
  {
    title: "Monsoon Football League Finals",
    date: "September 28, 2024",
    mode: "7-a-side • Knockout",
    summary: "Champions: Elite U16 Reds (4–2 on aggregate)",
    image:
      "https://images.unsplash.com/photo-1505678261036-a3fcc5e884ee?auto=format&fit=crop&w=1200&q=80",
    alt: "Football team celebrating a goal",
  },
  {
    title: "City Hoops Showdown",
    date: "July 14, 2024",
    mode: "5v5 • Full Court",
    summary: "Champions: Elite Ballers (68–61 in the final)",
    image:
      "https://images.unsplash.com/photo-1514790193030-c89d266d5a9d?auto=format&fit=crop&w=1200&q=80",
    alt: "Basketball players in an intense match",
  },
  {
    title: "Rookie Rackets Championship",
    date: "April 02, 2024",
    mode: "Tennis & Badminton Singles",
    summary: "Over 120 matches played across two days",
    image:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
    alt: "Junior tennis player hitting a forehand",
  },
];

const hallOfFame = [
  {
    name: "Aarav Shah",
    title: "U16 Football Golden Boot",
    sport: "Football",
    icon: "⚽",
  },
  {
    name: "Maya Iyer",
    title: "City Hoops MVP",
    sport: "Basketball",
    icon: "🏀",
  },
  {
    name: "Zayd Khan",
    title: "Multi-Sport All-Rounder",
    sport: "Cricket • Athletics • Chess",
    icon: "🏏",
  },
  {
    name: "Riya Deshmukh",
    title: "Junior Chess Champion",
    sport: "Chess",
    icon: "♟️",
  },
];

export default function Tournaments() {
  const tournamentsBySport = useMemo(() => {
    return sportsData.reduce((acc, sport) => {
      if (!sport.tournaments) return acc;
      acc.push({ sport: sport.title, slug: sport.slug, events: sport.tournaments });
      return acc;
    }, []);
  }, []);

  const allEvents = useMemo(() => {
    return tournamentsBySport.flatMap(({ sport, slug, events }) =>
      events.map((event) => ({ ...event, sport, slug }))
    );
  }, [tournamentsBySport]);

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
            <Badge variant="accent" className="mx-auto">Tournaments</Badge>
            <h1 className="font-display text-5xl font-bold leading-tight text-text md:text-7xl">
              Compete for <span className="text-transparent bg-clip-text bg-gradient-primary">Glory</span>
            </h1>
            <p className="text-xl text-text-muted">
              Compete in professionally organized leagues and cups across football,
              basketball, cricket, racquet sports, and more. Sharpen your game under
              real match pressure.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Upcoming Tournaments */}
      <Container>
        <SectionHeading
          eyebrow="Events"
          title="Upcoming Tournaments"
          description="Reserve your spot in our next competitive cycle. Every event includes certified officials, performance stats, and post-tournament feedback."
          className="mb-12"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {allEvents.slice(0, 6).map((event, i) => (
            <motion.div
              key={`${event.title}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <TournamentCard
                title={event.title}
                sport={event.sport}
                image={event.image}
                alt={event.alt}
                description={event.description}
                tags={[
                  { text: event.location, icon: "📍" },
                  { text: event.date, icon: "📅" },
                  event.price ? { text: event.price, icon: "₹" } : null,
                ].filter(Boolean)}
                stats={[
                  event.ageRange ? { text: event.ageRange, icon: "👦" } : null,
                  event.size ? { text: `Teams: ${event.size}`, icon: "👥" } : null,
                ].filter(Boolean)}
              />
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Sport-specific groups */}
      <Container>
        <div className="space-y-20">
          {tournamentsBySport.map(({ sport, events, slug }) => (
            <div key={slug} className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <SectionHeading
                  eyebrow={`${sport} Events`}
                  title="Upcoming & Flagship Events"
                  className="mb-0"
                />
                <Button as={Link} to={`/sports/${slug}`} variant="outline">
                  View {sport} Program
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {events.map((event) => (
                  <TournamentCard
                    key={`${slug}-${event.title}`}
                    title={event.title}
                    sport={sport}
                    image={event.image}
                    alt={event.alt}
                    description={event.description}
                    tags={[
                      { text: event.location, icon: "📍" },
                      { text: event.date, icon: "📅" },
                      event.price ? { text: event.price, icon: "₹" } : null,
                    ].filter(Boolean)}
                    stats={[
                      event.ageRange ? { text: event.ageRange, icon: "👦" } : null,
                      event.size ? { text: `Teams: ${event.size}`, icon: "👥" } : null,
                    ].filter(Boolean)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Past Tournaments */}
      <Container>
        <SectionHeading
          eyebrow="Highlights"
          title="Recent Results"
          description="Relive clutch finishes, comeback wins, and breakout performances from our latest academy tournaments."
          className="mb-12"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {past.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-glass-border bg-glass-bg hover:border-primary/30 transition-colors">
                <CardMedia className="h-52">
                  <img
                    src={event.image}
                    alt={event.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </CardMedia>
                <CardContent className="p-5">
                  <h3 className="mb-2 text-xl font-bold text-text">{event.title}</h3>
                  <div className="mb-3 flex items-center justify-between text-xs text-text-muted">
                    <span>📅 {event.date}</span>
                    <span>⏱️ {event.mode}</span>
                  </div>
                  <p className="text-sm text-text-muted">{event.summary}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Hall of Fame */}
      <Container>
        <SectionHeading
          eyebrow="Hall of Fame"
          title="Champions Gallery"
          description="Celebrating athletes who raised the bar at Elite Sports Academy tournaments."
          className="mb-12 text-center"
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-4">
          {hallOfFame.map((w, i) => (
            <motion.div
              key={w.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full border-glass-border bg-glass-bg text-center hover:border-primary/30 transition-colors">
                <CardContent className="flex flex-col items-center p-6">
                  <div className="mb-4 text-4xl">{w.icon}</div>
                  <h4 className="mb-1 font-display text-lg font-bold text-text">{w.name}</h4>
                  <p className="text-sm text-primary font-bold">{w.title}</p>
                  <p className="mt-2 text-xs text-text-muted">{w.sport}</p>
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
              Ready to Compete Like a Pro?
            </h2>
            <p className="text-xl text-white/90">
              Secure your tournament pass to unlock focused prep sessions, match
              simulation days, and detailed performance reports.
            </p>
            <Button as={Link} to="/contact" size="lg" className="bg-white text-primary hover:bg-white/90 shadow-none">
              Get Tournament Pass
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
