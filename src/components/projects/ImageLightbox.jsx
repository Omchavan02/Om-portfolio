import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

function ImageLightbox({ images, currentIndex, onClose, onNext, onPrev }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onNext();
      } else if (e.key === "ArrowLeft") {
        onPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrev]);

  if (!images || images.length === 0) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/95 p-4"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center text-cyan-300 transition-colors hover:text-cyan-100 sm:top-6 sm:right-6"
          aria-label="Close lightbox"
        >
          <X className="h-7 w-7 sm:h-8 sm:w-8" />
        </button>

        {/* Previous Button */}
        {images.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-1.5 top-1/2 z-10 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center text-cyan-300 transition-colors hover:text-cyan-100 sm:left-6"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-7 w-7 sm:h-11 sm:w-11" />
          </button>
        )}

        {/* Next Button */}
        {images.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-1.5 top-1/2 z-10 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center text-cyan-300 transition-colors hover:text-cyan-100 sm:right-6"
            aria-label="Next image"
          >
            <ChevronRight className="h-7 w-7 sm:h-11 sm:w-11" />
          </button>
        )}

        {/* Main Image */}
        <motion.img
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          src={images[currentIndex]}
          alt={`Screenshot ${currentIndex + 1}`}
          className="max-h-[calc(100dvh_-_8.5rem)] max-w-[calc(100%_-_5.5rem)] object-contain sm:max-w-[calc(100%_-_9.5rem)]"
          onClick={(e) => e.stopPropagation()}
        />

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-sm text-cyan-300 sm:bottom-5">
            {currentIndex + 1} / {images.length}
          </div>
        )}
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

export default ImageLightbox;
