import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../contexts/ThemeContext.jsx";
import Container from "./ui/Container.jsx";
import Button from "./ui/Button.jsx";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/sports", label: "Sports" },
  { to: "/tournaments", label: "Tournaments" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" }
];

export default function Navbar() {
  const location = useLocation();
  const { theme, cycleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [hoveredNav, setHoveredNav] = React.useState(null);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
      <Container>
        <div className="relative">
          <AuroraHalo />
          <div
            className={`relative overflow-hidden rounded-[2.5rem] border border-glass-border bg-glass-bg px-4 py-3 shadow-[0_20px_60px_rgba(4,3,15,0.55)] backdrop-blur-2xl transition-all duration-500 ${scrolled ? "scale-[0.98] bg-opacity-90" : "scale-100"}`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 opacity-60" />
            <div className="absolute inset-[-40%] bg-gradient-aurora opacity-70 blur-3xl" />
            <div className="relative flex items-center justify-between gap-3">
              {/* Logo */}
              <Link to="/" className="group flex items-center gap-3">
                <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-primary text-2xl shadow-[0_0_35px_rgba(0,245,255,0.35)] transition-transform duration-500 group-hover:rotate-6">
                  <span className="relative z-10">⚡</span>
                  <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-display text-xl font-semibold tracking-tight text-text">Elite Academy</span>
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-primary">Sportverse</span>
                </div>
              </Link>

              {/* Desktop Nav */}
              <nav className="hidden items-center gap-1 lg:flex">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onMouseEnter={() => setHoveredNav(item.to)}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={({ isActive }) =>
                      `relative overflow-hidden rounded-2xl px-5 py-2 text-sm font-semibold uppercase tracking-[0.15em] transition-colors duration-300 ${isActive ? "text-text" : "text-text-soft hover:text-text"}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="relative z-10">{item.label}</span>
                        {(isActive || hoveredNav === item.to) && (
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 -z-10 bg-glass-hover"
                            transition={{ type: "spring", stiffness: 200, damping: 22 }}
                          />
                        )}
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-x-4 -bottom-1 h-[1px] bg-gradient-to-r from-primary/0 via-primary/70 to-secondary/0"
                          animate={{ opacity: isActive ? 1 : 0.4 }}
                        />
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button
                  onClick={cycleTheme}
                  className="hidden h-11 w-11 items-center justify-center rounded-2xl border border-glass-border bg-glass-hover text-lg text-text-muted transition hover:border-primary/30 hover:bg-glass-hover hover:text-text md:flex"
                  aria-label="Toggle theme"
                >
                  {theme === "theme-light" ? "☀️" : "🌙"}
                </button>
                <Button
                  as={Link}
                  to="/contact"
                  size="sm"
                  className="hidden rounded-2xl bg-gradient-to-r from-primary to-secondary px-5 py-2 text-sm uppercase tracking-[0.2em] shadow-[0_10px_35px_rgba(0,0,0,0.45)] md:inline-flex"
                >
                  Join Trials
                </Button>

                {/* Mobile Toggle */}
                <button
                  className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-2xl border border-glass-border bg-glass-hover lg:hidden"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label="Toggle menu"
                >
                  <motion.span
                    animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                    className="h-0.5 w-6 bg-text"
                  />
                  <motion.span
                    animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                    className="h-0.5 w-6 bg-text"
                  />
                  <motion.span
                    animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                    className="h-0.5 w-6 bg-text"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 right-4 top-24 z-40 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-abyss p-4 shadow-[0_20px_50px_rgba(2,0,12,0.8)] backdrop-blur-2xl lg:hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(0,245,255,0.12),_transparent_60%)] opacity-60" />
            <div className="relative flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-2xl border border-white/5 p-4 text-base font-semibold uppercase tracking-[0.2em] transition-all ${isActive
                      ? "bg-white/10 text-white"
                      : "text-text-muted hover:border-white/20 hover:text-white"
                    }`
                  }
                >
                  {item.label}
                  <span className="text-xs opacity-60">↗</span>
                </NavLink>
              ))}
              <div className="mt-4 flex gap-3 border-t border-white/10 pt-4">
                <button
                  onClick={cycleTheme}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
                >
                  {theme === "theme-light" ? "☀️" : "🌙"}
                </button>
                <Button as={Link} to="/contact" className="flex-1 rounded-2xl">
                  Join Trials
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function AuroraHalo() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-10 top-[-120px] h-48 rounded-full bg-gradient-to-r from-primary/30 via-transparent to-secondary/30 blur-3xl" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-3 h-24"
        initial={{ opacity: 0.2 }}
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-full w-full bg-[radial-gradient(circle,_rgba(255,255,255,0.18),_transparent_60%)] blur-3xl" />
      </motion.div>
    </div>
  );
}

