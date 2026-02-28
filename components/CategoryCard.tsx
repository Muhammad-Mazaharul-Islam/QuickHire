'use client';

import Link from 'next/link';
import { IconType } from 'react-icons';
import { motion } from 'framer-motion';

interface CategoryCardProps {
  name: string;
  jobCount: number;
  icon: IconType;
  href: string;
  featured?: boolean;
}

export default function CategoryCard({ name, jobCount, icon: Icon, href }: CategoryCardProps) {
  return (
    <Link href={href}>
      <motion.div
        initial={{ backgroundColor: '#ffffff', borderColor: '#e5e7eb', boxShadow: '0 0 0 rgba(70,64,222,0)' }}
        whileHover={{
          y: -8,
          backgroundColor: '#4640DE',
          borderColor: '#4640DE',
          boxShadow: '0 10px 25px rgba(70,64,222,0.2)',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="group p-6 rounded-lg border cursor-pointer"
      >
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#F8F8FD] transition-colors duration-300 group-hover:bg-white/20"
        >
          <Icon className="text-[#4640DE] transition-colors duration-300 group-hover:text-white" size={24} />
        </div>
        <h3 className="text-lg font-semibold mb-2 text-gray-900 transition-colors duration-300 group-hover:text-white">{name}</h3>
        <p className="text-sm flex items-center text-gray-600 transition-colors duration-300 group-hover:text-white/80">
          {jobCount} jobs available
          <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
        </p>
      </motion.div>
    </Link>
  );
}
