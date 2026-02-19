"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      question: "Do you offer in-person and telehealth sessions?",
      answer:
        "Yes, I provide in-person therapy in Santa Monica and secure telehealth for California residents."
    },
    {
      question: "What types of clients do you work with?",
      answer:
        "I primarily work with adults experiencing anxiety, trauma, burnout, and perfectionism.",
    },
    {
      question: "What therapy approaches do you use?",
      answer:
        "I integrate CBT, EMDR, mindfulness-based practices, and body-oriented techniques.",
    },
  ];

  return (
    <section className="bg-[#F3F1EC] w-full">

      <div className="flex flex-col md:flex-row min-h-[650px]">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 flex justify-center items-center py-16 md:py-0"
        >
          <div className="relative w-[300px] md:w-[500px] h-[400px] md:h-[650px] overflow-hidden rounded-t-full">
            <Image
              src="/faq.jpg"
              alt="Calm neutral decor"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* RIGHT FAQ CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 px-8 md:px-20 py-16 flex flex-col justify-center"
        >
          <h2 className="text-3xl md:text-5xl font-semibold text-[#2F4F3F]">
            FAQs
          </h2>

          <div className="mt-10 space-y-6">

            {faqs.map((faq, index) => (
              <div key={index} className="border-t border-[#2F4F3F]/30 pt-6">

                <button
                  onClick={() => setOpen(open === index ? null : index)}
                  className="flex justify-between items-center w-full text-left text-xl md:text-2xl font-medium text-[#2F4F3F]"
                >
                  {faq.question}

                  <motion.span
                    animate={{ rotate: open === index ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-3xl"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence>
                  {open === index && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="mt-4 text-[#2F4F3F]/80 leading-relaxed overflow-hidden"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>

              </div>
            ))}

          </div>

        </motion.div>

      </div>

    </section>
  );
}
