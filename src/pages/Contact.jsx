import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Container from "../components/ui/Container.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Card, CardContent } from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";

export default function Contact() {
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
            <Badge variant="accent" className="mx-auto">Contact Us</Badge>
            <h1 className="font-display text-5xl font-bold leading-tight text-text md:text-7xl">
              Get in <span className="text-transparent bg-clip-text bg-gradient-primary">Touch</span>
            </h1>
            <p className="text-xl text-text-muted">
              Have questions about coaching programs, batches, or trial sessions? Reach out to our team and we'll help you find the perfect fit.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Contact Info */}
      <Container>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: <FaMapMarkerAlt />,
              title: "Location",
              text: "123 Elite Sports Avenue, Your City, Country",
            },
            {
              icon: <FaPhoneAlt />,
              title: "Phone",
              text: "+1 (555) 000-0000",
            },
            {
              icon: <FaEnvelope />,
              title: "Email",
              text: "info@yoursportacademy.com",
            },
          ].map((info, i) => (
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
                    {info.icon}
                  </div>
                  <h3 className="mb-2 font-display text-xl font-bold text-text">{info.title}</h3>
                  <p className="text-text-muted">{info.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Contact Form */}
      <Container>
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Message Us"
            title="Send Us a Message"
            className="mb-12 text-center"
            align="center"
          />
          <Card className="border-glass-border bg-glass-bg p-8 md:p-12">
            <form className="grid gap-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-text-muted">Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-glass-border bg-glass-bg px-4 py-3 text-text placeholder-text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-text-muted">Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Your Email"
                    className="w-full rounded-xl border border-glass-border bg-glass-bg px-4 py-3 text-text placeholder-text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-text-muted">Subject</label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Preferred Sport or Batch"
                  className="w-full rounded-xl border border-glass-border bg-glass-bg px-4 py-3 text-text placeholder-text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-muted">Message</label>
                <textarea
                  id="message"
                  rows="6"
                  placeholder="Your Message"
                  className="w-full rounded-xl border border-glass-border bg-glass-bg px-4 py-3 text-text placeholder-text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="pt-4">
                <Button type="submit" size="lg" className="w-full md:w-auto">
                  Send Message
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </Container>

      {/* CTA */}
      <Container>
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-primary px-6 py-20 text-center shadow-glow-strong md:px-20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10 mx-auto max-w-3xl space-y-8">
            <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
              Ready to start your training journey?
            </h2>
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-none">
              Book a Trial Session
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
