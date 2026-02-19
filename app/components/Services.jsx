"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Services() {

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="bg-[#EDE7E1] px-6 md:px-20 py-16 md:py-24">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-3xl md:text-5xl font-semibold text-[#1f3b1f] mb-16"
        >
          How I Can Support You
        </motion.h2>

        {/* CARDS GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >

          {/* CARD 1 */}
          <motion.div
            variants={item}
            className="bg-white p-8 rounded-xl shadow-sm flex flex-col justify-between items-center text-center"
          >
            <div>
              <h3 className="text-2xl font-semibold text-[#1f3b1f]">
                Anxiety <br /> Therapy
              </h3>

              <p className="mt-6 text-[#1f3b1f]/80">
                Support for chronic worry, panic, overthinking, and physical tension.
                Using CBT and mindfulness tools, we’ll help your nervous system
                feel safer and more balanced.
              </p>
            </div>

            <div className="mt-8 relative w-75 h-75 rounded-full overflow-hidden">
              <Image
                src="/calmly.jpg"
                alt="Anxiety therapy"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            variants={item}
            className="bg-white p-8 rounded-xl shadow-sm flex flex-col justify-between items-center text-center"
          >
            <div>
              <h3 className="text-2xl font-semibold text-[#1f3b1f]">
                Trauma <br /> Therapy
              </h3>

              <p className="mt-6 text-[#1f3b1f]/80">
                Healing from trauma using EMDR and paced, stabilization-focused care
                that prioritizes safety and regulation.
              </p>
            </div>

            <div className="mt-8 relative w-75 h-75 rounded-full overflow-hidden">
              <Image
                src="/trauma.jpg"
                alt="Trauma therapy"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            variants={item}
            className="bg-white p-8 rounded-xl shadow-sm flex flex-col justify-between items-center text-center"
          >
            <div>
              <h3 className="text-2xl font-semibold text-[#1f3b1f]">
                Burnout & <br /> Perfectionism
              </h3>

              <p className="mt-6 text-[#1f3b1f]/80">
                For professionals and high achievers feeling exhausted by internal
                pressure. We’ll build sustainable ways of working and living.
              </p>
            </div>

            <div className="mt-8 relative w-75 h-75 rounded-full overflow-hidden">
              <Image
                src="/peace.jpg"
                alt="Burnout support"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
