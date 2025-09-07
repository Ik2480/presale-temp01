'use client';

import { Disclosure } from '@headlessui/react';
import { motion } from 'framer-motion';
import { FaTelegramPlane, FaTwitter, FaDiscord } from 'react-icons/fa';

const faqItems = [
  { question: 'How to buy NOVA?', answer: 'Click the Buy button, choose amount, and connect your wallet to purchase.' },
  { question: 'Which wallets are supported?', answer: 'MetaMask, RainbowKit, WalletConnect, and other Ethereum-compatible wallets.' },
  { question: 'Refund policy?', answer: 'All presale purchases are final. No refunds available.' },
  { question: 'Listing date?', answer: 'The token is expected to list on exchanges one week after presale ends.' },
  { question: 'Security?', answer: 'Smart contracts are audited and liquidity will be locked.' },
];

export default function CommunityFAQ() {
  return (
    <section id="community-faq" className="w-full py-16 px-8 md:px-20 bg-gradient-to-b from-[#0f172a] to-[#3b0d60] text-white">
      <h2 className="text-4xl md:text-5xl font-bold text-[#00fff7] mb-12 text-center">
        Community & FAQ
      </h2>

      <div className="flex flex-col md:flex-row md:space-x-12">
        {/* Left - Social Media */}
        <div className="flex flex-row md:flex-col justify-center md:justify-start mb-8 md:mb-0 space-x-6 md:space-x-0 md:space-y-6">
          <motion.a
            href="https://t.me/yourchannel"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-[#0a0f2c] shadow-[0_0_15px_#00fff7] hover:shadow-[0_0_25px_#00d1c1] transition"
            whileHover={{ scale: 1.2 }}
          >
            <FaTelegramPlane className="text-[#00fff7]" size={20} />
          </motion.a>

          <motion.a
            href="https://twitter.com/yourhandle"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-[#0a0f2c] shadow-[0_0_15px_#00fff7] hover:shadow-[0_0_25px_#00d1c1] transition"
            whileHover={{ scale: 1.2 }}
          >
            <FaTwitter className="text-[#00fff7]" size={20} />
          </motion.a>

          <motion.a
            href="https://discord.gg/yourserver"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-[#0a0f2c] shadow-[0_0_15px_#00fff7] hover:shadow-[0_0_25px_#00d1c1] transition"
            whileHover={{ scale: 1.2 }}
          >
            <FaDiscord className="text-[#00fff7]" size={20} />
          </motion.a>
        </div>

        {/* Right - FAQ Accordion */}
        <div className="flex-1">
          {faqItems.map((item, idx) => (
            <Disclosure key={idx} as="div" className="mb-4">
              {({ open }) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Disclosure.Button className="w-full text-left py-3 px-4 bg-black/40 backdrop-blur-md rounded-xl font-semibold text-[#00fff7] hover:bg-black/60 transition flex justify-between items-center">
                    {item.question}
                    <span className="ml-2">{open ? '−' : '+'}</span>
                  </Disclosure.Button>
                  <Disclosure.Panel className="px-4 pt-2 pb-3 text-gray-300 text-sm md:text-base">
                    {item.answer}
                  </Disclosure.Panel>
                </motion.div>
              )}
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
