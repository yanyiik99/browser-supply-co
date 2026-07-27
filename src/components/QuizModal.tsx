"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function QuizModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setIsOpen(true);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
          >
            <div className="relative w-full max-w-3xl bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl overflow-hidden">
              {/* Background elements */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center gap-8 md:gap-12">
                {/* Left - Text content */}
                <div className="flex-1 text-center md:text-left">
                  {/* Badge */}
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
                    <span className="inline-block px-3 py-1.5 text-xs font-bold tracking-widest uppercase text-gray-400 bg-gray-800/50 border border-gray-700/50 rounded-lg backdrop-blur-sm mb-6">60-Second Quiz</span>
                  </motion.div>

                  {/* Heading */}
                  <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.4 }} className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                    Get 30% off the perfect template for your business
                  </motion.h2>

                  {/* Subheading */}
                  <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }} className="text-base text-gray-300 mb-8 leading-relaxed">
                    Answer a few short questions and get matched with a website template perfect for your business, with 30% off.
                  </motion.p>

                  {/* Button */}
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4 }}>
                    <Link
                      href="https://browsersupply.typeform.com/template-quiz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold bg-white text-black rounded-full hover:bg-white/90 transition-colors duration-200"
                    >
                      Take the quiz
                      <ArrowRight className="size-5" />
                    </Link>
                  </motion.div>
                </div>

                {/* Right - Close button + decorative elements */}
                <div className="absolute top-4 right-4 md:top-6 md:right-6">
                  <button onClick={handleClose} className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200" aria-label="Close modal">
                    <svg className="w-6 h-6 text-white/60 hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
