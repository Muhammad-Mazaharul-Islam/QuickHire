'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSearch, HiLocationMarker, HiBriefcase, HiUserGroup, HiArrowRight, HiOfficeBuilding } from 'react-icons/hi';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ScrollAnimations';

interface Company {
  name: string;
  jobCount: number;
  categories: string[];
  locations: string[];
  totalApplicants: number;
  description: string;
}

const INDUSTRIES = [
  'All', 'Design', 'Sales', 'Marketing', 'Finance',
  'Technology', 'Engineering', 'Business', 'Human Resource',
];

function getCompanyColor(company: string): string {
  const colors: Record<string, string> = {
    Revolut: '#191C1F', Dropbox: '#0062FF', Pitch: '#1A1A2E', Blinkist: '#56CDAD',
    ClassPass: '#4640DE', Canva: '#00C4CC', GoDaddy: '#1BDBDB', Twitter: '#1DA1F2',
    Nomad: '#56CDAD', Terraform: '#7B61FF', Packer: '#FF6550', Netlify: '#4640DE',
    Maze: '#4640DE', Udacity: '#26A4FF', Webflow: '#4640DE', Stripe: '#635BFF',
    Square: '#191C1F', HubSpot: '#FF7A59', Slack: '#4A154B', GitLab: '#FC6D26',
  };
  const hash = company.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const fallbacks = ['#4640DE', '#26A4FF', '#56CDAD', '#FF6550', '#FFB836', '#7B61FF'];
  return colors[company] || fallbacks[hash % fallbacks.length];
}

function getCategoryBadge(cat: string): string {
  const styles: Record<string, string> = {
    Marketing: 'bg-[#FFF6E6] text-[#FFB836]', Design: 'bg-[#EDFAF6] text-[#56CDAD]',
    Technology: 'bg-[#FFE9E7] text-[#FF6550]', Engineering: 'bg-[#E8F4FF] text-[#26A4FF]',
    Sales: 'bg-[#FFE9E7] text-[#FF6550]', Finance: 'bg-[#E9EBFD] text-[#4640DE]',
    Business: 'bg-[#E9EBFD] text-[#4640DE]', 'Human Resource': 'bg-[#FFF6E6] text-[#FFB836]',
  };
  return styles[cat] || 'bg-[#F0F0F5] text-[#515B6F]';
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeIndustry, setActiveIndustry] = useState('All');

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async (searchQuery?: string, industry?: string) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set('search', searchQuery);
      if (industry && industry !== 'All') params.set('industry', industry);
      const res = await fetch(`/api/companies?${params}`);
      const data = await res.json();
      setCompanies(data.companies || []);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCompanies(search, activeIndustry);
  };

  const handleIndustryFilter = (industry: string) => {
    setActiveIndustry(industry);
    fetchCompanies(search, industry);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFF] py-16 md:py-20 overflow-hidden">
        {/* Geometric pattern background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Dotted grid */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="#4640DE"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)"/>
          </svg>
          {/* Floating shapes */}
          <motion.div
            className="absolute top-16 right-[15%] w-20 h-20 border-2 border-[#4640DE]/10 rounded-2xl"
            animate={{ rotate: [0, 90, 180, 270, 360], y: [0, -10, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute bottom-12 left-[10%] w-14 h-14 border-2 border-[#56CDAD]/10 rounded-full"
            animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute top-24 left-[25%] w-6 h-6 bg-[#26A4FF]/8 rounded-full"
            animate={{ y: [0, -8, 0], x: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-20 right-[25%] w-3 h-3 bg-[#FFB836]/15 rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up" duration={0.7}>
            <div className="text-center max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E9EBFD] rounded-full text-[#4640DE] text-sm font-medium mb-6"
              >
                <HiOfficeBuilding className="text-base" />
                {companies.length} Companies Hiring
              </motion.div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-[#25324B] mb-4 leading-tight">
                Find your{' '}
                <span className="text-[#4640DE] relative inline-block">
                  dream company
                  <motion.svg
                    className="absolute -bottom-2 left-0 w-full h-3"
                    viewBox="0 0 300 12"
                    fill="none"
                    preserveAspectRatio="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  >
                    <motion.path
                      d="M2 9C80 3 220 1 298 9"
                      stroke="#4640DE"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.5, duration: 0.8, ease: 'easeInOut' }}
                    />
                  </motion.svg>
                </span>
              </h1>
              <p className="text-[#515B6F] text-lg mb-8">
                Discover top companies that are actively hiring and find the perfect workplace for you.
              </p>

              {/* Search Bar */}
              <motion.form
                onSubmit={handleSearch}
                className="flex items-center bg-white border border-[#E4E5E7] rounded-xl shadow-lg shadow-[#4640DE]/5 px-2 py-2 max-w-lg mx-auto"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <div className="flex items-center gap-2 px-3 flex-1">
                  <HiSearch className="text-[#A8ADB7] text-lg" />
                  <input
                    type="text"
                    placeholder="Search company name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 outline-none text-[#25324B] text-sm placeholder:text-[#A8ADB7] bg-transparent py-2"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-[#4640DE] text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#3730A3] transition-colors"
                >
                  Search
                </motion.button>
              </motion.form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Industry Filter */}
      <section className="border-b border-[#E4E5E7] bg-white sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
            {INDUSTRIES.map((industry) => (
              <motion.button
                key={industry}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleIndustryFilter(industry)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeIndustry === industry
                    ? 'bg-[#4640DE] text-white shadow-sm'
                    : 'bg-[#F8F8FD] text-[#515B6F] hover:bg-[#E9EBFD] hover:text-[#4640DE]'
                }`}
              >
                {industry}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Companies Grid */}
      <section className="py-12 bg-[#F8F8FD] relative overflow-hidden">
        {/* Background geometric accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hex" x="0" y="0" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
                <path d="M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100" fill="none" stroke="#4640DE" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex)"/>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Results count */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-xl font-bold text-[#25324B]">
                {activeIndustry !== 'All' ? `${activeIndustry} Companies` : 'All Companies'}
              </h2>
              <p className="text-sm text-[#7C8493] mt-1">
                Showing {companies.length} result{companies.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-[#E4E5E7] p-6 animate-pulse">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-14 h-14 rounded-xl bg-gray-200" />
                    <div className="flex-1">
                      <div className="h-5 bg-gray-200 rounded w-2/3 mb-2" />
                      <div className="h-4 bg-gray-200 rounded w-1/2" />
                    </div>
                  </div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-5" />
                  <div className="flex gap-2">
                    <div className="h-6 w-16 bg-gray-200 rounded-md" />
                    <div className="h-6 w-16 bg-gray-200 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          ) : companies.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 rounded-full bg-[#E9EBFD] flex items-center justify-center mx-auto mb-5">
                <HiOfficeBuilding className="text-[#4640DE] text-3xl" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#25324B] mb-2">No companies found</h3>
              <p className="text-[#7C8493] mb-6">Try adjusting your search or filter criteria.</p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => { setSearch(''); setActiveIndustry('All'); fetchCompanies(); }}
                className="px-6 py-2.5 bg-[#4640DE] text-white rounded-lg font-semibold text-sm hover:bg-[#3730A3] transition-colors"
              >
                Clear Filters
              </motion.button>
            </motion.div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.06}>
              <AnimatePresence mode="popLayout">
                {companies.map((company) => (
                  <StaggerItem key={company.name}>
                    <CompanyCard company={company} />
                  </StaggerItem>
                ))}
              </AnimatePresence>
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-16 bg-[#25324B] overflow-hidden">
        {/* Background triangle pattern */}
        <div className="absolute inset-0 overflow-hidden opacity-[0.04]">
          <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="tri" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,0 80,80 0,80" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#tri)"/>
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal direction="up">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Can&apos;t find the right company?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Browse all available job listings and discover new opportunities.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 bg-[#4640DE] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-[#3730A3] transition-colors"
              >
                Browse All Jobs <HiArrowRight />
              </Link>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

function CompanyCard({ company }: { company: Company }) {
  const color = getCompanyColor(company.name);

  return (
    <motion.div
      layout
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="bg-white rounded-xl border border-[#E4E5E7] p-6 hover:shadow-xl hover:shadow-[#4640DE]/6 transition-shadow duration-300 h-full flex flex-col"
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0 shadow-sm"
          style={{ backgroundColor: color }}
        >
          {company.name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-bold text-[#25324B] truncate">{company.name}</h3>
          <div className="flex items-center gap-3 mt-1 text-xs text-[#7C8493]">
            <span className="flex items-center gap-1">
              <HiBriefcase className="text-[10px]" />
              {company.jobCount} job{company.jobCount !== 1 ? 's' : ''}
            </span>
            <span className="flex items-center gap-1">
              <HiUserGroup className="text-[10px]" />
              {company.totalApplicants} applicant{company.totalApplicants !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-[#7C8493] text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
        {company.description}
      </p>

      {/* Location */}
      <div className="flex items-center gap-1.5 text-xs text-[#515B6F] mb-4">
        <HiLocationMarker className="text-[#7C8493] text-xs" />
        <span className="truncate">{company.locations.join(' · ')}</span>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {company.categories.slice(0, 3).map((cat) => (
          <span key={cat} className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-md ${getCategoryBadge(cat)}`}>
            {cat}
          </span>
        ))}
        {company.categories.length > 3 && (
          <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-md bg-[#F0F0F5] text-[#7C8493]">
            +{company.categories.length - 3}
          </span>
        )}
      </div>

      {/* Action */}
      <Link
        href={`/jobs?search=${encodeURIComponent(company.name)}`}
        className="group flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-[#4640DE] text-[#4640DE] text-sm font-semibold hover:bg-[#4640DE] hover:text-white transition-all duration-200"
      >
        View Jobs
        <HiArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}
