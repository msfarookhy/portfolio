"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
  "Backend Systems Engineer",
  "AI-Augmented Developer",
  "API Architect",
  "System Designer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentRole.slice(0, text.length + 1));
          if (text === currentRole) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setText(currentRole.slice(0, text.length - 1));
          if (text === "") {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80,
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden'>
      {/* Background Effects */}
      <div className='absolute inset-0'>
        {/* Radial gradient orbs */}
        <div className='absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse-slow' />
        <div className='absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse-slow' />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px]' />
      </div>

      {/* Floating particles */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className='absolute w-1 h-1 bg-blue-400/30 rounded-full'
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className='relative z-10 max-w-5xl mx-auto px-6 text-center'>
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 mb-8'>
          <span className='w-2 h-2 bg-emerald-400 rounded-full animate-pulse' />
          <span className='text-emerald-400 text-sm font-medium'>
            Open to opportunities
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6'>
          <span className='text-white'>I build </span>
          <span className='gradient-text'>systems</span>
          <br />
          <span className='text-white'>that </span>
          <span className='gradient-text'>scale.</span>
        </motion.h1>

        {/* Typing subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className='h-8 mb-8'>
          <span className='text-lg sm:text-xl text-gray-400 font-mono'>
            &gt; {text}
            <span className='text-blue-400 animate-pulse'>|</span>
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className='text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed'>
          Software Engineer specializing in{" "}
          <span className='text-white font-medium'>
            high-performance backend systems
          </span>{" "}
          and{" "}
          <span className='text-blue-400 font-medium'>
            AI-augmented development
          </span>
          . I architect APIs that serve thousands, optimize databases that
          handle millions, and ship features that matter.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className='flex flex-col sm:flex-row gap-4 justify-center'>
          <a
            href='#flagship'
            className='group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2'>
            View My Systems
            <svg
              className='w-4 h-4 group-hover:translate-x-1 transition-transform'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M17 8l4 4m0 0l-4 4m4-4H3'
              />
            </svg>
          </a>
          <a
            href='#contact'
            className='px-8 py-4 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/5 hover:border-white/20 transition-all duration-300'>
            Get in Touch
          </a>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className='mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto'>
          {[
            { value: "3+", label: "Years Experience" },
            { value: "30%", label: "Faster APIs" },
            { value: "3K+", label: "Users Secured" },
            { value: "0", label: "Security Breaches" },
          ].map((stat) => (
            <div key={stat.label} className='text-center'>
              <div className='text-2xl sm:text-3xl font-bold gradient-text'>
                {stat.value}
              </div>
              <div className='text-xs sm:text-sm text-gray-500 mt-1'>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className='absolute bottom-8 left-1/2 -translate-x-1/2'>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className='w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2'>
          <div className='w-1 h-2 bg-white/40 rounded-full' />
        </motion.div>
      </motion.div>
    </section>
  );
}
