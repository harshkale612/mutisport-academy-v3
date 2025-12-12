import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./ui/Button.jsx";
import { FaChevronLeft, FaChevronRight, FaTimes, FaPlus, FaMinus } from "react-icons/fa";

export default function Lightbox({ images, currentIndex, onClose, onNavigate }) {
  if (currentIndex == null || !images || images.length === 0) return null;

  const current = images[currentIndex];
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    setZoomLevel(1);
  }, [currentIndex]);

  const handleBackdropClick = () => {
    setZoomLevel(1);
    if (onClose) onClose();
  };

  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  const goPrev = (e) => {
    if (e) e.stopPropagation();
    if (!onNavigate) return;
    setZoomLevel(1);
    const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    onNavigate(prevIndex);
  };

  const goNext = (e) => {
    if (e) e.stopPropagation();
    if (!onNavigate) return;
    setZoomLevel(1);
    const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    onNavigate(nextIndex);
  };

  const zoomIn = (e) => {
    if (e) e.stopPropagation();
    setZoomLevel((z) => Math.min(2.2, Number((z + 0.2).toFixed(1))));
  };

  const zoomOut = (e) => {
    if (e) e.stopPropagation();
    setZoomLevel((z) => Math.max(1, Number((z - 0.2).toFixed(1))));
  };

  const resetZoom = (e) => {
    if (e) e.stopPropagation();
    setZoomLevel(1);
  };

  useEffect(() => {
    if (currentIndex == null) return;

    const handleKeyDown = (e) => {
      if (!images || images.length === 0) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (!onNavigate) return;
        const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
        onNavigate(prevIndex);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (!onNavigate) return;
        const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
        onNavigate(nextIndex);
      } else if (e.key === "Escape") {
        e.preventDefault();
        setZoomLevel(1);
        if (onClose) onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, images, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {currentIndex != null && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-5xl w-[95vw] md:w-auto bg-glass-bg border border-white/10 rounded-3xl p-4 shadow-2xl"
            onClick={stopPropagation}
          >
            <div className="max-h-[75vh] overflow-hidden rounded-2xl bg-black/50 flex items-center justify-center">
              <img
                src={current.img || current.src}
                alt={current.alt}
                className="w-full h-full object-contain select-none"
                style={{
                  transform: `scale(${zoomLevel})`,
                  transition: "transform 0.2s ease",
                  transformOrigin: "center",
                  cursor: zoomLevel > 1 ? "move" : "zoom-in",
                }}
                draggable={false}
              />
            </div>
            {current.alt && (
              <p className="mt-4 text-center text-sm text-text-muted font-medium">
                {current.alt}
              </p>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={handleBackdropClick}
              className="absolute -top-4 -right-4 rounded-full bg-white text-black hover:bg-white/90 shadow-lg"
            >
              <FaTimes />
            </Button>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex gap-2">
                <Button onClick={goPrev} variant="outline" size="sm" className="rounded-full">
                  <FaChevronLeft className="mr-2" /> Prev
                </Button>
                <Button onClick={goNext} variant="primary" size="sm" className="rounded-full">
                  Next <FaChevronRight className="ml-2" />
                </Button>
              </div>

              <div className="flex items-center gap-2 bg-glass-bg rounded-full p-1 border border-glass-border">
                <Button onClick={zoomOut} variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <FaMinus className="text-xs" />
                </Button>
                <span className="px-2 text-xs font-mono text-text-muted w-12 text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <Button onClick={zoomIn} variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <FaPlus className="text-xs" />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
