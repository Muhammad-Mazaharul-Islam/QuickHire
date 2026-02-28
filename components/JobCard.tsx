'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

interface JobCardProps {
  id: number;
  title: string;
  company: string;
  location: string;
  jobType: string;
  category: string;
  categories?: string[];
  description?: string;
  logoColor?: string;
}

export default function JobCard({ id, title, company, location, jobType, category, categories, description, logoColor }: JobCardProps) {
  const tags = categories && categories.length > 0 ? categories : [category];
  const bgColor = logoColor || getLogoColor(company);

  return (
    <Link href={`/jobs/${id}`}>
      <motion.div
        whileHover={{ y: -8, transition: { duration: 0.3, ease: 'easeOut' } }}
        className="bg-white border border-[#D6DDEB] rounded-lg p-6 cursor-pointer h-full flex flex-col transition-shadow duration-300 hover:shadow-xl hover:shadow-[#4640DE]/8"
      >
        {/* Header: Logo left, Badge right */}
        <div className="flex items-start justify-between mb-5">
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
            className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-xl"
            style={{ backgroundColor: bgColor }}
          >
            {company.charAt(0)}
          </motion.div>
          <span className="px-3 py-1 text-xs font-semibold border border-[#4640DE] text-[#4640DE] rounded transition-colors duration-300 hover:bg-[#4640DE] hover:text-white">
            {jobType}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-[#25324B] mb-1">
          {title}
        </h3>

        {/* Company & Location */}
        <p className="text-[#515B6F] text-sm mb-3">
          {company}
          <span className="mx-2 text-[#A8ADB7]">•</span>
          {location}
        </p>

        {/* Description */}
        {description && (
          <p className="text-[#7C8493] text-sm line-clamp-2 mb-4">
            {description}
          </p>
        )}

        {/* Tags */}
        <div className="mt-auto flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(tag)}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </Link>
  );
}

function getLogoColor(company: string): string {
  const colors: Record<string, string> = {
    'Revolut': '#191C1F',
    'Dropbox': '#0062FF',
    'Pitch': '#1A1A2E',
    'Blinkist': '#56CDAD',
    'ClassPass': '#4640DE',
    'Canva': '#00C4CC',
    'GoDaddy': '#1BDBDB',
    'Twitter': '#1DA1F2',
    'Nomad': '#56CDAD',
    'Terraform': '#7B61FF',
    'Packer': '#FF6550',
  };
  return colors[company] || '#4640DE';
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Marketing': 'bg-[#FFF6E6] text-[#FFB836]',
    'Design': 'bg-[#EDFAF6] text-[#56CDAD]',
    'Business': 'bg-[#4640DE] text-white',
    'Technology': 'bg-[#FFE9E7] text-[#FF6550]',
    'Engineering': 'bg-[#EDFAF6] text-[#56CDAD]',
    'Sales': 'bg-[#FFE9E7] text-[#FF6550]',
    'Finance': 'bg-[#EEF0FD] text-[#4640DE]',
    'Human Resources': 'bg-[#FFF6E6] text-[#FFB836]',
  };
  return colors[category] || 'bg-[#EEF0FD] text-[#4640DE]';
}
