'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

interface LatestJobCardProps {
  id: number;
  title: string;
  company: string;
  location: string;
  jobType: string;
  category: string;
  categories?: string[];
}

export default function LatestJobCard({ id, title, company, location, jobType, categories, category }: LatestJobCardProps) {
  const tags = categories && categories.length > 0 ? categories : [category];

  return (
    <Link href={`/jobs/${id}`}>
      <motion.div
        whileHover={{ y: -4, x: 4, transition: { duration: 0.25, ease: 'easeOut' } }}
        className="bg-white border border-[#D6DDEB] rounded-lg p-6 cursor-pointer flex items-center gap-5 transition-shadow duration-300 hover:shadow-xl hover:shadow-[#4640DE]/8"
      >
        {/* Company Logo */}
        <motion.div
          whileHover={{ scale: 1.08, rotate: 3 }}
          transition={{ duration: 0.2 }}
          className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-2xl"
          style={{ backgroundColor: getLogoColor(company) }}
        >
          {company.charAt(0)}
        </motion.div>

        {/* Job Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-[#25324B] mb-1">
            {title}
          </h3>
          <p className="text-[#515B6F] text-sm mb-3">
            {company}
            <span className="mx-2 text-[#A8ADB7]">•</span>
            {location}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {/* Job Type tag - teal outline */}
            <span className="px-3 py-1 text-xs font-semibold rounded-full border border-[#56CDAD] text-[#56CDAD]">
              {jobType}
            </span>

            {/* Category tags */}
            {tags.map((tag) => (
              <span
                key={tag}
                className={`px-3 py-1 text-xs font-semibold rounded-full border ${getCategoryTagStyle(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

function getLogoColor(company: string): string {
  const colors: Record<string, string> = {
    'Nomad':     '#56CDAD',
    'Netlify':   '#4640DE',
    'Dropbox':   '#0062FF',
    'Maze':      '#4640DE',
    'Terraform': '#7B61FF',
    'Udacity':   '#26A4FF',
    'Packer':    '#FF6550',
    'Webflow':   '#4640DE',
  };
  return colors[company] || '#4640DE';
}

function getCategoryTagStyle(category: string): string {
  const styles: Record<string, string> = {
    'Marketing':       'border-[#FFB836] text-[#FFB836]',
    'Design':          'border-[#4640DE] text-[#4640DE]',
    'Technology':      'border-[#FF6550] text-[#FF6550]',
    'Engineering':     'border-[#56CDAD] text-[#56CDAD]',
    'Business':        'border-[#7B61FF] text-[#7B61FF]',
    'Sales':           'border-[#FF6550] text-[#FF6550]',
    'Finance':         'border-[#4640DE] text-[#4640DE]',
    'Human Resources': 'border-[#FFB836] text-[#FFB836]',
  };
  return styles[category] || 'border-[#4640DE] text-[#4640DE]';
}
