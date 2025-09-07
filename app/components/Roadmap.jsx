'use client';

import { motion } from 'framer-motion';

const milestones = [
  { quarter: 'Q1 2025', title: 'Project Initiation', desc: 'Concept development and team formation.' },
  { quarter: 'Q2 2025', title: 'Presale Launch', desc: 'Start NOVA token presale and marketing campaign.' },
  { quarter: 'Q3 2025', title: 'Mainnet Integration', desc: 'Deploy contracts and integrate blockchain features.' },
  { quarter: 'Q4 2025', title: 'Platform Expansion', desc: 'Add new features, partners, and community initiatives.' },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="w-full py-16 px-8 md:px-20 bg-gradient-to-b from-[#0f172a] to-[#3b0d60] text-white">
      <h2 className="text-4xl md:text-5xl font-bold text-[#00fff7] mb-20 text-center">
        Roadmap
      </h2>

      <div className="flex flex-col md:flex-row items-start md:items-center md:space-x-12 relative">
        {milestones.map((m, idx) => (
          <motion.div
            key={idx}
            className="flex md:flex-col md:items-center mb-12 md:mb-0 relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
          >
            {/* Milestone Content (Year above the line) */}
            <div className="absolute -top-8 md:-top-10 text-center w-full">
              <h4 className="text-[#ff4db8] font-bold">{m.quarter}</h4>
            </div>

            {/* Neon Milestone Circle */}
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#00fff7] shadow-[0_0_15px_#00fff7] mb-2 md:mb-4 flex-shrink-0"></div>

            {/* Timeline Connector */}
            <div className="hidden md:block w-1 bg-gradient-to-b from-[#00fff7] to-[#ff4db8] h-24 absolute top-8 left-1/2 -translate-x-1/2"></div>
            <div className="md:hidden h-1 w-full bg-gradient-to-r from-[#00fff7] to-[#ff4db8] mt-4"></div>

            {/* Milestone Details */}
            <div className="mt-2 md:mt-20 md:text-center px-2 md:px-0">
              <h3 className="text-lg md:text-xl font-semibold text-[#00fff7]">{m.title}</h3>
              <p className="text-gray-300 text-sm md:text-base mt-1">{m.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
