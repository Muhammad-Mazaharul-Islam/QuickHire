'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiLocationMarker, HiBriefcase, HiClock, HiUserGroup } from 'react-icons/hi';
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
  description: string;
  createdAt: string;
  _count: { applications: number };
}

export default function JobDetailPage() {
  const params = useParams();
  const jobId = params.id as string;

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Application form state
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    resumeLink: '',
    coverNote: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const fetchJob = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/jobs/${jobId}`);
      if (!res.ok) {
        setNotFound(true);
        return;
      }
      const data = await res.json();
      setJob(data);
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    fetchJob();
  }, [fetchJob]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.resumeLink.trim()) {
      newErrors.resumeLink = 'Resume link is required';
    } else {
      try {
        new URL(formData.resumeLink);
      } catch {
        newErrors.resumeLink = 'Please enter a valid URL';
      }
    }
    if (!formData.coverNote.trim() || formData.coverNote.trim().length < 10) {
      newErrors.coverNote = 'Cover note must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, jobId: Number(jobId) }),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ message: data.error || 'Failed to submit application', type: 'error' });
        return;
      }
      setToast({ message: 'Application submitted successfully!', type: 'success' });
      setFormData({ name: '', email: '', resumeLink: '', coverNote: '' });
      setShowForm(false);
      fetchJob(); // Refresh to update applicant count
    } catch {
      setToast({ message: 'Something went wrong. Please try again.', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <PageLoader />;

  if (notFound || !job) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold text-[#25324B] mb-2">Job not found</h1>
        <p className="text-[#515B6F] mb-6">The job you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Link href="/jobs" className="text-[#4640DE] font-semibold hover:underline flex items-center gap-2">
          <HiArrowLeft /> Back to all jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-[#F8F8FD] py-10 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" duration={0.4}>
            <Link href="/jobs" className="inline-flex items-center gap-2 text-[#515B6F] hover:text-[#4640DE] text-sm mb-6 transition-colors">
              <HiArrowLeft /> Back to jobs
            </Link>
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              {/* Company Logo */}
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-2xl flex-shrink-0"
                style={{ backgroundColor: getLogoColor(job.company) }}
              >
                {job.company.charAt(0)}
              </div>
              <div className="flex-1">
                <h1 className="font-display text-2xl md:text-3xl font-bold text-[#25324B] mb-2">
                  {job.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-[#515B6F]">
                  <span className="flex items-center gap-1.5">
                    <HiBriefcase className="text-[#4640DE]" /> {job.company}
                  </span>
                  <span className="text-[#D6DDEB]">•</span>
                  <span className="flex items-center gap-1.5">
                    <HiLocationMarker className="text-[#4640DE]" /> {job.location}
                  </span>
                  <span className="text-[#D6DDEB]">•</span>
                  <span className="flex items-center gap-1.5">
                    <HiClock className="text-[#4640DE]" /> {job.jobType}
                  </span>
                </div>
              </div>
              {/* Apply Button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowForm(true)}
                className="bg-[#4640DE] text-white px-8 py-3 rounded-lg font-semibold text-sm hover:bg-[#3730A3] transition-colors"
              >
                Apply Now
              </motion.button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <ScrollReveal direction="up" duration={0.5}>
              <div className="prose prose-sm max-w-none">
                <h2 className="font-display text-xl font-bold text-[#25324B] mb-4">Job Description</h2>
                <div className="text-[#515B6F] leading-relaxed whitespace-pre-line">
                  {job.description}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <ScrollReveal direction="right" duration={0.5}>
              {/* About this role */}
              <div className="bg-white border border-[#E4E5E7] rounded-xl p-6">
                <h3 className="font-display text-lg font-bold text-[#25324B] mb-5">About this role</h3>
                <div className="border-t border-[#E4E5E7]"></div>
                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#515B6F]">Apply before</span>
                    <span className="text-[#25324B] font-semibold">
                      {new Date(new Date(job.createdAt).getTime() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#515B6F]">Job posted</span>
                    <span className="text-[#25324B] font-semibold">
                      {new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#515B6F]">Job type</span>
                    <span className="text-[#25324B] font-semibold">{job.jobType}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#515B6F]">Category</span>
                    <span className="text-[#25324B] font-semibold">{job.category}</span>
                  </div>
                </div>
              </div>

              {/* Applicants */}
              <div className="bg-white border border-[#E4E5E7] rounded-xl p-6 mt-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#E9EBFD] rounded-xl flex items-center justify-center">
                    <HiUserGroup className="text-[#4640DE] text-xl" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#25324B] leading-tight">{job._count.applications}</p>
                    <p className="text-sm text-[#515B6F]">Applicants</p>
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white border border-[#E4E5E7] rounded-xl p-6 mt-5">
                <h3 className="font-display text-lg font-bold text-[#25324B] mb-4">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/jobs?category=${encodeURIComponent(job.category)}`}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${getCategoryBadge(job.category)}`}
                  >
                    {job.category}
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </div>

      {/* Apply Now Form Modal */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setShowForm(false); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl w-full max-w-lg p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-bold text-[#25324B]">
                Apply for {job.title}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-[#A8ADB7] hover:text-[#25324B] transition-colors text-xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-[#25324B] mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className={`w-full px-4 py-2.5 border rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none transition-colors ${
                    errors.name ? 'border-red-400 focus:border-red-500' : 'border-[#D6DDEB] focus:border-[#4640DE]'
                  }`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-[#25324B] mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-2.5 border rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none transition-colors ${
                    errors.email ? 'border-red-400 focus:border-red-500' : 'border-[#D6DDEB] focus:border-[#4640DE]'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Resume Link */}
              <div>
                <label className="block text-sm font-medium text-[#25324B] mb-1.5">
                  Resume Link (URL) <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  value={formData.resumeLink}
                  onChange={(e) => setFormData({ ...formData, resumeLink: e.target.value })}
                  placeholder="https://drive.google.com/your-resume"
                  className={`w-full px-4 py-2.5 border rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none transition-colors ${
                    errors.resumeLink ? 'border-red-400 focus:border-red-500' : 'border-[#D6DDEB] focus:border-[#4640DE]'
                  }`}
                />
                {errors.resumeLink && <p className="text-red-500 text-xs mt-1">{errors.resumeLink}</p>}
              </div>

              {/* Cover Note */}
              <div>
                <label className="block text-sm font-medium text-[#25324B] mb-1.5">
                  Cover Note <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.coverNote}
                  onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                  placeholder="Tell us why you're a great fit for this role..."
                  rows={4}
                  className={`w-full px-4 py-2.5 border rounded-lg text-sm text-[#25324B] placeholder:text-[#A8ADB7] outline-none transition-colors resize-none ${
                    errors.coverNote ? 'border-red-400 focus:border-red-500' : 'border-[#D6DDEB] focus:border-[#4640DE]'
                  }`}
                />
                {errors.coverNote && <p className="text-red-500 text-xs mt-1">{errors.coverNote}</p>}
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: submitting ? 1 : 1.02 }}
                whileTap={{ scale: submitting ? 1 : 0.98 }}
                className="w-full bg-[#4640DE] text-white py-3 rounded-lg font-semibold text-sm hover:bg-[#3730A3] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

function getLogoColor(company: string): string {
  const colors: Record<string, string> = {
    Revolut: '#191C1F', Dropbox: '#0062FF', Pitch: '#73AF00',
    Blinkist: '#1DAB61', ClassPass: '#F05537', Canva: '#00C4CC',
    GoDaddy: '#1BDBDB', Twitter: '#1DA1F2',
  };
  const hash = company.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const fallbacks = ['#4640DE', '#26A4FF', '#56CDAD', '#FF6550', '#FFB836', '#7B61FF'];
  return colors[company] || fallbacks[hash % fallbacks.length];
}

function getCategoryBadge(category: string): string {
  const styles: Record<string, string> = {
    'Marketing': 'bg-[#FFF0E6] text-[#FFB836] hover:bg-[#FFB836] hover:text-white',
    'Design': 'bg-[#E9EBFD] text-[#4640DE] hover:bg-[#4640DE] hover:text-white',
    'Business': 'bg-[#E9EBFD] text-[#4640DE] hover:bg-[#4640DE] hover:text-white',
    'Technology': 'bg-[#FFE9E7] text-[#FF6550] hover:bg-[#FF6550] hover:text-white',
    'Engineering': 'bg-[#EDFAF6] text-[#56CDAD] hover:bg-[#56CDAD] hover:text-white',
    'Sales': 'bg-[#FFE9E7] text-[#FF6550] hover:bg-[#FF6550] hover:text-white',
    'Finance': 'bg-[#E9EBFD] text-[#4640DE] hover:bg-[#4640DE] hover:text-white',
    'Human Resources': 'bg-[#FFF0E6] text-[#FFB836] hover:bg-[#FFB836] hover:text-white',
  };
  return styles[category] || 'bg-[#E9EBFD] text-[#4640DE] hover:bg-[#4640DE] hover:text-white';
}
