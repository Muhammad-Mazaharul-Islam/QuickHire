'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import CategoryCard from '@/components/CategoryCard';
import JobCard from '@/components/JobCard';
import LatestJobCard from '@/components/LatestJobCard';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ScrollAnimations';
import { 
  HiPencil, 
  HiChartBar, 
  HiSpeakerphone, 
  HiCurrencyDollar, 
  HiDesktopComputer, 
  HiCode, 
  HiBriefcase, 
  HiUserGroup 
} from 'react-icons/hi';
import { FaSearch, FaMapMarkerAlt, FaChevronDown } from 'react-icons/fa';

interface JobData {
  id: number;
  title: string;
  company: string;
  location: string;
  jobType: string;
  category: string;
  description: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [featuredJobs, setFeaturedJobs] = useState<JobData[]>([]);
  const [latestJobs, setLatestJobs] = useState<JobData[]>([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    async function fetchJobs() {
      try {
        const res = await fetch('/api/jobs?limit=16');
        if (res.ok) {
          const data = await res.json();
          const allJobs: JobData[] = data.jobs || [];
          // First 8 as featured, next 8 as latest
          setFeaturedJobs(allJobs.slice(0, 8));
          setLatestJobs(allJobs.slice(8, 16));
        }
      } catch {
        // silently fail — sections will be empty
      } finally {
        setJobsLoading(false);
      }
    }

    async function fetchCategoryCounts() {
      try {
        const res = await fetch('/api/categories');
        if (res.ok) {
          const data = await res.json();
          setCategoryCounts(data.categories || {});
        }
      } catch {
        // silently fail — counts will show 0
      }
    }

    fetchJobs();
    fetchCategoryCounts();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to jobs page with search params
    window.location.href = `/jobs?search=${searchQuery}&location=${location}`;
  };

  const categories = [
    { name: 'Design', icon: HiPencil, href: '/jobs?category=Design' },
    { name: 'Sales', icon: HiChartBar, href: '/jobs?category=Sales' },
    { name: 'Marketing', icon: HiSpeakerphone, href: '/jobs?category=Marketing' },
    { name: 'Finance', icon: HiCurrencyDollar, href: '/jobs?category=Finance' },
    { name: 'Technology', icon: HiDesktopComputer, href: '/jobs?category=Technology' },
    { name: 'Engineering', icon: HiCode, href: '/jobs?category=Engineering' },
    { name: 'Business', icon: HiBriefcase, href: '/jobs?category=Business' },
    { name: 'Human Resources', icon: HiUserGroup, href: '/jobs?category=Human Resources' },
  ].map(cat => ({ ...cat, jobCount: categoryCounts[cat.name] || 0 }));

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFF] py-16 md:py-24 overflow-hidden">
        {/* 3D wireframe rectangular prisms — sparse, positioned on right side */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg
            className="absolute top-0 right-0 w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 800"
            preserveAspectRatio="xMaxYMid slice"
            fill="none"
          >
            {/* All shapes use light gray-purple thin strokes */}

            {/* === Box 1: Top-center large box === */}
            <g stroke="#B8B6E0" strokeWidth="1" opacity="0.45">
              {/* Front face */}
              <path d="M680,40 L940,40 L940,200 L680,200 Z"/>
              {/* Top face (perspective) */}
              <path d="M680,40 L740,0 L1000,0 L940,40"/>
              {/* Right face (perspective) */}
              <path d="M940,40 L1000,0 L1000,160 L940,200"/>
            </g>

            {/* === Box 2: Top-right large box === */}
            <g stroke="#B8B6E0" strokeWidth="1" opacity="0.4">
              {/* Front face */}
              <path d="M1060,20 L1320,20 L1320,210 L1060,210 Z"/>
              {/* Top face */}
              <path d="M1060,20 L1120,-20 L1380,-20 L1320,20"/>
              {/* Right face */}
              <path d="M1320,20 L1380,-20 L1380,170 L1320,210"/>
            </g>

            {/* === Box 3: Mid-right tall narrow box === */}
            <g stroke="#C0BEE8" strokeWidth="0.9" opacity="0.38">
              {/* Front face */}
              <path d="M1100,240 L1280,240 L1280,460 L1100,460 Z"/>
              {/* Top face */}
              <path d="M1100,240 L1150,205 L1330,205 L1280,240"/>
              {/* Right face */}
              <path d="M1280,240 L1330,205 L1330,425 L1280,460"/>
            </g>

            {/* === Box 4: Center-right medium box === */}
            <g stroke="#B8B6E0" strokeWidth="1" opacity="0.35">
              {/* Front face */}
              <path d="M820,280 L1060,280 L1060,430 L820,430 Z"/>
              {/* Top face */}
              <path d="M820,280 L870,248 L1110,248 L1060,280"/>
              {/* Right face */}
              <path d="M1060,280 L1110,248 L1110,398 L1060,430"/>
            </g>

            {/* === Box 5: Bottom-right large box === */}
            <g stroke="#C5C3EC" strokeWidth="0.9" opacity="0.35">
              {/* Front face */}
              <path d="M1020,500 L1320,500 L1320,700 L1020,700 Z"/>
              {/* Top face */}
              <path d="M1020,500 L1075,462 L1375,462 L1320,500"/>
              {/* Right face */}
              <path d="M1320,500 L1375,462 L1375,660 L1320,700"/>
            </g>

            {/* === Box 6: Bottom-center smaller box === */}
            <g stroke="#C0BEE8" strokeWidth="0.8" opacity="0.3">
              {/* Front face */}
              <path d="M750,520 L960,520 L960,660 L750,660 Z"/>
              {/* Top face */}
              <path d="M750,520 L798,490 L1008,490 L960,520"/>
              {/* Right face */}
              <path d="M960,520 L1008,490 L1008,630 L960,660"/>
            </g>

            {/* === Box 7: Far top-right small accent === */}
            <g stroke="#CDCBF0" strokeWidth="0.7" opacity="0.3">
              <path d="M1340,80 L1440,80 L1440,180 L1340,180 Z"/>
              <path d="M1340,80 L1370,58 L1470,58 L1440,80"/>
              <path d="M1440,80 L1470,58 L1470,158 L1440,180"/>
            </g>

            {/* === Box 8: Mid-left partial (peeking from behind content) === */}
            <g stroke="#D0CEF2" strokeWidth="0.7" opacity="0.2">
              <path d="M580,120 L720,120 L720,260 L580,260 Z"/>
              <path d="M580,120 L615,95 L755,95 L720,120"/>
              <path d="M720,120 L755,95 L755,235 L720,260"/>
            </g>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <ScrollReveal direction="up" duration={0.7}>
              <div className="max-w-xl">
                <motion.h1
                  className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-[#25324B] mb-6 leading-[1.1]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  Discover<br />
                  more than<br />
                  <span className="text-[#26A4FF] relative inline-block mt-2">
                    5000+ Jobs
                    <motion.svg
                      className="absolute -bottom-3 left-0 w-full h-4"
                      viewBox="0 0 400 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.8, duration: 0.8 }}
                    >
                      <motion.path
                        d="M2 12C120 5 280 0 398 12"
                        stroke="#26A4FF"
                        strokeWidth="5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.8, duration: 0.8, ease: 'easeInOut' }}
                      />
                    </motion.svg>
                  </span>
                </motion.h1>
                <motion.p
                  className="text-[#515B6F] text-base md:text-lg mb-10 leading-relaxed max-w-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  Great platform for the job seeker that searching for new career heights and passionate about startups.
                </motion.p>

                {/* Search Bar */}
                <motion.form
                  onSubmit={handleSearch}
                  className="bg-white border border-[#E4E5E7] shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex items-stretch mb-6 max-w-[540px]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  {/* Job title input with its own border */}
                  <div className="flex items-center gap-2.5 px-4 py-3.5 border border-[#D6DDEB] rounded-[3px] m-1.5 focus-within:border-[#4640DE] transition-colors bg-white min-w-0 w-[44%]">
                    <FaSearch className="text-[#A8ADB7] flex-shrink-0 text-[13px]" />
                    <input
                      type="text"
                      placeholder="Job title or keyword"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 outline-none text-[#25324B] text-sm placeholder:text-[#A8ADB7] bg-transparent min-w-0"
                    />
                  </div>
                  {/* Location input — no border */}
                  <div className="flex items-center gap-2.5 px-4 py-3.5 min-w-0 flex-1">
                    <FaMapMarkerAlt className="text-[#A8ADB7] flex-shrink-0 text-[13px]" />
                    <input
                      type="text"
                      placeholder="Florence, Italy"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="flex-1 outline-none text-[#25324B] text-sm placeholder:text-[#A8ADB7] bg-transparent min-w-0"
                    />
                    <FaChevronDown className="text-[#A8ADB7] flex-shrink-0 text-[10px]" />
                  </div>
                  {/* Search button */}
                  <motion.button
                    type="submit"
                    className="bg-[#4640DE] text-white px-7 my-1.5 mr-1.5 rounded-[3px] hover:bg-[#3730A3] transition-colors whitespace-nowrap font-semibold text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Search my job
                  </motion.button>
                </motion.form>

                <motion.p
                  className="text-sm text-[#515B6F]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  Popular: <span className="text-[#25324B] font-medium">UI Designer, UX Researcher, Android, Admin</span>
                </motion.p>
              </div>
            </ScrollReveal>

            {/* Right Image */}
            <ScrollReveal direction="right" delay={0.3} duration={0.8}>
              <div className="relative hidden md:flex justify-center items-end">
                <div className="relative w-full max-w-[560px]">
                  <Image 
                    src="/Header_Guy.png"
                    alt="Job seeker"
                    width={560}
                    height={620}
                    priority
                    className="relative z-10 w-full h-auto object-contain"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-16 bg-white border-y border-gray-100 relative overflow-hidden">
        {/* Subtle dotted pattern */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots-companies" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#4640DE"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots-companies)"/>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up" delay={0}>
            <h2 className="text-center text-gray-500 mb-8 text-sm">Companies we helped grow</h2>
          </ScrollReveal>
          {/* Infinite scrolling carousel */}
          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
            <motion.div
              className="flex gap-16 items-center w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            >
              {[
                { name: 'Vodafone', color: '#E60000' },
                { name: 'Intel', color: '#0071C5' },
                { name: 'Tesla', color: '#CC0000' },
                { name: 'AMD', color: '#ED1C24' },
                { name: 'Talkit', color: '#7B61FF' },
                { name: 'Stripe', color: '#635BFF' },
                { name: 'Spotify', color: '#1DB954' },
                { name: 'Slack', color: '#4A154B' },
                { name: 'Dropbox', color: '#0061FF' },
                { name: 'Airbnb', color: '#FF5A5F' },
                { name: 'Netflix', color: '#E50914' },
                { name: 'GitHub', color: '#24292E' },
                { name: 'Figma', color: '#F24E1E' },
                { name: 'Notion', color: '#000000' },
                { name: 'Vercel', color: '#000000' },
                { name: 'Canva', color: '#00C4CC' },
                // Duplicate for seamless loop
                { name: 'Vodafone', color: '#E60000' },
                { name: 'Intel', color: '#0071C5' },
                { name: 'Tesla', color: '#CC0000' },
                { name: 'AMD', color: '#ED1C24' },
                { name: 'Talkit', color: '#7B61FF' },
                { name: 'Stripe', color: '#635BFF' },
                { name: 'Spotify', color: '#1DB954' },
                { name: 'Slack', color: '#4A154B' },
                { name: 'Dropbox', color: '#0061FF' },
                { name: 'Airbnb', color: '#FF5A5F' },
                { name: 'Netflix', color: '#E50914' },
                { name: 'GitHub', color: '#24292E' },
                { name: 'Figma', color: '#F24E1E' },
                { name: 'Notion', color: '#000000' },
                { name: 'Vercel', color: '#000000' },
                { name: 'Canva', color: '#00C4CC' },
              ].map((company, i) => (
                <span
                  key={`${company.name}-${i}`}
                  className="text-2xl font-bold whitespace-nowrap cursor-default select-none"
                  style={{ color: company.color }}
                >
                  {company.name}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore by Category */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Hexagonal pattern */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg className="absolute inset-0 w-full h-full opacity-[0.015]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hex-cats" x="0" y="0" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
                <path d="M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100" fill="none" stroke="#4640DE" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-cats)"/>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up">
            <div className="flex justify-between items-center mb-12">
              <h2 className="font-display text-3xl font-bold text-gray-900">
                Explore by <span className="text-[#4640DE]">category</span>
              </h2>
              <Link href="/jobs" className="text-[#4640DE] hover:underline flex items-center gap-2 group">
                Show all jobs <motion.span className="inline-block" whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>→</motion.span>
              </Link>
            </div>
          </ScrollReveal>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.08}>
            {categories.map((category) => (
              <StaggerItem key={category.name}>
                <CategoryCard {...category} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section - Start Posting Jobs */}
      <section className="relative py-20 bg-[#4640DE] overflow-hidden">
        {/* Decorative Pattern Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-1/2 h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
            <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="cta-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="60" stroke="white" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cta-pattern)"/>
            </svg>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <ScrollReveal direction="left" duration={0.7}>
              <div className="text-white">
                <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  Start posting jobs today
                </h2>
                <p className="text-lg mb-8 text-white/90">
                  Start posting jobs for only $10.
                </p>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link 
                    href="/admin" 
                    className="inline-block bg-white text-[#4640DE] px-8 py-4 rounded-md font-bold hover:bg-gray-50 transition-colors"
                  >
                    Sign Up For Free
                  </Link>
                </motion.div>
              </div>
            </ScrollReveal>

            {/* Right Content - Dashboard Preview */}
            <ScrollReveal direction="right" delay={0.2} duration={0.8}>
              <div className="hidden md:block">
                <div className="relative">
                  {/* Dashboard Preview Image */}
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.02, rotate: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Image
                      src="/CTA_Dashboard.png"
                      alt="Dashboard Preview"
                      width={600}
                      height={450}
                      className="w-full h-auto rounded-lg shadow-2xl"
                      priority
                    />
                  </motion.div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#56CDAD] rounded-full opacity-20 blur-2xl"></div>
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#26A4FF] rounded-full opacity-20 blur-2xl"></div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-20 bg-[#F8F8FD] relative overflow-hidden">
        {/* Cross pattern */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg className="absolute inset-0 w-full h-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cross-feat" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M20 16V24M16 20H24" stroke="#4640DE" strokeWidth="0.8" strokeLinecap="round"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cross-feat)"/>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up">
            <div className="flex justify-between items-center mb-12">
              <h2 className="font-display text-3xl font-bold text-gray-900">
                Featured <span className="text-[#4640DE]">jobs</span>
              </h2>
              <Link href="/jobs" className="text-[#4640DE] hover:underline flex items-center gap-2 group">
                Show all jobs <motion.span className="inline-block" whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>→</motion.span>
              </Link>
            </div>
          </ScrollReveal>
          {jobsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white border border-[#D6DDEB] rounded-lg p-6 animate-pulse">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-14 h-14 rounded-xl bg-gray-200"></div>
                    <div className="w-16 h-6 rounded bg-gray-200"></div>
                  </div>
                  <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                  <div className="flex gap-2 mt-auto">
                    <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
                    <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : featuredJobs.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.08}>
              {featuredJobs.map((job) => (
                <StaggerItem key={job.id}>
                  <JobCard {...job} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="text-center py-12 text-[#515B6F]">
              <p className="text-lg mb-4">No featured jobs yet.</p>
              <Link href="/jobs" className="text-[#4640DE] hover:underline font-semibold">Browse all jobs →</Link>
            </div>
          )}
        </div>
      </section>

      {/* Latest Jobs */}
      <section className="py-20 bg-[#F8F8FD] relative overflow-hidden">
        {/* 3D wireframe rectangular prisms */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg
            className="absolute top-0 left-0 w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 700"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Top-left box */}
            <g stroke="#B8B6E0" strokeWidth="0.9" opacity="0.3">
              <path d="M-20,60 L180,60 L180,200 L-20,200 Z"/>
              <path d="M-20,60 L20,30 L220,30 L180,60"/>
              <path d="M180,60 L220,30 L220,170 L180,200"/>
            </g>
            {/* Top-right box */}
            <g stroke="#C0BEE8" strokeWidth="0.8" opacity="0.25">
              <path d="M1200,20 L1400,20 L1400,160 L1200,160 Z"/>
              <path d="M1200,20 L1240,-10 L1440,-10 L1400,20"/>
              <path d="M1400,20 L1440,-10 L1440,130 L1400,160"/>
            </g>
            {/* Mid-left small box */}
            <g stroke="#CDCBF0" strokeWidth="0.7" opacity="0.22">
              <path d="M60,320 L220,320 L220,430 L60,430 Z"/>
              <path d="M60,320 L95,295 L255,295 L220,320"/>
              <path d="M220,320 L255,295 L255,405 L220,430"/>
            </g>
            {/* Bottom-right box */}
            <g stroke="#B8B6E0" strokeWidth="0.9" opacity="0.28">
              <path d="M1100,450 L1350,450 L1350,620 L1100,620 Z"/>
              <path d="M1100,450 L1145,418 L1395,418 L1350,450"/>
              <path d="M1350,450 L1395,418 L1395,588 L1350,620"/>
            </g>
            {/* Bottom-left accent */}
            <g stroke="#C5C3EC" strokeWidth="0.7" opacity="0.2">
              <path d="M-40,530 L120,530 L120,650 L-40,650 Z"/>
              <path d="M-40,530 L-5,505 L155,505 L120,530"/>
              <path d="M120,530 L155,505 L155,625 L120,650"/>
            </g>
            {/* Center-right small box */}
            <g stroke="#D0CEF2" strokeWidth="0.6" opacity="0.18">
              <path d="M1260,250 L1400,250 L1400,360 L1260,360 Z"/>
              <path d="M1260,250 L1290,228 L1430,228 L1400,250"/>
              <path d="M1400,250 L1430,228 L1430,338 L1400,360"/>
            </g>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up">
            <div className="flex justify-between items-center mb-12">
              <h2 className="font-display text-3xl font-bold text-[#25324B]">
                Latest <span className="text-[#4640DE]">jobs open</span>
              </h2>
              <Link href="/jobs" className="text-[#4640DE] font-semibold hover:underline flex items-center gap-1 group">
                Show all jobs <motion.span className="inline-block text-lg" whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>→</motion.span>
              </Link>
            </div>
          </ScrollReveal>
          {jobsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white border border-[#D6DDEB] rounded-lg p-6 animate-pulse flex items-center gap-5">
                  <div className="w-16 h-16 rounded-xl bg-gray-200 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
                    <div className="flex gap-2">
                      <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
                      <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : latestJobs.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" stagger={0.08}>
              {latestJobs.map((job) => (
                <StaggerItem key={job.id}>
                  <LatestJobCard {...job} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : null}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#4640DE] to-[#6366F1] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up" duration={0.6}>
            <h2 className="font-display text-4xl font-bold text-white mb-4">
              Start posting jobs today
            </h2>
            <p className="text-white/90 mb-8 text-lg">
              Start posting jobs for only $10.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
              <Link
                href="/admin"
                className="inline-block bg-white text-[#4640DE] px-8 py-3 rounded-md hover:bg-gray-100 transition-colors font-semibold"
              >
                Sign Up For Free
              </Link>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

