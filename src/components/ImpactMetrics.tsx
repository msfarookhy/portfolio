"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionWrapper, { SectionLabel, SectionTitle } from "./SectionWrapper";

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 2000,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const metrics = [
  {
    value: 30,
    suffix: "%",
    label: "API Performance Improvement",
    description:
      "Through optimized aggregation pipelines, compound indexes, and efficient query patterns",
    color: "from-blue-500 to-cyan-500",
    iconBg: "bg-blue-500/10",
  },
  {
    value: 3000,
    suffix: "+",
    label: "Users Secured",
    description:
      "Zero security breaches with JWT authentication, RBAC, and input sanitization",
    color: "from-emerald-500 to-green-500",
    iconBg: "bg-emerald-500/10",
  },
  {
    value: 14,
    suffix: "",
    label: "FMCG Brands Served",
    description:
      "End-to-end distribution management across 3 warehouses for 12–14 major brands",
    color: "from-purple-500 to-pink-500",
    iconBg: "bg-purple-500/10",
  },
  {
    value: 60,
    suffix: "%",
    label: "Processing Time Reduced",
    description:
      "Automated Excel-to-JSON pipeline replacing manual order entry workflows",
    color: "from-orange-500 to-red-500",
    iconBg: "bg-orange-500/10",
  },
  {
    value: 40,
    suffix: "%",
    label: "Test Coverage Increase",
    description:
      "AI-generated Playwright E2E test suites covering critical business flows",
    color: "from-cyan-500 to-blue-500",
    iconBg: "bg-cyan-500/10",
  },
  {
    value: 0,
    suffix: "",
    label: "Security Breaches",
    description:
      "Enterprise-grade security from day one — JWT, RBAC, input validation, rate limiting",
    color: "from-emerald-400 to-emerald-600",
    iconBg: "bg-emerald-500/10",
    isZeroBadge: true,
  },
];

export default function ImpactMetrics() {
  return (
    <SectionWrapper id='impact'>
      <SectionLabel text='Measurable Impact' />
      <SectionTitle>
        Numbers Don&apos;t Lie.{" "}
        <span className='gradient-text'>Results Speak.</span>
      </SectionTitle>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'>
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className='glass-card glow-hover p-8 group'>
            {/* Metric value */}
            <div
              className={`text-4xl sm:text-5xl font-bold bg-gradient-to-r ${m.color} bg-clip-text text-transparent mb-3`}>
              {m.isZeroBadge ? (
                <span className='flex items-center gap-2'>
                  0 <span className='text-lg text-emerald-400'>✓</span>
                </span>
              ) : (
                <AnimatedCounter target={m.value} suffix={m.suffix} />
              )}
            </div>

            {/* Label */}
            <h3 className='text-white font-semibold mb-2'>{m.label}</h3>

            {/* Description */}
            <p className='text-sm text-gray-400 leading-relaxed'>
              {m.description}
            </p>

            {/* Decorative bar */}
            <div className='mt-6 h-1 w-full bg-white/5 rounded-full overflow-hidden'>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{
                  width: m.isZeroBadge ? "100%" : `${Math.min(m.value, 100)}%`,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.5,
                  delay: 0.5 + i * 0.1,
                  ease: "easeOut",
                }}
                className={`h-full bg-gradient-to-r ${m.color} rounded-full`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
