"use client";
import React from "react";
import { motion } from "framer-motion";

const IntroSection = () => {
  return (
    <section className="w-full">
      <div className="flex flex-col md:flex-row min-h-[600px]">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative w-full md:w-1/2 min-h-[300px] md:min-h-[600px] order-1 md:order-2"
        >
          <img
            src="/therapy2.jpg"
            alt="Therapy lifestyle"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 bg-[#f1ede8] flex flex-col justify-center px-8 md:px-20 py-16 order-2 md:order-1"
        >

          <h2 className="text-3xl md:text-5xl font-semibold text-[#1f3b1f] leading-tight">
            Live a fulfilling life.
          </h2>

          <p className="mt-8 text-base md:text-lg text-[#1f3b1f]/80 leading-relaxed max-w-xl">
            Many of my clients appear “functional” on the outside while quietly struggling with constant worry, tension, overthinking, or emotional exhaustion. Therapy offers a structured yet warm space to slow down, understand what’s happening beneath the surface, and build lasting resilience.
          </p>

          <p className="mt-6 text-base md:text-lg text-[#1f3b1f]/80 leading-relaxed max-w-xl">
            It's easy to feel like you're alone in facing these challenges,
            but I want you to know that I'm here to help.
          </p>

          <div className="mt-16 border-t border-[#1f3b1f]/30">
            <a
              href="/#contact"
              className="
                block w-full 
                bg-[#f1ede8] 
                text-[#1f3b1f] 
                text-center 
                uppercase 
                tracking-widest 
                text-sm 
                py-6
                transition 
                duration-300
                hover:bg-[#1f3b1f] 
                hover:text-white
              "
            >
              GET IN TOUCH →
            </a>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default IntroSection;
