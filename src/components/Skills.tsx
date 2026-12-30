"use client";

import { motion } from "framer-motion";
import SectionWrapper, { SectionLabel, SectionTitle } from "./SectionWrapper";

const skillCategories = [
  {
    title: "Backend & APIs",
    color: "border-blue-500/30",
    skills: [
      { name: "Node.js", level: 95 },
      { name: "Express.js", level: 95 },
      { name: "REST API Design", level: 90 },
      { name: "JWT / RBAC / OAuth", level: 90 },
      { name: "Socket.io", level: 75 },
      { name: "Microservices", level: 70 },
    ],
  },
  {
    title: "Databases",
    color: "border-emerald-500/30",
    skills: [
      { name: "MongoDB", level: 95 },
      { name: "Aggregation Pipelines", level: 90 },
      { name: "MySQL", level: 80 },
      { name: "PostgreSQL", level: 75 },
      { name: "Prisma ORM", level: 75 },
      { name: "Schema Design", level: 90 },
    ],
  },
  {
    title: "AI & Automation",
    color: "border-purple-500/30",
    skills: [
      { name: "GitHub Copilot", level: 90 },
      { name: "ChatGPT / LLMs", level: 85 },
      { name: "Prompt Engineering", level: 85 },
      { name: "AI Test Generation", level: 80 },
      { name: "AI-Assisted Debugging", level: 85 },
    ],
  },
  {
    title: "Testing & DevOps",
    color: "border-cyan-500/30",
    skills: [
      { name: "Playwright (E2E)", level: 80 },
      { name: "Cypress", level: 75 },
      { name: "AWS EC2 / S3", level: 80 },
      { name: "Git / GitHub", level: 90 },
      { name: "CI/CD", level: 70 },
      { name: "Docker", level: 65 },
    ],
  },
];

export default function Skills() {
  return (
    <SectionWrapper id='skills'>
      <SectionLabel text='Arsenal' />
      <SectionTitle>
        Technical <span className='gradient-text'>Skills</span>
      </SectionTitle>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-12'>
        {skillCategories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: ci * 0.1 }}
            className={`glass-card p-6 border-l-4 ${cat.color}`}>
            <h3 className='text-lg font-semibold text-white mb-5'>
              {cat.title}
            </h3>
            <div className='space-y-3'>
              {cat.skills.map((skill) => (
                <div key={skill.name}>
                  <div className='flex justify-between text-sm mb-1'>
                    <span className='text-gray-300'>{skill.name}</span>
                    <span className='text-gray-500 font-mono text-xs'>
                      {skill.level}%
                    </span>
                  </div>
                  <div className='h-1.5 bg-white/5 rounded-full overflow-hidden'>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className='h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full'
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
