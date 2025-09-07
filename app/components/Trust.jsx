'use client';

import { motion } from 'framer-motion';
import { FaLinkedin } from 'react-icons/fa';

const trustCards = [
  {
    title: 'Smart Contract Audit',
    desc: 'Verified and audited smart contracts for maximum security.',
    link: '#', // replace with actual PDF link
    icon: '🛡️',
  },
  {
    title: 'Liquidity Locked',
    desc: 'Liquidity securely locked until 30-09-2025 (100% locked).',
    link: '#',
    icon: '🔒',
  },
  {
    title: 'Team Transparency',
    desc: 'Meet our verified team members.',
    link: '#',
    icon: '👤',
    linkedin: ['https://linkedin.com/in/member1', 'https://linkedin.com/in/member2'],
  },
];

export default function TrustTransparency() {
  return (
    <section id="trust" className="w-full py-16 px-8 md:px-20 bg-gradient-to-b from-[#0f172a] to-[#3b0d60] text-white">
      <h2 className="text-4xl md:text-5xl font-bold text-[#00fff7] mb-12 text-center">
        Trust & Transparency
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {trustCards.map((card, idx) => (
          <motion.div
            key={idx}
            className="bg-black/40 backdrop-blur-md rounded-2xl p-6 shadow-lg cursor-pointer flex flex-col items-center text-center hover:scale-105 hover:shadow-[0_0_25px_#00fff7] transition-all"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
          >
            {/* Icon */}
            <div className="text-5xl mb-4">{card.icon}</div>

            {/* Title */}
            <h3 className="text-lg md:text-xl font-semibold text-[#00fff7] mb-2">{card.title}</h3>

            {/* Description */}
            <p className="text-gray-300 text-sm md:text-base mb-4">{card.desc}</p>

            {/* Optional Link */}
            {card.link && (
              <a
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ff4db8] font-bold hover:underline mb-2"
              >
                Learn More
              </a>
            )}

            {/* LinkedIn Icons */}
            {card.linkedin && (
              <div className="flex space-x-4 mt-2">
                {card.linkedin.map((url, i) => (
                  <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="text-[#00fff7] hover:text-[#ff4db8] text-2xl">
                    <FaLinkedin />
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
