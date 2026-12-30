"use client";

import { motion } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
  SectionDescription,
} from "./SectionWrapper";

export default function Contact() {
  return (
    <SectionWrapper id='contact'>
      <div className='text-center max-w-3xl mx-auto'>
        <SectionLabel text='Get in Touch' />
        <SectionTitle>
          Let&apos;s Build Something{" "}
          <span className='gradient-text'>Together</span>
        </SectionTitle>
        <p className='text-lg text-gray-400 mb-12 leading-relaxed'>
          I&apos;m open to backend engineering roles, system design challenges,
          and teams that value engineering excellence. If you&apos;re building
          something ambitious — let&apos;s talk.
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12'>
          {/* Email */}
          <motion.a
            href='mailto:msfarookhy@gmail.com'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='glass-card glow-hover p-6 flex flex-col items-center gap-3 group'>
            <div className='w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl group-hover:bg-blue-500/20 transition-colors'>
              ✉️
            </div>
            <span className='text-sm text-gray-400'>Email</span>
            <span className='text-white text-sm font-medium'>
              msfarookhy@gmail.com
            </span>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href='https://www.linkedin.com/in/misbah-farooqui-915407165/'
            target='_blank'
            rel='noopener noreferrer'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='glass-card glow-hover p-6 flex flex-col items-center gap-3 group'>
            <div className='w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl group-hover:bg-blue-500/20 transition-colors'>
              💼
            </div>
            <span className='text-sm text-gray-400'>LinkedIn</span>
            <span className='text-white text-sm font-medium'>Connect</span>
          </motion.a>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='glass-card p-6 flex flex-col items-center gap-3'>
            <div className='w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl'>
              📍
            </div>
            <span className='text-sm text-gray-400'>Location</span>
            <span className='text-white text-sm font-medium'>
              India (Open to Remote)
            </span>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.a
          href="mailto:msfarookhy@gmail.com?subject=Let's%20Connect%20-%20From%20Portfolio"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className='inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 text-lg'>
          Send me an email
          <svg
            className='w-5 h-5'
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
        </motion.a>
      </div>
    </SectionWrapper>
  );
}
