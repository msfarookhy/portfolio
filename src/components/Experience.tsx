"use client";

import { motion } from "framer-motion";
import SectionWrapper, { SectionLabel, SectionTitle } from "./SectionWrapper";

const experiences = [
  {
    title: "Software Engineer",
    company: "Urban Traders",
    location: "Hyderabad, India",
    period: "Aug 2024 – Present",
    type: "current",
    highlights: [
      "First engineering hire — architected complete Distribution Management System from zero",
      "Built platform serving 12–14 FMCG brands across 3 warehouses (90%+ ownership)",
      "Engineered 20+ APIs with sub-150ms p95 latency, 30% throughput improvement",
      "Designed multi-mode payment reconciliation eliminating 95% manual work",
      "Secured 3,000+ user accounts with zero breaches (JWT + RBAC + sanitization)",
      "Accelerated delivery 15% ahead of schedule using AI-assisted workflows",
      "Established automated E2E testing with Playwright — 40% coverage increase",
    ],
  },
  {
    title: "Software Engineer",
    company: "O2SOFTSOLUTIONS",
    location: "Pune, India",
    period: "Dec 2022 – Aug 2024",
    type: "past",
    highlights: [
      "Developed backend for LMS serving 500+ weekly active users",
      "Built 12+ scalable REST APIs with sub-200ms average response times",
      "Engineered fees management with payment gateway — 35% overhead reduction",
      "Collaborated with 4-person frontend team, achieving 99.9% uptime over 12 months",
      "Leveraged AI for debugging and query optimization — 30% faster resolution",
    ],
  },
];

export default function Experience() {
  return (
    <SectionWrapper id='experience'>
      <SectionLabel text='Career' />
      <SectionTitle>
        Professional <span className='gradient-text'>Experience</span>
      </SectionTitle>

      <div className='mt-12 space-y-8'>
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className={`glass-card glow-hover p-8 ${
              exp.type === "current"
                ? "border-l-4 border-l-blue-500"
                : "border-l-4 border-l-white/10"
            }`}>
            <div className='flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2'>
              <div>
                <h3 className='text-xl font-bold text-white'>{exp.title}</h3>
                <p className='text-blue-400 font-medium'>
                  {exp.company}{" "}
                  <span className='text-gray-500'>— {exp.location}</span>
                </p>
              </div>
              <div className='flex items-center gap-2'>
                {exp.type === "current" && (
                  <span className='px-3 py-1 text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full'>
                    Current
                  </span>
                )}
                <span className='text-sm text-gray-400 font-mono'>
                  {exp.period}
                </span>
              </div>
            </div>

            <ul className='space-y-2'>
              {exp.highlights.map((h, hi) => (
                <li
                  key={hi}
                  className='flex items-start gap-3 text-gray-300 text-sm'>
                  <span className='text-blue-500 mt-1 flex-shrink-0'>▸</span>
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
