'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: 'Tokenomics', href: '#tokenomics' },
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'Our Team', href: '#our-team' },
    { name: 'Trancparency', href: '#trust' },
    { name: 'FAQ', href: '#community-faq' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="w-full flex items-center justify-between py-6 px-4 md:px-8 bg-transparent sticky top-0 z-50">
        {/* Logo */}
        <a href="#home">
          <Image src="/logo.svg" alt="NOVA Logo" width={40} height={40} />
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {links.map((link, idx) => (
            <li key={idx}>
              <a
                href={link.href}
                className="hover:text-purple-400 cursor-pointer transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Connect Wallet Button */}
        <button className="bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2 px-5 rounded-lg transition mr-2">
          Connect Wallet
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <ul className="absolute top-full right-0 w-56 bg-[#0f172a] text-white shadow-lg rounded-b-lg flex flex-col space-y-2 py-4 px-4 md:hidden">
            {links.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  className="hover:text-purple-400 cursor-pointer transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
