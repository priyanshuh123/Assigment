"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SupportSection() {
  return (
    <section className="w-full">
      <div className="flex flex-col md:flex-row min-h-[650px]">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative w-full md:w-1/2 h-[400px] md:h-auto"
        >
          <Image
            src="/Soft.jpg"
            alt="Calm portrait"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 bg-[#F3F1EC] px-8 md:px-20 py-16 flex flex-col justify-center"
        >
          <h2 className="text-3xl md:text-5xl font-semibold text-[#2F4F3F] leading-tight">
            You don’t have to do this <br />
            all <span className="italic">alone.</span>
          </h2>

          <p className="mt-6 text-[#2F4F3F]/80 text-base md:text-lg">
            If you are facing any of these, there’s hope:
          </p>

          <ul className="mt-8 space-y-4 text-[#2F4F3F]/90 text-base md:text-lg">
            <li>• Persistent feelings of sadness or hopelessness</li>
            <li>• Trouble focusing or making decisions</li>
            <li>• Difficulty maintaining relationships</li>
            <li>• Feeling constantly exhausted or unmotivated</li>
            <li>• A pervasive sense of being overwhelmed</li>
          </ul>

          <p className="mt-10 text-[#2F4F3F]/80 text-base md:text-lg leading-relaxed">
            With empathy and guidance, we’ll work together to navigate
            the challenges life throws your way.
          </p>

          <Link
            href="/#contact"
            className="inline-block mt-10 px-8 py-3 border border-[#2F4F3F] text-[#2F4F3F] uppercase text-sm tracking-widest hover:bg-[#1f3b1f] hover:text-white transition duration-300"
          >
            Work With Me →
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
