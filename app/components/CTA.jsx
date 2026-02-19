"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="bg-[#F7F5F1] px-6 md:px-20 py-20 text-center">

      <div className="max-w-3xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-medium text-[#4B6B5A] leading-tight"
        >
          Begin Your Healing Process Today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-6 text-[#4B6B5A]/80 text-base md:text-lg leading-relaxed"
        >
          You deserve support, clarity, and a space where you feel heard.
          Let’s take the first step together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link
            href="/#contact"
            className="inline-block mt-10 px-10 py-4 border border-[#4B6B5A] text-[#4B6B5A] uppercase text-sm tracking-widest hover:bg-[#1f3b1f] hover:text-white transition duration-300"
          >
            Book a Consultation →
          </Link>
        </motion.div>

      </div>

    </section>
  );
}
