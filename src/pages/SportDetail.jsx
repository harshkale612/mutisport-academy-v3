import React from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Lightbox from "../components/Lightbox.jsx";
import CoachCard from "../components/CoachCard.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import AchievementCard from "../components/AchievementCard.jsx";
import TournamentCard from "../components/TournamentCard.jsx";
import Container from "../components/ui/Container.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Card, CardContent, CardMedia } from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import { sportsBySlug } from "../data/sports.js";
import { fadeUp, stagger } from "../utils/motion.js";

export default function SportDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const sport = sportsBySlug[slug];
  const [lightboxIndex, setLightboxIndex] = React.useState(null);

  const handleGoBack = React.useCallback(() => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
      return;
    }
    navigate("/sports");
  }, [navigate]);

  if (!sport) {
    return <Navigate to="/sports" replace />;
  }

  const {
    title,
    heroImage,
    heroTitle,
    heroSubtitle,
    heroBadge,
    stats,
    focusAreas,
    gallery,
    coaches,
    testimonials,
    tournaments,
    achievements,
    programModules,
    meta,
  } = sport;

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* HERO SECTION */}
      <div className="relative min-h-[80vh] flex items-center pt-20 pb-20">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/50 to-bg z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/60 to-transparent z-10" />
          <img
            src={heroImage}
            alt={title}
            className="h-full w-full object-cover opacity-60"
          />
        </div>

        <Container className="relative z-20">
          <div className="mb-8">
            <button
              type="button"
              onClick={handleGoBack}
              className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-text transition-colors group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              Back to Sports
            </button>
          </div>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Badge variant="outline">{meta}</Badge>
              <Badge variant="accent">{heroBadge}</Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight text-text">
              {title}
            </h1>

            <p className="text-xl md:text-2xl text-text/90 font-medium mb-4 max-w-2xl">
              {heroTitle}
            </p>

            <p className="text-lg text-text-muted mb-8 max-w-3xl leading-relaxed">
              {heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Button to="/contact" variant="primary" size="lg">
                Book a Trial
              </Button>
              <Button to="/tournaments" variant="outline" size="lg">
                View Tournaments
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label} className="bg-glass-bg border-glass-border backdrop-blur-sm">
                  <CardContent className="p-4">
                    <p className="text-xs uppercase tracking-wider text-text-muted mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold font-display text-text">{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <div className="space-y-24 pb-20">
        {/* PROGRAM MODULES */}
        {programModules?.length > 0 && (
          <Container>
            <SectionHeading
              eyebrow="Signature Blocks"
              title="Program Modules"
              description={`Tailored content unique to the ${title} program covering tech, tactics, and mindset layers.`}
              className="mb-12"
            />
            <div className="grid md:grid-cols-3 gap-6">
              {programModules.map((module) => (
                <Card key={module.title} className="h-full border-glass-border bg-glass-bg hover:border-primary/30 transition-colors group">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <span className="text-3xl group-hover:scale-110 transition-transform duration-300" aria-hidden="true">{module.icon}</span>
                      <Badge variant="secondary" size="sm">{module.stat}</Badge>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-text mb-2">{module.title}</h3>
                      <p className="text-sm text-text-muted leading-relaxed">{module.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        )}

        {/* FOCUS AREAS */}
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Training Blueprint"
              title="Focus Areas"
              className="mb-0"
            />
            <Button to="/contact" variant="outline" icon="download">
              Download Schedule
            </Button>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {focusAreas.map((area, idx) => (
              <Card key={area} className="border-glass-border bg-glass-bg hover:bg-glass-hover transition-colors">
                <CardContent className="flex items-center gap-4 p-6">
                  <span className="text-2xl text-primary" aria-hidden="true">
                    {idx % 2 === 0 ? "✦" : "⭑"}
                  </span>
                  <p className="text-lg font-medium text-text/90">{area}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>

        {/* GALLERY */}
        <Container>
          <div className="flex items-end justify-between mb-12">
            <SectionHeading
              eyebrow="Inside the sessions"
              title="Gallery"
              className="mb-0"
            />
            <Button
              variant="ghost"
              onClick={() => setLightboxIndex(0)}
              disabled={!gallery?.length}
            >
              View Slideshow
            </Button>
          </div>
          <motion.div
            variants={stagger(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {gallery.map((image, idx) => (
              <motion.div key={image.src} variants={fadeUp}>
                <Card
                  className="overflow-hidden cursor-pointer group border-0 bg-transparent"
                  onClick={() => setLightboxIndex(idx)}
                >
                  <CardMedia aspectRatio="4/3">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-medium tracking-wider uppercase text-sm border border-white/30 px-4 py-2 rounded-full backdrop-blur-md">View</span>
                    </div>
                  </CardMedia>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>

        {/* COACHES */}
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Mentors"
              title="Coaches"
              className="mb-0"
            />
            <Button to="/about" variant="ghost">
              Meet Coaching Team
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coaches.map((coach) => (
              <CoachCard key={coach.name} {...coach} />
            ))}
          </div>
        </Container>

        {/* TESTIMONIALS */}
        <Container>
          <SectionHeading
            eyebrow="Proof of progress"
            title="Athlete & Parent Voices"
            className="mb-12"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </Container>

        {/* TOURNAMENTS */}
        <Container>
          <SectionHeading
            eyebrow="Compete Smart"
            title="Signature Tournaments"
            className="mb-12"
          />
          <div className="grid md:grid-cols-2 gap-6">
            {tournaments.map((event) => (
              <TournamentCard
                key={event.title}
                title={event.title}
                sport={`${title} • ${event.level}`}
                image={event.image}
                alt={event.alt}
                description={event.description}
                variant="medium"
                tags={[
                  { text: event.location, icon: "📍" },
                  { text: event.date, icon: "📅", className: "px-3 py-1 rounded-full bg-white/5 border border-white/10 inline-flex items-center gap-2" },
                  event.price
                    ? { text: event.price, icon: "₹", className: "px-3 py-1 rounded-full bg-white/5 border border-emerald-400/40 inline-flex items-center gap-2" }
                    : null,
                ].filter(Boolean)}
                stats={[
                  event.ageRange ? { text: event.ageRange, icon: "👦" } : null,
                  event.size ? { text: `Teams: ${event.size}`, icon: "👥" } : null,
                ].filter(Boolean)}
              />
            ))}
          </div>
        </Container>

        {/* ACHIEVEMENTS */}
        <Container>
          <SectionHeading
            eyebrow="Milestones"
            title="Program Achievements"
            align="center"
            className="mb-12"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <AchievementCard key={achievement.title} {...achievement} />
            ))}
          </div>
        </Container>

        {/* CTA */}
        <Container>
          <div className="text-center max-w-3xl mx-auto space-y-8 py-12">
            <h3 className="text-3xl md:text-4xl font-display font-bold">Ready to train with purpose?</h3>
            <p className="text-text-muted text-lg">
              Schedule a visit, sit in on a session, or talk with our coaching leads to build a plan that fits your goals.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="primary" size="lg">
                Book a Facility Tour
              </Button>
              <Button to="/sports" variant="ghost" size="lg">
                Explore other sports
              </Button>
            </div>
          </div>
        </Container>

        <Lightbox images={gallery} currentIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} onNavigate={setLightboxIndex} />
      </div>
    </div>
  );
}
