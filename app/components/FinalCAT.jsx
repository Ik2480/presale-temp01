'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function FinalCTA() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const presaleEnd = new Date().getTime() + 5 * 24 * 60 * 60 * 1000; // 5 days countdown

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = presaleEnd - now;
      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / (1000 * 60)) % 60),
          seconds: Math.floor((distance / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Particle effect
  const particles = Array.from({ length: 50 });

  return (
    <section className="w-full relative py-32 bg-[#0f172a] overflow-hidden text-center">
      {/* Particle background */}
      <div className="absolute inset-0 z-0">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#00fff7] rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [`0%`, `-100%`],
              x: [`0%`, `50%`],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              repeatType: 'loop',
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* CTA Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-6xl font-bold text-[#00fff7] mb-6">
          Don’t Miss the Presale – Secure Your Spot Now
        </h2>
        <p className="text-lg md:text-2xl text-pink-400 mb-12">
          Limited supply available – act fast!
        </p>

        {/* Countdown */}
        <div className="flex justify-center space-x-6 mb-12">
          {['days', 'hours', 'minutes', 'seconds'].map((unit) => (
            <div key={unit} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-[#00fff7]">{timeLeft[unit]}</p>
              <p className="text-sm text-gray-300">{unit.toUpperCase()}</p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          className="bg-[#00fff7] hover:bg-[#00d1c1] text-[#0f172a] font-bold py-4 px-10 rounded-2xl shadow-[0_0_25px_#00fff7] hover:shadow-[0_0_35px_#00d1c1] text-xl md:text-2xl transition-all"
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px #00fff7' }}
        >
          Join Presale Now
        </motion.button>
      </div>
    </section>
  );
}
