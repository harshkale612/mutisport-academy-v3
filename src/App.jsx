import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { pageTransition } from "./utils/motion.js";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import MainLayout from "./components/layout/MainLayout.jsx";
import Container from "./components/ui/Container.jsx";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext.jsx";

const Home = React.lazy(() => import("./pages/Home.jsx"));
const Sports = React.lazy(() => import("./pages/Sports.jsx"));
const SportDetail = React.lazy(() => import("./pages/SportDetail.jsx"));
const Tournaments = React.lazy(() => import("./pages/Tournaments.jsx"));
const Gallery = React.lazy(() => import("./pages/Gallery.jsx"));
const About = React.lazy(() => import("./pages/About.jsx"));
const Contact = React.lazy(() => import("./pages/Contact.jsx"));

export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}

function AppShell() {
  const { theme } = useTheme();

  return (
    <MainLayout>
      <div className={`${theme} flex min-h-screen flex-col`}>
        <Navbar />

        <React.Suspense fallback={<div className="p-8">Loading...</div>}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              <Route path="/sports" element={<PageWrapper><Sports /></PageWrapper>} />
              <Route path="/sports/:slug" element={<PageWrapper><SportDetail /></PageWrapper>} />
              <Route path="/tournaments" element={<PageWrapper><Tournaments /></PageWrapper>} />
              <Route path="/gallery" element={<PageWrapper><Gallery /></PageWrapper>} />
              <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
              <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </React.Suspense>

        <Footer />
      </div>
    </MainLayout>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={pageTransition}
      className="flex-1"
    >
      <Container className="py-10 md:py-16" as="section">
        {children}
      </Container>
    </motion.main>
  );
}

