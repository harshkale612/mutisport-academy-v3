import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/Card.jsx";

function TestimonialCardBase({ name, text, image, alt }) {
  return (
    <Card className="h-full border-glass-border bg-glass-bg/50 backdrop-blur-sm">
      <CardContent className="flex h-full flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="text-primary text-4xl font-display leading-none">"</div>
          <p className="text-lg font-medium text-text leading-relaxed">
            {text}
          </p>
        </div>

        <div className="flex items-center gap-4 border-t border-glass-border pt-4">
          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-glass-border">
            <img
              loading="lazy"
              src={image}
              alt={alt}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="font-bold text-text">{name}</p>
            <p className="text-xs uppercase tracking-wider text-text-muted">Athlete</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default React.memo(TestimonialCardBase);

