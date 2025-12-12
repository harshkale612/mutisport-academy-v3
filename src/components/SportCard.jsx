import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardMedia, CardContent, CardTitle, CardDescription, CardFooter } from "./ui/Card.jsx";
import Badge from "./ui/Badge.jsx";

function SportCardBase({ title, description, meta, image, alt, slug }) {
  return (
    <Link to={`/sports/${slug}`} aria-label={`Explore ${title} program`} className="group block h-full focus:outline-none">
      <Card className="h-full border-glass-border bg-glass-bg transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-glow-primary">
        <CardMedia className="h-56">
          <img loading="lazy" src={image} alt={alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4">
            <Badge variant="accent" className="backdrop-blur-md">{meta}</Badge>
          </div>
        </CardMedia>
        <CardContent>
          <CardTitle className="group-hover:text-primary transition-colors">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardContent>
        <CardFooter>
          <span className="text-sm font-medium text-text group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            Explore Program <span>→</span>
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}

const SportCard = React.memo(SportCardBase);
export default SportCard;

