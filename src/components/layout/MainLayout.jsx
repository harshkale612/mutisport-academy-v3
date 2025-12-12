import React from "react";
import Container from "../ui/Container.jsx";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <BackgroundCanvas />
      {children}
    </div>
  );
}

function BackgroundCanvas() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 opacity-90">
        <div className="cinema-bg" />
        <div className="cinema-vignette" />
      </div>
      <div className="absolute inset-0">
        <Container className="h-full relative">
          <div className="absolute -top-24 -left-24 w-[45vw] h-[45vw] rounded-full bg-gradient-to-br from-[rgba(var(--gradient-1),0.35)] to-transparent blur-3xl" />
          <div className="absolute -bottom-16 -right-12 w-[38vw] h-[38vw] rounded-full bg-gradient-to-br from-[rgba(var(--gradient-2),0.35)] to-transparent blur-3xl" />
        </Container>
      </div>
    </div>
  );
}
