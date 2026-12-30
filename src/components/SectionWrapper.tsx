"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function SectionWrapper({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id: string;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id={id}
      ref={ref}
      className={`relative py-24 sm:py-32 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className='max-w-7xl mx-auto px-6'>
        {children}
      </motion.div>
    </section>
  );
}

export function SectionLabel({ text }: { text: string }) {
  return (
    <div className='flex items-center gap-3 mb-4'>
      <div className='h-px w-8 bg-gradient-to-r from-blue-500 to-transparent' />
      <span className='text-sm font-mono text-blue-400 uppercase tracking-widest'>
        {text}
      </span>
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-6'>
      {children}
    </h2>
  );
}

export function SectionDescription({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className='text-lg text-gray-400 max-w-2xl mb-16 leading-relaxed'>
      {children}
    </p>
  );
}
