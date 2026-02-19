"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function OfficeSection() {
  return (
    <section className="bg-[#F3F1EC] px-6 md:px-20 py-16 md:py-24">

      <div className="max-w-6xl mx-auto text-center">

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-semibold text-[#2F4F3F] leading-tight"
        >
          A Calm Space for Healing in Santa Monica
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-6 text-[#2F4F3F]/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
        >
          My Santa Monica office is designed to feel quiet, private, and grounding.
          With natural light, comfortable seating, and an uncluttered atmosphere,
          the space supports deeper reflection and emotional safety.

          <br /><br />

          I offer both in-person sessions in Santa Monica and secure telehealth
          therapy across California.
        </motion.p>

        {/* IMAGES */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
        >

          {/* IMAGE 1 */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 60 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
            }}
            className="relative w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-md"
          >
            <Image
              src="/office1.jpeg"
              alt="Therapy office interior"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* IMAGE 2 */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 60 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
            }}
            className="relative w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-md"
          >
            <Image
              src="/office2.jpeg"
              alt="Calm therapy space"
              fill
              className="object-cover"
            />
          </motion.div>

        </motion.div>

        {/* SMALL LINE */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-10 text-sm text-[#2F4F3F]/70 tracking-wide"
        >
          In-person & Telehealth available
        </motion.p>

      </div>

    </section>
  );
}
