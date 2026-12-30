"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
  SectionDescription,
} from "./SectionWrapper";

const systemLayers = [
  {
    id: "clients",
    label: "Client Apps",
    description:
      "Admin Panel, Supervisor App, Delivery App, Salesman Interface",
    color: "from-blue-500 to-blue-600",
    icon: "📱",
  },
  {
    id: "api",
    label: "API Gateway & Auth",
    description:
      "Express.js REST APIs, JWT Authentication, RBAC (4 roles), Rate Limiting",
    color: "from-purple-500 to-purple-600",
    icon: "🔐",
  },
  {
    id: "services",
    label: "Core Services",
    description:
      "Order Management, Payment Reconciliation, Analytics Engine, Notification System",
    color: "from-cyan-500 to-cyan-600",
    icon: "⚙️",
  },
  {
    id: "data",
    label: "Data Layer",
    description:
      "MongoDB (Aggregation Pipelines, Compound Indexes), File Storage (AWS S3)",
    color: "from-emerald-500 to-emerald-600",
    icon: "🗄️",
  },
  {
    id: "automation",
    label: "Automation & Testing",
    description:
      "Nightly Batch Jobs, Duplicate Detection, Playwright E2E, AI Test Generation",
    color: "from-orange-500 to-orange-600",
    icon: "🤖",
  },
];

const challenges = [
  {
    challenge: "Multi-mode payment reconciliation",
    solution:
      "Built a state machine handling Cash, Online, Credit, Cheque, and hybrid combinations. Automated UTR/cheque verification against bank statements via nightly batch jobs.",
    impact: "Eliminated 95% of manual reconciliation",
  },
  {
    challenge: "Bulk order processing at scale",
    solution:
      "Designed an automated Excel-to-JSON conversion pipeline with validation, deduplication, and real-time allocation engine.",
    impact: "Reduced processing time by 60%",
  },
  {
    challenge: "Complex role-based access for 4 user types",
    solution:
      "Implemented granular RBAC with middleware-level enforcement. Admin → Supervisor → Delivery → Salesman hierarchy with permission inheritance.",
    impact: "Zero unauthorized access incidents",
  },
  {
    challenge: "Slow aggregation queries on growing dataset",
    solution:
      "Redesigned MongoDB schemas with compound indexes, used $lookup with pipeline stages, implemented query result caching.",
    impact: "30% throughput improvement, sub-150ms p95",
  },
];

const scaleThoughts = [
  {
    label: "Read Replicas",
    description:
      "Separate read/write with MongoDB replica sets for analytics queries",
  },
  {
    label: "Message Queue",
    description:
      "RabbitMQ/Kafka for async order processing and payment verification",
  },
  {
    label: "Caching Layer",
    description:
      "Redis for session store, frequent query results, and rate limiting",
  },
  {
    label: "Microservices",
    description:
      "Extract Payment, Order, and Notification into independent services",
  },
  {
    label: "CDN + Edge",
    description:
      "CloudFront for static assets, edge functions for auth validation",
  },
  {
    label: "Observability",
    description:
      "Distributed tracing, structured logging, alerting on SLO violations",
  },
];

export default function FlagshipProject() {
  const [activeChallenge, setActiveChallenge] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <SectionWrapper id='flagship'>
      <SectionLabel text='Flagship System' />
      <SectionTitle>
        Distribution Management System{" "}
        <span className='gradient-text'>Deep Dive</span>
      </SectionTitle>
      <SectionDescription>
        Built from zero as the first engineer. This isn&apos;t a CRUD app —
        it&apos;s a production system serving 12–14 FMCG brands across 3
        warehouses with real money flowing through it every day.
      </SectionDescription>

      {/* Architecture Diagram */}
      <div ref={ref} className='mb-20'>
        <h3 className='text-xl font-semibold text-white mb-8 flex items-center gap-2'>
          <span className='text-blue-400'>01.</span> System Architecture
        </h3>
        <div className='space-y-3'>
          {systemLayers.map((layer, i) => (
            <motion.div
              key={layer.id}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className='glass-card glow-hover p-5 flex items-start gap-4 group cursor-default'>
              <span className='text-2xl mt-1'>{layer.icon}</span>
              <div className='flex-1'>
                <div className='flex items-center gap-3 mb-1'>
                  <h4 className='font-semibold text-white'>{layer.label}</h4>
                  <div
                    className={`h-0.5 flex-1 bg-gradient-to-r ${layer.color} opacity-20 group-hover:opacity-60 transition-opacity`}
                  />
                </div>
                <p className='text-sm text-gray-400'>{layer.description}</p>
              </div>
              {/* Connection arrow */}
              {i < systemLayers.length - 1 && (
                <div className='absolute -bottom-3 left-12 text-blue-500/30 text-lg hidden sm:block'>
                  ↓
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Real Challenges */}
      <div className='mb-20'>
        <h3 className='text-xl font-semibold text-white mb-8 flex items-center gap-2'>
          <span className='text-blue-400'>02.</span> Real Engineering Challenges
        </h3>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Challenge selector */}
          <div className='space-y-2'>
            {challenges.map((c, i) => (
              <button
                key={i}
                onClick={() => setActiveChallenge(i)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                  activeChallenge === i
                    ? "bg-blue-500/10 border border-blue-500/30 text-white"
                    : "bg-white/[0.02] border border-white/5 text-gray-400 hover:border-white/10"
                }`}>
                <span className='text-sm font-medium'>{c.challenge}</span>
              </button>
            ))}
          </div>

          {/* Active challenge detail */}
          <motion.div
            key={activeChallenge}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className='lg:col-span-2 glass-card p-8'>
            <div className='mb-4'>
              <span className='text-xs font-mono text-red-400 bg-red-500/10 px-3 py-1 rounded-full'>
                CHALLENGE
              </span>
            </div>
            <h4 className='text-lg font-semibold text-white mb-3'>
              {challenges[activeChallenge].challenge}
            </h4>

            <div className='mb-4'>
              <span className='text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full'>
                SOLUTION
              </span>
            </div>
            <p className='text-gray-300 mb-6 leading-relaxed'>
              {challenges[activeChallenge].solution}
            </p>

            <div className='flex items-center gap-3 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl'>
              <span className='text-emerald-400 text-xl'>📈</span>
              <div>
                <span className='text-xs font-mono text-emerald-400 uppercase'>
                  Impact
                </span>
                <p className='text-white font-semibold'>
                  {challenges[activeChallenge].impact}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* What I'd Improve at 1M Users */}
      <div>
        <h3 className='text-xl font-semibold text-white mb-3 flex items-center gap-2'>
          <span className='text-blue-400'>03.</span> Scaling to 1M Users — My
          Roadmap
        </h3>
        <p className='text-gray-400 mb-8 max-w-2xl'>
          The current system handles its load well. But if I were scaling this
          to 1M users, here&apos;s exactly what I&apos;d architect differently:
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {scaleThoughts.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className='glass-card glow-hover p-5'>
              <div className='text-sm font-semibold text-blue-400 mb-2'>
                {t.label}
              </div>
              <p className='text-sm text-gray-400 leading-relaxed'>
                {t.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
