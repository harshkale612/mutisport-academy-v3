import React from "react";
import { Card, CardMedia, CardContent, CardTitle, CardDescription } from "./ui/Card.jsx";

function CoachCardBase({ name, role, image, alt }) {
  return (
    <Card className="h-full border-glass-border bg-glass-bg hover:border-primary/30 transition-colors group">
      <CardMedia>
        <img
          loading="lazy"
          src={image}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </CardMedia>
      <CardContent className="text-center">
        <CardTitle>{name}</CardTitle>
        <CardDescription>{role}</CardDescription>
      </CardContent>
    </Card>
  );
}

export default React.memo(CoachCardBase);

