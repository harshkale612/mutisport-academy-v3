import React from "react";
import { Card, CardContent } from "./ui/Card.jsx";

function AchievementCardBase({ title, detail, icon }) {
  return (
    <Card className="h-full border-glass-border bg-glass-bg hover:border-primary/30 transition-colors">
      <CardContent className="flex items-center gap-5 p-2">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-3xl shadow-glow-primary">
          {icon}
        </div>
        <div>
          <p className="font-display text-xl font-bold text-text">{title}</p>
          <p className="text-sm text-text-muted">{detail}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default React.memo(AchievementCardBase);

