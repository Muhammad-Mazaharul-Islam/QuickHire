'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiTrash, HiEye, HiRefresh, HiChevronDown, HiLogout, HiBriefcase, HiUserGroup, HiCollection, HiTrendingUp, HiLocationMarker, HiClock, HiExternalLink, HiShieldCheck } from 'react-icons/hi';
import { ScrollReveal } from '@/components/ScrollAnimations';
import { PageLoader } from '@/components/ui/LoadingSpinner';
import Toast from '@/components/ui/Toast';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  category: string;
  jobType: string;
  createdAt: string;
  _count: { applications: number };
}

interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

const CATEGORIES = [
  'Design', 'Sales', 'Marketing', 'Finance', 'Technology',
  'Engineering', 'Business', 'Human Resource',
];

const JOB_TYPES = ['Full-Time', 'Part-Time', 'Remote', 'Internship', 'Contract'];

export default function AdminPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [expandedJobId, setExpandedJobId] = useState<number | null>(null);
  const [applicants, setApplicants] = useState<Record<number, { id: number; name: string; email: string; resumeLink: string; coverNote: string; createdAt: string }[]>>({});
  const [loadingApplicants, setLoadingApplicants] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    title: '', company: '', location: '', category: CATEGORIES[0],
    jobType: JOB_TYPES[0], description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Check auth on mount
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch('/api/auth/me');
        if (!res.ok) {
          router.push('/login?redirect=/admin');
          return;
        }
        const data = await res.json();
        if (data.user?.role !== 'admin') {
          setAccessDenied(true);
          setAuthChecking(false);
          return;
        }
        setAdmin(data.user);
        setAuthChecking(false);
      } catch {
        router.push('/login?redirect=/admin');
      }
    }
    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };
  const fetchJobs = useCallback(async () => {
    try {
      const res = await fetch('/api/jobs?limit=100');
      const data = await res.json();
      setJobs(data.jobs || []);
    } catch {
      setToast({ message: 'Failed to fetch jobs', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, []);

  // Only fetch jobs after auth is confirmed
  useEffect(() => {
    if (!authChecking && admin) fetchJobs();
  }, [authChecking, admin, fetchJobs]);

  const fetchApplicants = async (jobId: number) => {
    if (expandedJobId === jobId) {
      setExpandedJobId(null);
      return;
    }
    setLoadingApplicants(jobId);
    try {
      const res = await fetch(`/api/jobs/${jobId}/applications`);
      const data = await res.json();
      setApplicants((prev) => ({ ...prev, [jobId]: data }));
      setExpandedJobId(jobId);
    } catch {
      setToast({ message: 'Failed to fetch applicants', type: 'error' });
    } finally {
      setLoadingApplicants(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        setToast({ message: data.error || 'Failed to delete', type: 'error' });
        return;
      }
      setJobs((prev) => prev.filter((j) => j.id !== id));
      if (expandedJobId === id) setExpandedJobId(null);
      setToast({ message: 'Job deleted successfully', type: 'success' });
    } catch {
      setToast({ message: 'Something went wrong', type: 'error' });
    } finally {
      setDeletingId(null);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim() || formData.title.trim().length < 3) newErrors.title = 'Title must be at least 3 characters';
    if (!formData.company.trim() || formData.company.trim().length < 2) newErrors.company = 'Company must be at least 2 characters';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.description.trim() || formData.description.trim().length < 20) newErrors.description = 'Description must be at least 20 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ message: data.error || 'Failed to create job', type: 'error' });
        return;
      }
      setToast({ message: 'Job created successfully!', type: 'success' });
      setFormData({ title: '', company: '', location: '', category: CATEGORIES[0], jobType: JOB_TYPES[0], description: '' });
      setShowCreateForm(false);
      fetchJobs();
    } catch {
      setToast({ message: 'Something went wrong', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  if (authChecking || loading) return <PageLoader />;

  if (accessDenied) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v.01M12 9v2m0 8a8 8 0 100-16 8 8 0 000 16z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-[#25324B] mb-2">Access Denied</h1>
        <p className="text-[#515B6F] mb-6 text-center max-w-md">
          You don&apos;t have admin privileges. Please log in with an admin account to access this page.
        </p>
        <div className="flex gap-4">
          <Link href="/" className="px-5 py-2.5 rounded-lg border border-[#D6DDEB] text-[#515B6F] hover:bg-gray-50 text-sm font-medium transition-colors">
            Go Home
          </Link>
          <Link href="/login?redirect=/admin" className="px-5 py-2.5 bg-[#4640DE] text-white rounded-lg font-semibold text-sm hover:bg-[#3730A3] transition-colors">
            Log in as Admin
          </Link>
        </div>
      </div>
    );
  }

  // Computed stats
  const totalApplicants = jobs.reduce((sum, j) => sum + j._count.applications, 0);
  const categoryCount = new Set(jobs.map((j) => j.category)).size;
  const recentJobs = [...jobs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="bg-[#F8F8FD] min-h-screen">
      {/* Top Bar */}
      <div className="bg-white border-b border-[#E4E5E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#4640DE] flex items-center justify-center">
              <HiShieldCheck className="text-white text-lg" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-[#25324B] leading-tight">QuickHire Admin</h1>
              <p className="text-xs text-[#7C8493]">Management Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm text-[#515B6F]">
              <div className="w-8 h-8 rounded-full bg-[#E9EBFD] flex items-center justify-center">
                <span className="text-[#4640DE] font-semibold text-xs">{admin?.name?.charAt(0)?.toUpperCase()}</span>
              </div>
              <span className="font-medium text-[#25324B]">{admin?.name}</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[#7C8493] hover:text-red-500 hover:bg-red-50 text-sm transition-colors"
              title="Logout"
            >
              <HiLogout className="text-base" />
              <span className="hidden sm:inline">Logout</span>
            </motion.button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <ScrollReveal direction="up" duration={0.4}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <motion.div whileHover={{ y: -2 }} className="bg-white rounded-xl border border-[#E4E5E7] p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#4640DE]/5 rounded-bl-[40px]"></div>
              <div className="w-10 h-10 rounded-lg bg-[#E9EBFD] flex items-center justify-center mb-3">
                <HiBriefcase className="text-[#4640DE] text-lg" />
              </div>
              <p className="text-2xl font-bold text-[#25324B]">{jobs.length}</p>
              <p className="text-xs text-[#7C8493] mt-0.5">Total Jobs</p>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} className="bg-white rounded-xl border border-[#E4E5E7] p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#56CDAD]/5 rounded-bl-[40px]"></div>
              <div className="w-10 h-10 rounded-lg bg-[#EDFAF6] flex items-center justify-center mb-3">
                <HiUserGroup className="text-[#56CDAD] text-lg" />
              </div>
              <p className="text-2xl font-bold text-[#25324B]">{totalApplicants}</p>
              <p className="text-xs text-[#7C8493] mt-0.5">Total Applicants</p>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} className="bg-white rounded-xl border border-[#E4E5E7] p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#26A4FF]/5 rounded-bl-[40px]"></div>
              <div className="w-10 h-10 rounded-lg bg-[#E8F4FF] flex items-center justify-center mb-3">
                <HiCollection className="text-[#26A4FF] text-lg" />
              </div>
              <p className="text-2xl font-bold text-[#25324B]">{categoryCount}</p>
              <p className="text-xs text-[#7C8493] mt-0.5">Categories</p>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} className="bg-white rounded-xl border border-[#E4E5E7] p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#FFB836]/5 rounded-bl-[40px]"></div>
              <div className="w-10 h-10 rounded-lg bg-[#FFF6E6] flex items-center justify-center mb-3">
                <HiTrendingUp className="text-[#FFB836] text-lg" />
              </div>
              <p className="text-2xl font-bold text-[#25324B]">
                {jobs.length > 0 ? (totalApplicants / jobs.length).toFixed(1) : '0'}
              </p>
              <p className="text-xs text-[#7C8493] mt-0.5">Avg. Applicants/Job</p>
            </motion.div>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content — Job Listings */}
          <div className="lg:col-span-2">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold text-[#25324B]">Job Listings</h2>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setLoading(true); fetchJobs(); }}
                  className="p-2 rounded-lg border border-[#E4E5E7] text-[#7C8493] hover:text-[#4640DE] hover:border-[#4640DE]/30 transition-colors"
                  title="Refresh"
                >
                  <HiRefresh className="text-base" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowCreateForm(!showCreateForm)}
                  className="flex items-center gap-1.5 bg-[#4640DE] text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-[#3730A3] transition-colors"
                >
                  <HiPlus className="text-base" /> New Job
                </motion.button>
              </div>
            </div>

            {/* Create Form */}
            <AnimatePresence>
              {showCreateForm && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mb-6"
                >
                  <div className="bg-white border border-[#E4E5E7] rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-display text-base font-bold text-[#25324B]">Create New Job</h3>
                      <button onClick={() => setShowCreateForm(false)} className="text-[#A8ADB7] hover:text-[#25324B] transition-colors text-lg">
                        &times;
                      </button>
                    </div>
                    <form onSubmit={handleCreate} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#515B6F] mb-1.5 uppercase tracking-wider">Job Title</label>
                          <input
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            placeholder="e.g. Senior UI Designer"
                            className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none transition-colors ${errors.title ? 'border-red-400 bg-red-50/50' : 'border-[#D6DDEB] focus:border-[#4640DE] focus:ring-2 focus:ring-[#4640DE]/10'}`}
                          />
                          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#515B6F] mb-1.5 uppercase tracking-wider">Company</label>
                          <input
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="e.g. Dropbox"
                            className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none transition-colors ${errors.company ? 'border-red-400 bg-red-50/50' : 'border-[#D6DDEB] focus:border-[#4640DE] focus:ring-2 focus:ring-[#4640DE]/10'}`}
                          />
                          {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#515B6F] mb-1.5 uppercase tracking-wider">Location</label>
                          <input
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            placeholder="e.g. San Francisco, USA"
                            className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none transition-colors ${errors.location ? 'border-red-400 bg-red-50/50' : 'border-[#D6DDEB] focus:border-[#4640DE] focus:ring-2 focus:ring-[#4640DE]/10'}`}
                          />
                          {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#515B6F] mb-1.5 uppercase tracking-wider">Category</label>
                          <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-3.5 py-2.5 border border-[#D6DDEB] rounded-lg text-sm text-[#25324B] outline-none focus:border-[#4640DE] focus:ring-2 focus:ring-[#4640DE]/10 transition-colors bg-white"
                          >
                            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-[#515B6F] mb-1.5 uppercase tracking-wider">Job Type</label>
                          <div className="flex flex-wrap gap-2">
                            {JOB_TYPES.map((t) => (
                              <button
                                key={t}
                                type="button"
                                onClick={() => setFormData({ ...formData, jobType: t })}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                  formData.jobType === t
                                    ? 'bg-[#4640DE] text-white shadow-sm'
                                    : 'bg-[#F8F8FD] text-[#515B6F] border border-[#E4E5E7] hover:border-[#4640DE]/40'
                                }`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#515B6F] mb-1.5 uppercase tracking-wider">Description</label>
                        <textarea
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          placeholder="Describe the job role, responsibilities, and requirements..."
                          rows={4}
                          className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none transition-colors resize-none ${errors.description ? 'border-red-400 bg-red-50/50' : 'border-[#D6DDEB] focus:border-[#4640DE] focus:ring-2 focus:ring-[#4640DE]/10'}`}
                        />
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                      </div>
                      <div className="flex gap-3 justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => setShowCreateForm(false)}
                          className="px-5 py-2.5 text-sm font-medium text-[#515B6F] border border-[#D6DDEB] rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                        <motion.button
                          type="submit"
                          disabled={submitting}
                          whileHover={{ scale: submitting ? 1 : 1.02 }}
                          whileTap={{ scale: submitting ? 1 : 0.98 }}
                          className="px-6 py-2.5 bg-[#4640DE] text-white rounded-lg font-semibold text-sm hover:bg-[#3730A3] transition-colors disabled:opacity-60"
                        >
                          {submitting ? (
                            <span className="flex items-center gap-2">
                              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                              </svg>
                              Creating...
                            </span>
                          ) : 'Create Job'}
                        </motion.button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Jobs List */}
            {jobs.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E4E5E7] p-12 text-center">
                <div className="w-16 h-16 bg-[#E9EBFD] rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiBriefcase className="text-[#4640DE] text-2xl" />
                </div>
                <h3 className="font-display font-bold text-[#25324B] mb-2">No jobs yet</h3>
                <p className="text-[#7C8493] text-sm mb-5">Create your first job listing to get started.</p>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowCreateForm(true)}
                  className="inline-flex items-center gap-2 bg-[#4640DE] text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#3730A3] transition-colors"
                >
                  <HiPlus /> Create Job
                </motion.button>
              </div>
            ) : (
              <div className="space-y-3">
                {jobs.map((job, i) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.3 }}
                  >
                    <div className={`bg-white rounded-xl border transition-all ${
                      expandedJobId === job.id ? 'border-[#4640DE]/30 shadow-md shadow-[#4640DE]/5' : 'border-[#E4E5E7] hover:border-[#D6DDEB] hover:shadow-sm'
                    }`}>
                      {/* Job Row */}
                      <div className="p-4 sm:p-5">
                        <div className="flex items-start gap-4">
                          {/* Company Logo */}
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                            style={{ backgroundColor: getCompanyColor(job.company) }}
                          >
                            {job.company.charAt(0)}
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <Link href={`/jobs/${job.id}`} className="font-semibold text-[#25324B] hover:text-[#4640DE] text-sm transition-colors">
                                  {job.title}
                                </Link>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-[#7C8493]">
                                  <span className="flex items-center gap-1">
                                    <HiBriefcase className="text-[10px]" /> {job.company}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <HiLocationMarker className="text-[10px]" /> {job.location}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <HiClock className="text-[10px]" /> {new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                  </span>
                                </div>
                              </div>
                              {/* Actions */}
                              <div className="flex items-center gap-1 flex-shrink-0">
                                <Link
                                  href={`/jobs/${job.id}`}
                                  className="p-2 rounded-lg text-[#7C8493] hover:text-[#4640DE] hover:bg-[#E9EBFD] transition-colors"
                                  title="View job"
                                >
                                  <HiExternalLink className="text-sm" />
                                </Link>
                                <button
                                  onClick={() => handleDelete(job.id)}
                                  disabled={deletingId === job.id}
                                  className="p-2 rounded-lg text-[#7C8493] hover:text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50"
                                  title="Delete job"
                                >
                                  {deletingId === job.id ? (
                                    <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                  ) : <HiTrash className="text-sm" />}
                                </button>
                              </div>
                            </div>

                            {/* Tags & Applicants */}
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex flex-wrap gap-2">
                                <span className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-md ${getJobTypeBadge(job.jobType)}`}>
                                  {job.jobType}
                                </span>
                                <span className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-md ${getCategoryBadge(job.category)}`}>
                                  {job.category}
                                </span>
                              </div>
                              <button
                                onClick={() => fetchApplicants(job.id)}
                                className={`flex items-center gap-1.5 text-xs font-semibold rounded-lg px-3 py-1.5 transition-colors ${
                                  expandedJobId === job.id
                                    ? 'bg-[#4640DE] text-white'
                                    : 'bg-[#F8F8FD] text-[#515B6F] hover:bg-[#E9EBFD] hover:text-[#4640DE]'
                                }`}
                              >
                                <HiUserGroup className="text-xs" />
                                {job._count.applications} applicant{job._count.applications !== 1 ? 's' : ''}
                                {loadingApplicants === job.id ? (
                                  <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                  </svg>
                                ) : (
                                  <HiChevronDown className={`transition-transform text-xs ${expandedJobId === job.id ? 'rotate-180' : ''}`} />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Applicants Drawer */}
                      <AnimatePresence>
                        {expandedJobId === job.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-[#E4E5E7] px-5 py-4 bg-[#FAFAFF] rounded-b-xl">
                              {(applicants[job.id] || []).length === 0 ? (
                                <div className="text-center py-6">
                                  <div className="w-10 h-10 bg-[#E9EBFD] rounded-full flex items-center justify-center mx-auto mb-2">
                                    <HiUserGroup className="text-[#4640DE]" />
                                  </div>
                                  <p className="text-sm text-[#7C8493]">No applicants yet</p>
                                </div>
                              ) : (
                                <div className="space-y-2.5">
                                  <p className="text-xs font-semibold text-[#7C8493] uppercase tracking-wider mb-3">
                                    {applicants[job.id].length} Applicant{applicants[job.id].length !== 1 ? 's' : ''}
                                  </p>
                                  {applicants[job.id].map((app) => (
                                    <div key={app.id} className="bg-white rounded-lg border border-[#E4E5E7] p-4 hover:shadow-sm transition-shadow">
                                      <div className="flex items-start gap-3">
                                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4640DE] to-[#26A4FF] flex items-center justify-center flex-shrink-0">
                                          <span className="text-white font-semibold text-xs">{app.name.charAt(0).toUpperCase()}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                          <div className="flex items-start justify-between gap-2">
                                            <div>
                                              <p className="font-semibold text-[#25324B] text-sm">{app.name}</p>
                                              <p className="text-xs text-[#7C8493]">{app.email}</p>
                                            </div>
                                            <div className="flex items-center gap-2 flex-shrink-0">
                                              <a
                                                href={app.resumeLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#E9EBFD] text-[#4640DE] text-xs font-medium hover:bg-[#4640DE] hover:text-white transition-colors"
                                              >
                                                Resume <HiExternalLink className="text-[10px]" />
                                              </a>
                                              <span className="text-[10px] text-[#A8ADB7]">
                                                {new Date(app.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                              </span>
                                            </div>
                                          </div>
                                          {app.coverNote && (
                                            <p className="text-[#515B6F] mt-2 text-xs leading-relaxed bg-[#F8F8FD] p-3 rounded-lg">
                                              {app.coverNote}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <ScrollReveal direction="right" delay={0.1} duration={0.4}>
              <div className="bg-white rounded-xl border border-[#E4E5E7] p-5">
                <h3 className="font-display text-sm font-bold text-[#25324B] mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <motion.button
                    whileHover={{ x: 2 }}
                    onClick={() => setShowCreateForm(true)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-[#F8F8FD] transition-colors text-left group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#E9EBFD] flex items-center justify-center group-hover:bg-[#4640DE] transition-colors">
                      <HiPlus className="text-[#4640DE] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#25324B]">Post a Job</p>
                      <p className="text-xs text-[#7C8493]">Create a new listing</p>
                    </div>
                  </motion.button>
                  <motion.button
                    whileHover={{ x: 2 }}
                    onClick={() => { setLoading(true); fetchJobs(); }}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-[#F8F8FD] transition-colors text-left group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EDFAF6] flex items-center justify-center group-hover:bg-[#56CDAD] transition-colors">
                      <HiRefresh className="text-[#56CDAD] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#25324B]">Refresh Data</p>
                      <p className="text-xs text-[#7C8493]">Sync latest updates</p>
                    </div>
                  </motion.button>
                  <Link href="/jobs" className="block">
                    <motion.div
                      whileHover={{ x: 2 }}
                      className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-[#F8F8FD] transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#E8F4FF] flex items-center justify-center group-hover:bg-[#26A4FF] transition-colors">
                        <HiEye className="text-[#26A4FF] group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#25324B]">View Public Page</p>
                        <p className="text-xs text-[#7C8493]">See the job board</p>
                      </div>
                    </motion.div>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Recent Activity */}
            <ScrollReveal direction="right" delay={0.2} duration={0.4}>
              <div className="bg-white rounded-xl border border-[#E4E5E7] p-5">
                <h3 className="font-display text-sm font-bold text-[#25324B] mb-4">Recently Added</h3>
                {recentJobs.length === 0 ? (
                  <p className="text-xs text-[#7C8493]">No jobs to show</p>
                ) : (
                  <div className="space-y-3">
                    {recentJobs.map((job) => (
                      <Link key={job.id} href={`/jobs/${job.id}`} className="group block">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                            style={{ backgroundColor: getCompanyColor(job.company) }}
                          >
                            {job.company.charAt(0)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-[#25324B] truncate group-hover:text-[#4640DE] transition-colors">{job.title}</p>
                            <p className="text-xs text-[#7C8493] truncate">{job.company}</p>
                          </div>
                          <span className="text-[10px] text-[#A8ADB7] flex-shrink-0">
                            {new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* Category Breakdown */}
            <ScrollReveal direction="right" delay={0.3} duration={0.4}>
              <div className="bg-white rounded-xl border border-[#E4E5E7] p-5">
                <h3 className="font-display text-sm font-bold text-[#25324B] mb-4">Jobs by Category</h3>
                <div className="space-y-2.5">
                  {Object.entries(
                    jobs.reduce<Record<string, number>>((acc, j) => {
                      acc[j.category] = (acc[j.category] || 0) + 1;
                      return acc;
                    }, {})
                  )
                    .sort(([, a], [, b]) => b - a)
                    .map(([cat, count]) => (
                      <div key={cat} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getCategoryDot(cat)}`}></div>
                          <span className="text-sm text-[#515B6F]">{cat}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 bg-[#F0F0F5] rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#4640DE]"
                              style={{ width: `${(count / jobs.length) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-semibold text-[#25324B] w-5 text-right">{count}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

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

function getJobTypeBadge(type: string): string {
  const styles: Record<string, string> = {
    'Full-Time': 'bg-[#E9EBFD] text-[#4640DE]',
    'Part-Time': 'bg-[#FFF6E6] text-[#FFB836]',
    'Remote': 'bg-[#EDFAF6] text-[#56CDAD]',
    'Internship': 'bg-[#E8F4FF] text-[#26A4FF]',
    'Contract': 'bg-[#FFE9E7] text-[#FF6550]',
  };
  return styles[type] || 'bg-[#F0F0F5] text-[#515B6F]';
}

function getCategoryBadge(category: string): string {
  const styles: Record<string, string> = {
    'Marketing': 'bg-[#FFF6E6] text-[#FFB836]',
    'Design': 'bg-[#EDFAF6] text-[#56CDAD]',
    'Technology': 'bg-[#FFE9E7] text-[#FF6550]',
    'Engineering': 'bg-[#E8F4FF] text-[#26A4FF]',
    'Sales': 'bg-[#FFE9E7] text-[#FF6550]',
    'Finance': 'bg-[#E9EBFD] text-[#4640DE]',
    'Business': 'bg-[#E9EBFD] text-[#4640DE]',
    'Human Resource': 'bg-[#FFF6E6] text-[#FFB836]',
  };
  return styles[category] || 'bg-[#F0F0F5] text-[#515B6F]';
}

function getCategoryDot(category: string): string {
  const dots: Record<string, string> = {
    'Marketing': 'bg-[#FFB836]',
    'Design': 'bg-[#56CDAD]',
    'Technology': 'bg-[#FF6550]',
    'Engineering': 'bg-[#26A4FF]',
    'Sales': 'bg-[#FF6550]',
    'Finance': 'bg-[#4640DE]',
    'Business': 'bg-[#4640DE]',
    'Human Resource': 'bg-[#FFB836]',
  };
  return dots[category] || 'bg-[#A8ADB7]';
}
