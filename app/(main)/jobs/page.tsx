'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import { HiBriefcase, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ScrollAnimations';
import { PageLoader } from '@/components/ui/LoadingSpinner';
import EmptyState from '@/components/ui/EmptyState';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  category: string;
  jobType: string;
  description: string;
  createdAt: string;
  _count: { applications: number };
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const CATEGORIES = [
  'All',
  'Design',
  'Sales',
  'Marketing',
  'Finance',
  'Technology',
  'Engineering',
  'Business',
  'Human Resources',
];

export default function JobsPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <JobsContent />
    </Suspense>
  );
}

function JobsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);

  // Filter state
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category && category !== 'All') params.set('category', category);
    if (location) params.set('location', location);
    params.set('page', String(page));

    try {
      const res = await fetch(`/api/jobs?${params.toString()}`);
      const data = await res.json();
      setJobs(data.jobs || []);
      setPagination(data.pagination || null);
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [search, category, location, page]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Update URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category && category !== 'All') params.set('category', category);
    if (location) params.set('location', location);
    if (page > 1) params.set('page', String(page));
    router.replace(`/jobs?${params.toString()}`, { scroll: false });
  }, [search, category, location, page, router]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchJobs();
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setLocation('');
    setPage(1);
  };

  const hasActiveFilters = search || (category && category !== 'All') || location;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-[#F8F8FD] py-12 border-b border-gray-100 relative overflow-hidden">
        {/* Diagonal lines pattern */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="diag-jobs" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
                <line x1="0" y1="0" x2="0" y2="40" stroke="#4640DE" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diag-jobs)"/>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up" duration={0.5}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-[#25324B]">
                  Find your <span className="text-[#4640DE]">dream job</span>
                </h1>
                <p className="text-[#515B6F] mt-2">
                  {pagination ? `${pagination.total} jobs available` : 'Search through thousands of jobs'}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <ScrollReveal direction="left" duration={0.5}>
              <div className="sticky top-24 space-y-6">
                {/* Search */}
                <form onSubmit={handleSearch} className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-[#25324B] block mb-2">Search</label>
                    <div className="relative">
                      <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A8ADB7] text-sm" />
                      <input
                        type="text"
                        placeholder="Job title or keyword"
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                        className="w-full pl-10 pr-4 py-2.5 border border-[#D6DDEB] rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none focus:border-[#4640DE] transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-[#25324B] block mb-2">Location</label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A8ADB7] text-sm" />
                      <input
                        type="text"
                        placeholder="City or country"
                        value={location}
                        onChange={(e) => { setLocation(e.target.value); setPage(1); }}
                        className="w-full pl-10 pr-4 py-2.5 border border-[#D6DDEB] rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none focus:border-[#4640DE] transition-colors"
                      />
                    </div>
                  </div>
                </form>

                {/* Category Filter */}
                <div>
                  <label className="text-sm font-semibold text-[#25324B] block mb-3">Category</label>
                  <div className="space-y-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => { setCategory(cat); setPage(1); }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                          category === cat
                            ? 'bg-[#4640DE] text-white font-medium'
                            : 'text-[#515B6F] hover:bg-[#F8F8FD] hover:text-[#25324B]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={clearFilters}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-red-200 text-red-500 rounded-lg text-sm hover:bg-red-50 transition-colors"
                  >
                    <FaTimes className="text-xs" />
                    Clear all filters
                  </motion.button>
                )}
              </div>
            </ScrollReveal>
          </aside>

          {/* Job Results */}
          <main className="flex-1 min-w-0">
            {loading ? (
              <PageLoader />
            ) : jobs.length === 0 ? (
              <EmptyState
                title="No jobs found"
                description="Try adjusting your search or filters to find what you&apos;re looking for."
                icon={<HiBriefcase className="text-2xl text-[#7C8493]" />}
              />
            ) : (
              <>
                {/* Results Header */}
                <div className="flex items-center justify-between mb-6">
                  <p className="text-sm text-[#515B6F]">
                    Showing <span className="font-semibold text-[#25324B]">{jobs.length}</span> of{' '}
                    <span className="font-semibold text-[#25324B]">{pagination?.total || 0}</span> jobs
                  </p>
                  {hasActiveFilters && (
                    <div className="flex items-center gap-2 flex-wrap">
                      {search && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#F8F8FD] text-[#4640DE] text-xs rounded-full font-medium">
                          &ldquo;{search}&rdquo;
                          <button onClick={() => setSearch('')}><FaTimes className="text-[8px]" /></button>
                        </span>
                      )}
                      {category !== 'All' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#F8F8FD] text-[#4640DE] text-xs rounded-full font-medium">
                          {category}
                          <button onClick={() => setCategory('All')}><FaTimes className="text-[8px]" /></button>
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Job Cards */}
                <StaggerContainer className="space-y-4" stagger={0.06}>
                  {jobs.map((job) => (
                    <StaggerItem key={job.id}>
                      <Link href={`/jobs/${job.id}`}>
                        <motion.div
                          whileHover={{ x: 4, transition: { duration: 0.2 } }}
                          className="bg-white border border-[#D6DDEB] rounded-lg p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center gap-4 hover:border-[#4640DE] hover:shadow-lg hover:shadow-[#4640DE]/5 transition-all duration-300"
                        >
                          {/* Company Logo */}
                          <div
                            className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-xl"
                            style={{ backgroundColor: getLogoColor(job.company) }}
                          >
                            {job.company.charAt(0)}
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold text-[#25324B] mb-1">{job.title}</h3>
                            <p className="text-sm text-[#515B6F] mb-2">
                              {job.company}
                              <span className="mx-2 text-[#D6DDEB]">•</span>
                              {job.location}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#E9EBFD] text-[#4640DE]">
                                {job.category}
                              </span>
                              <span className="px-3 py-1 text-xs font-medium rounded-full border border-[#56CDAD] text-[#56CDAD]">
                                {job.jobType}
                              </span>
                            </div>
                          </div>

                          {/* Meta */}
                          <div className="sm:text-right flex-shrink-0">
                            <p className="text-xs text-[#A8ADB7]">{formatDate(job.createdAt)}</p>
                            <p className="text-xs text-[#515B6F] mt-1">
                              {job._count.applications} applicant{job._count.applications !== 1 ? 's' : ''}
                            </p>
                          </div>
                        </motion.div>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerContainer>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page <= 1}
                      className="p-2 rounded-lg border border-[#D6DDEB] text-[#515B6F] hover:border-[#4640DE] hover:text-[#4640DE] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <HiChevronLeft className="text-lg" />
                    </button>
                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                          p === page
                            ? 'bg-[#4640DE] text-white'
                            : 'border border-[#D6DDEB] text-[#515B6F] hover:border-[#4640DE] hover:text-[#4640DE]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                      disabled={page >= pagination.totalPages}
                      className="p-2 rounded-lg border border-[#D6DDEB] text-[#515B6F] hover:border-[#4640DE] hover:text-[#4640DE] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <HiChevronRight className="text-lg" />
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function getLogoColor(company: string): string {
  const colors: Record<string, string> = {
    Revolut: '#191C1F', Dropbox: '#0062FF', Pitch: '#73AF00',
    Blinkist: '#1DAB61', ClassPass: '#F05537', Canva: '#00C4CC',
    GoDaddy: '#1BDBDB', Twitter: '#1DA1F2', Nomad: '#56CDAD',
    Netlify: '#4640DE', Maze: '#4640DE', Terraform: '#7B61FF',
    Udacity: '#26A4FF', Packer: '#FF6550', Webflow: '#4640DE',
  };
  const hash = company.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const fallbacks = ['#4640DE', '#26A4FF', '#56CDAD', '#FF6550', '#FFB836', '#7B61FF'];
  return colors[company] || fallbacks[hash % fallbacks.length];
}
