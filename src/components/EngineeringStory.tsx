"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
  SectionDescription,
} from "./SectionWrapper";

const timeline = [
  {
    year: "2022",
    title: "The Foundation",
    role: "M.Sc. Computer Science + MERN Certification",
    description:
      "Learned to think in systems, not just syntax. Built my first full-stack apps — understood that real engineering is about data flow, not frameworks.",
    tech: ["JavaScript", "React", "Node.js", "MongoDB"],
    icon: "🎓",
  },
  {
    year: "2022–24",
    title: "Backend Depth",
    role: "Software Engineer @ O2SOFTSOLUTIONS",
    description:
      "Owned the backend of an LMS serving 500+ weekly users. Learned what 'production-ready' really means — uptime, error handling, API contracts, and debugging at 2 AM.",
    tech: ["Express.js", "REST APIs", "JWT", "MongoDB Aggregation"],
    icon: "⚙️",
  },
  {
    year: "2024",
    title: "Zero to One",
    role: "First Engineer @ Urban Traders",
    description:
      "Built an entire distribution management system from scratch. No legacy code, no handoffs — just requirements, a blank editor, and 12 FMCG brands depending on the system I designed.",
    tech: ["Full-Stack", "RBAC", "Payment Systems", "Analytics"],
    icon: "🚀",
  },
  {
    year: "Now",
    title: "AI-First Engineering",
    role: "Backend + AI-Augmented Development",
    description:
      "Integrating AI into every part of my workflow — from code generation to test automation to debugging. Not replacing engineering judgment, but amplifying it 10x.",
    tech: ["GitHub Copilot", "Prompt Engineering", "Playwright", "AI Testing"],
    icon: "🤖",
  },
];

function TimelineCard({
  item,
  index,
}: {
  item: (typeof timeline)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      className='relative'>
      <div className='glass-card glow-hover p-6 sm:p-8'>
        {/* Year badge */}
        <div className='flex items-center gap-3 mb-4'>
          <span className='text-2xl'>{item.icon}</span>
          <span className='text-sm font-mono text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full'>
            {item.year}
          </span>
        </div>

        <h3 className='text-xl sm:text-2xl font-bold text-white mb-1'>
          {item.title}
        </h3>
        <p className='text-sm text-purple-400 font-medium mb-4'>{item.role}</p>
        <p className='text-gray-400 leading-relaxed mb-5'>{item.description}</p>

        {/* Tech pills */}
        <div className='flex flex-wrap gap-2'>
          {item.tech.map((t) => (
            <span
              key={t}
              className='px-3 py-1 text-xs font-mono text-gray-300 bg-white/5 border border-white/10 rounded-md'>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function EngineeringStory() {
  return (
    <SectionWrapper id='story'>
      <SectionLabel text='My Journey' />
      <SectionTitle>
        From Backend Dev to{" "}
        <span className='gradient-text'>AI-First Engineer</span>
      </SectionTitle>
      <SectionDescription>
        Not a list of technologies I&apos;ve used. This is the story of how I
        think about engineering — and why every step built the foundation for
        what I build today.
      </SectionDescription>

      {/* Timeline grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {timeline.map((item, i) => (
          <TimelineCard key={item.year} item={item} index={i} />
        ))}
      </div>

      {/* Connecting philosophy */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className='mt-16 text-center'>
        <div className='inline-block glass-card px-8 py-6 max-w-2xl'>
          <p className='text-gray-300 italic text-lg leading-relaxed'>
            &ldquo;I don&apos;t just write code — I design systems that solve
            real business problems. Every API endpoint, every database query,
            every architectural decision has a purpose.&rdquo;
          </p>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
