"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-[#F3F1EC] px-6 md:px-20 py-16 md:py-24">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 text-center md:text-left"
        >

          <h2 className="text-3xl md:text-5xl font-semibold text-[#2F4F3F] leading-tight">
            Meet Dr. Maya Reynolds, PsyD
          </h2>

          <p className="mt-6 text-[#2F4F3F]/80 text-base md:text-lg leading-relaxed">
            I’m a licensed clinical psychologist based in Santa Monica, CA. 
            My approach is warm, collaborative, and grounded in evidence-based 
            practices including CBT, EMDR, mindfulness, and body-oriented techniques.

            <br /><br />

            My goal is not only symptom relief, but helping you develop deeper 
            insight, resilience, and a stronger relationship with yourself over time.
          </p>

          <Link
            href="/#about"
            className="inline-block mt-10 px-8 py-3 border border-[#2F4F3F] text-[#2F4F3F] uppercase text-sm tracking-widest hover:bg-[#1f3b1f] hover:text-white transition duration-300"
          >
            Learn More →
          </Link>

        </motion.div>

        {/* RIGHT ARCH IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <div className="relative w-[280px] md:w-[420px] h-[380px] md:h-[550px] overflow-hidden rounded-t-full shadow-lg">
            <Image
              src="/dr.maya1.png"
              alt="Dr. Maya Reynolds"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

      </div>

    </section>
  );
}
