'use client';

import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaDribbble, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ScrollAnimations';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement newsletter subscription
    alert('Thanks for subscribing!');
    setEmail('');
  };

  const socialLinks = [
    { icon: FaFacebookF, label: 'Facebook' },
    { icon: FaInstagram, label: 'Instagram' },
    { icon: FaDribbble, label: 'Dribbble' },
    { icon: FaLinkedinIn, label: 'LinkedIn' },
    { icon: FaTwitter, label: 'Twitter' },
  ];

  return (
    <footer className="bg-[#202430] text-gray-300 relative overflow-hidden">
      {/* Subtle geometric pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="tri-footer" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <polygon points="30,5 55,55 5,55" fill="none" stroke="white" strokeWidth="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tri-footer)"/>
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-4 gap-8" stagger={0.1}>
          {/* Brand */}
          <StaggerItem>
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <motion.div
                  className="w-8 h-8 bg-[#4640DE] rounded-full flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-white font-bold text-lg">Q</span>
                </motion.div>
                <span className="text-xl font-bold text-white">QuickHire</span>
              </div>
              <p className="text-sm text-gray-400">
                Great platform for the job seeker that passionate about startups. Find your dream job easier.
              </p>
            </div>
          </StaggerItem>

          {/* About */}
          <StaggerItem>
            <div>
              <h3 className="text-white font-semibold mb-4">About</h3>
              <ul className="space-y-2 text-sm">
                {['Companies', 'Pricing', 'Terms', 'Advice', 'Privacy Policy'].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase().replace(' ', '-')}`}
                      className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {/* Resources */}
          <StaggerItem>
            <div>
              <h3 className="text-white font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                {['Help Docs', 'Guide', 'Updates', 'Contact Us'].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase().replace(' ', '-')}`}
                      className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {/* Newsletter */}
          <StaggerItem>
            <div>
              <h3 className="text-white font-semibold mb-4">Get job notifications</h3>
              <p className="text-sm text-gray-400 mb-4">
                The latest job news, articles, sent to your inbox weekly.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4640DE]"
                />
                <motion.button
                  type="submit"
                  className="w-full bg-[#4640DE] text-white px-6 py-2 rounded-md hover:bg-[#3730A3] transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Subscribe
                </motion.button>
              </form>
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* Bottom Bar */}
        <ScrollReveal direction="up" delay={0.3}>
          <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              2021 © QuickHire. All rights reserved.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#4640DE] transition-colors"
                  whileHover={{ y: -4, scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon size={14} />
                </motion.a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
