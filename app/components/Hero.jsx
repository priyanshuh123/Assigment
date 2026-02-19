"use client";
import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="bg-[#EDE7E1] px-6 md:px-20 py-25">
      <div className="max-w-9xl mx-auto flex flex-col md:flex-row items-center gap-12">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <div className="relative w-full max-w-[500px] mx-auto h-[400px] md:h-[600px] overflow-hidden rounded-t-full">
            <img
              src="/therapy.jpg"
              alt="therapy"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 text-center md:text-left"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-[#1f3b1f] leading-tight">
            Anxiety & Trauma Therapy <br />
            in Santa Monica, CA
          </h1>

          <p className="mt-6 text-base md:text-lg text-[#1f3b1f]/80 max-w-xl mx-auto md:mx-0">
            Supporting adults through anxiety, trauma, and life transitions.
            Compassionate care tailored to your unique journey.
          </p>

          <button className="mt-8 px-6 py-3 border border-[#1f3b1f] uppercase text-sm tracking-wide hover:bg-[#1f3b1f] hover:text-white transition duration-300">
            Schedule Consultation
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
