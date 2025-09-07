'use client';

import React from 'react';

export default function Footer() {
  const links = [
    { name: 'About', href: '#about' },
    { name: 'Tokenomics', href: '#tokenomics' },
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'How to Buy', href: '#howtobuy' },
    { name: 'FAQs', href: '#faq' },
    { name: 'Terms', href: '#terms' },
    { name: 'Disclaimer', href: '#disclaimer' },
  ];

  return (
    <footer className="bg-[#0f172a] py-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        {/* Links */}
        <ul className="flex flex-wrap justify-center md:justify-start space-x-6">
          {links.map((link, idx) => (
            <li key={idx}>
              <a
                href={link.href}
                className="hover:text-[#00fff7] relative transition-colors before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-[#00fff7] before:transition-all hover:before:w-full"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <p className="text-sm text-gray-500 text-center md:text-right">
          &copy; {new Date().getFullYear()} NOVA Token. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
