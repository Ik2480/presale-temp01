'use client';

import { motion } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';

const teamMembers = [
  {
    name: 'Alice Johnson',
    designation: 'CEO',
    image: '/team/member1.webp',
    links: {
      linkedin: 'https://linkedin.com/in/alice',
      twitter: 'https://twitter.com/alice',
      github: 'https://github.com/alice',
    },
  },
  {
    name: 'Bob Smith',
    designation: 'CTO',
    image: '/team/member2.webp',
    links: {
      linkedin: 'https://linkedin.com/in/bob',
      twitter: 'https://twitter.com/bob',
      github: 'https://github.com/bob',
    },
  },
  {
    name: 'Carol Lee',
    designation: 'Lead Developer',
    image: '/team/member3.webp',
    links: {
      linkedin: 'https://linkedin.com/in/carol',
      twitter: 'https://twitter.com/carol',
      github: 'https://github.com/carol',
    },
  },
  {
    name: 'David Kim',
    designation: 'Marketing Head',
    image: '/team/member4.webp',
    links: {
      linkedin: 'https://linkedin.com/in/david',
      twitter: 'https://twitter.com/david',
      github: 'https://github.com/david',
    },
  },
];

export default function OurTeam() {
  return (
    <section id="our-team" className="w-full py-16 px-8 md:px-20 bg-gradient-to-b from-[#0f172a] to-[#3b0d60] text-white">
      <h2 className="text-4xl md:text-5xl font-bold text-[#00fff7] mb-12 text-center">
        Our Team
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {teamMembers.map((member, idx) => (
          <motion.div
            key={idx}
            className="group flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
          >
            {/* Member Image */}
            <div className="w-32 h-32 md:w-40 md:h-40 mb-4 rounded-full overflow-hidden shadow-lg border-2 border-[#00fff7]">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name & Designation */}
            <h3 className="text-xl md:text-2xl font-bold text-[#00fff7]">{member.name}</h3>
            <p className="text-gray-300 mb-2">{member.designation}</p>

            {/* Social Links - only visible on hover */}
            <motion.div
              className="flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2"
            >
              {Object.entries(member.links).map(([key, url], iconIdx) => {
                const Icon = key === 'linkedin' ? FaLinkedin : key === 'twitter' ? FaTwitter : FaGithub;
                return (
                  <motion.a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ scale: 1.3, y: -3 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: iconIdx * 0.1, duration: 0.3 } }}
                    className="text-[#0ff] hover:text-[#00d1c1] transition"
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
