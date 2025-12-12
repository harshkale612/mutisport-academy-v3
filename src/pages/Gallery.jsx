import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaCameraRetro, FaFutbol } from "react-icons/fa";
import Lightbox from "../components/Lightbox.jsx";
import Container from "../components/ui/Container.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import { Card, CardMedia } from "../components/ui/Card.jsx";

const images = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=500&q=60",
    alt: "Football training session at sunset",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1519861531473-9200263931a2?auto=format&fit=crop&w=500&q=60",
    alt: "Basketball scrimmage in indoor court",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=500&q=60",
    alt: "Tennis rally practice",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=500&q=60",
    alt: "Badminton doubles action",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=500&q=60",
    alt: "Cricket bowling practice in nets",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1552674605-5d226f5bf74c?auto=format&fit=crop&w=500&q=60",
    alt: "Athletes sprinting on track",
  },
  {
    id: 7,
    img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=500&q=60",
    alt: "Swimmer slicing through blue water",
  },
  {
    id: 8,
    img: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=500&q=60",
    alt: "Young players analysing a chess position during coaching",
  },
];

export default function Gallery() {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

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
            <Badge variant="accent" className="mx-auto">Gallery</Badge>
            <h1 className="font-display text-5xl font-bold leading-tight text-text md:text-7xl">
              Academy <span className="text-transparent bg-clip-text bg-gradient-primary">Moments</span>
            </h1>
            <p className="text-xl text-text-muted">
              Explore highlights from football, basketball, racket sports, swimming,
              athletics, and chess sessions across Elite Sports Academy.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Image Grid */}
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="cursor-pointer"
              onClick={() => setSelectedImageIndex(i)}
            >
              <Card className="h-full border-glass-border bg-glass-bg overflow-hidden group">
                <CardMedia className="h-64">
                  <img
                    src={img.img}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="flex items-center gap-2 text-white">
                      <FaFutbol className="text-accent" />
                      <span className="text-sm font-medium">{img.alt}</span>
                    </div>
                  </div>
                </CardMedia>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Lightbox */}
      <Lightbox
        images={images}
        currentIndex={selectedImageIndex}
        onClose={() => setSelectedImageIndex(null)}
        onNavigate={(newIndex) => setSelectedImageIndex(newIndex)}
      />

      {/* CTA */}
      <Container>
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-primary px-6 py-20 text-center shadow-glow-strong md:px-20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10 mx-auto max-w-3xl space-y-8">
            <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
              Want to be in our next highlight reel?
            </h2>
            <Button as={Link} to="/contact" size="lg" className="bg-white text-primary hover:bg-white/90 shadow-none">
              Join the Academy
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
