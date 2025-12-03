"use client";
import React from "react";
import { motion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";
import TextType from "@/components/ui/TextType";
import StarBorder from "@/components/ui/StarBorder"

const HeroSection = () => {
  // 1. Define the text you want to animate as an array of strings.
  const descriptiveText = [
    "Passionate Full Stack Developer with 4+ years of expertise in building scalable web applications and mobile apps.",
    "I specialize in crafting modern, high-performance solutions using Python and JavaScript frameworks, with a strong focus on AI integrations."
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Lamp Background */}
      <LampContainer className="absolute inset-0 -z-10" />

      {/* Floating Gradient Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-indigo-50 dark:from-gray-900 dark:via-emerald-900/20 dark:to-indigo-900/20" />

      {/* Floating animated shapes */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl backdrop-blur-sm"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl backdrop-blur-sm"
        />
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-40 left-20 w-12 h-12 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-lg backdrop-blur-sm"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 text-center px-4 sm:px-8">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          className="flex justify-center mb-8 mt-16"
        >
          <a
            href="https://github.com/shivam-dev01"
            target="_blank"
            rel="noopener noreferrer"
            className="relative cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-teal-500 to-indigo-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl"
            >
              <img
                src="/profile-image.png"
                alt="Shivam - Full Stack Developer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback if image doesn't exist yet
                  e.currentTarget.style.display = 'none';
                }}
              />
            </motion.div>
          </a>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          className="font-Playfair bg-gradient-to-br from-emerald-400 via-teal-500 to-indigo-600 py-4 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-7xl"
        >
          Shivam
        </motion.h1>

        <h2 className="text-xl md:text-2xl text-gray-700 dark:text-slate-300 mt-2">
          End-to-End Full Stack Developer | Python, JS, Apps, APIs, AI, ML Models
        </h2>

        {/* 2. Replace the <p> tag with the TextType component. */}
        <TextType
          text={descriptiveText}
          // 3. Pass the original styling classes to maintain the look.
          className="mt-4 max-w-xl mx-auto text-gray-600 dark:text-slate-400 text-md md:text-lg leading-relaxed"
          typingSpeed={40}
          pauseDuration={3000}
        />

        <div className="mt-6 flex justify-center gap-4 flex-wrap">

          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 px-6 py-3 text-white font-semibold shadow-md hover:scale-105 transition-transform"
          >
            Let's Chat! ☕
          </a>

          <a
            href="https://github.com/shivam-dev01"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gray-300 dark:border-white/20 px-6 py-3 text-gray-800 dark:text-white font-semibold shadow-md hover:bg-gray-100 dark:hover:bg-white/10 hover:scale-105 transition-transform"
          >
            View Projects ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
