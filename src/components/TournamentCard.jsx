import React from "react";
import { Link } from "react-router-dom";
import { Card, CardMedia, CardContent, CardTitle, CardDescription, CardFooter } from "./ui/Card.jsx";
import Badge from "./ui/Badge.jsx";
import Button from "./ui/Button.jsx";

function TournamentCard({
  title,
  sport,
  image,
  alt = title,
  tags = [],
  stats = [],
  description,
  ctaLabel = "Register",
  ctaLink = "/contact",
  className = "",
}) {
  return (
    <Card className={`h-full border-glass-border bg-glass-bg transition-all duration-300 hover:border-primary/30 hover:shadow-glow-primary ${className}`}>
      {image && (
        <CardMedia className="h-56">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute top-4 right-4">
            <Badge variant="accent" className="backdrop-blur-md">{sport}</Badge>
          </div>
        </CardMedia>
      )}

      <CardContent className="flex-1">
        <CardTitle className="mb-2 text-xl">{title}</CardTitle>

        {tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Badge
                key={`${tag.text}-${index}`}
                variant="subtle"
                className="text-xs"
              >
                {tag.icon && <span className="mr-1">{tag.icon}</span>}
                {tag.text}
              </Badge>
            ))}
          </div>
        )}

        {description && <CardDescription className="mb-4 line-clamp-2">{description}</CardDescription>}

        {stats.length > 0 && (
          <div className="grid grid-cols-2 gap-3 text-sm text-text-muted">
            {stats.map((stat, index) => (
              <div key={`${stat.text}-${index}`} className="flex items-center gap-2">
                {stat.icon && <span aria-hidden="true">{stat.icon}</span>}
                <span>{stat.text}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      {ctaLabel && (
        <CardFooter>
          <Button as={Link} to={ctaLink} className="w-full">
            {ctaLabel}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

export default React.memo(TournamentCard);
