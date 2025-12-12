import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection.jsx";
import SportCard from "../components/SportCard.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import AchievementCard from "../components/AchievementCard.jsx";
import { Card, CardMedia, CardContent, CardTitle, CardDescription, CardFooter } from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import Container from "../components/ui/Container.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { upcomingTournaments } from "../data/tournaments.js";
import { sportsData } from "../data/sports.js";

const sports = sportsData.map(({ slug, title, meta, image, alt, description }) => ({
  slug,
  title,
  meta,
  image,
  alt,
  description,
}));

const achievements = [
  {
    title: "50+ Trophies",
    detail: "Inter-academy and city-level titles",
    icon: "🏆",
  },
  { title: "1k+ Athletes", detail: "Trained across ages 6–18", icon: "👟" },
  {
    title: "Elite Coaches",
    detail: "Former pros and certified experts",
    icon: "🎓",
  },
];

export default function Home() {
  return (
    <div className="space-y-24 pb-24">
      <HeroSection />

      {/* Sports Section - Bento Grid Style */}
      <Container>
        <SectionHeading
          eyebrow="Disciplines"
          title="Multi-Sport Excellence"
          description="Structured training programs designed to build complete athletes across eight major disciplines."
          className="mb-12"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sports.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={i === 0 || i === 3 ? "lg:col-span-2" : ""}
            >
              <SportCard {...s} />
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Achievements Section */}
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-glass-border bg-glass-bg px-6 py-16 md:px-12">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent" />
          <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_1.5fr]">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Our Legacy"
                title="Proven Results"
                description="Real results from years of focused training, competitive tournaments, and committed coaching."
              />
              <Button as={Link} to="/about" variant="outline">
                Read Our Story
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {achievements.map((a, i) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <AchievementCard {...a} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Tournaments Section */}
      <Container>
        <SectionHeading
          eyebrow="Competition"
          title="Upcoming Tournaments"
          description="Compete, learn, and celebrate progress in our professionally managed events."
          className="mb-12"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {upcomingTournaments.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full border-glass-border bg-glass-bg transition-all hover:border-primary/30">
                <CardMedia className="h-48">
                  <img src={t.image} alt={t.alt} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute top-4 right-4">
                    <Badge variant="accent" className="backdrop-blur-md">{t.sport}</Badge>
                  </div>
                </CardMedia>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{t.title}</CardTitle>
                    <span className="text-lg font-bold text-primary">₹{t.price}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-y-2 text-sm text-text-muted">
                    <div className="flex items-center gap-2">
                      <span>🗓️</span> {t.ageRange}
                    </div>
                    <div className="flex items-center gap-2">
                      <span>👥</span> {t.size}
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <span>📍</span> {t.location}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button as={Link} to="/contact" className="w-full">
                    Register Now
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Testimonials Section */}
      <Container>
        <SectionHeading
          eyebrow="Community"
          title="Athlete Stories"
          className="mb-12 text-center"
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-3">
          <TestimonialCard
            name="Aarav"
            text="The coaches pushed me while keeping it fun. I improved my speed and confidence."
            image="https://images.unsplash.com/photo-1488161628813-994252600322?auto=format&fit=crop&w=500&q=80"
            alt="Smiling young athlete"
          />
          <TestimonialCard
            name="Maya"
            text="I loved the structured training and personalized tips. The facilities are top-notch."
            image="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80"
            alt="Happy teenage athlete"
          />
          <TestimonialCard
            name="Zayd"
            text="Great community and amazing tournaments. I learned how to compete smart."
            image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80"
            alt="Teen athlete"
          />
        </div>
      </Container>

      {/* CTA Section */}
      <Container>
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-primary px-6 py-20 text-center shadow-glow-strong md:px-20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10 mx-auto max-w-3xl space-y-8">
            <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
              Ready to Train Like a Champion?
            </h2>
            <p className="text-xl text-white/90">
              Join the academy that builds elite athletes. Limited slots available for the upcoming season.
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
