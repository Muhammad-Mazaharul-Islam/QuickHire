'use client';

import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { HiMenu, HiX, HiLogout, HiUserCircle } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function Header() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // Listen for auth state changes (login/signup/logout from other components)
  useEffect(() => {
    const onFocus = () => fetchUser();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [fetchUser]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      router.push('/');
      router.refresh();
    } catch {
      // ignore
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className={`bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-gray-200 shadow-sm' : 'border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="w-8 h-8 bg-[#4640DE] rounded-full flex items-center justify-center"
            >
              <span className="text-white font-bold text-lg">Q</span>
            </motion.div>
            <span className="text-xl font-bold text-gray-900 group-hover:text-[#4640DE] transition-colors duration-300">QuickHire</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/jobs" className="relative text-gray-700 hover:text-[#4640DE] transition-colors duration-300 py-1 group">
              Find Jobs
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4640DE] group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/companies" className="relative text-gray-700 hover:text-[#4640DE] transition-colors duration-300 py-1 group">
              Browse Companies
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4640DE] group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <div className="flex items-center gap-2 text-sm text-[#25324B]">
                  <HiUserCircle className="text-[#4640DE] text-xl" />
                  <span className="font-medium max-w-[120px] truncate">{user.name}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex items-center gap-1.5 text-gray-600 hover:text-red-500 transition-colors duration-300 px-3 py-2 text-sm disabled:opacity-50"
                >
                  <HiLogout />
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </motion.button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-[#4640DE] transition-colors duration-300 px-4 py-2">
                  Login
                </Link>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/signup"
                    className="bg-[#4640DE] text-white px-6 py-2 rounded-md hover:bg-[#3730A3] transition-colors duration-300 inline-block"
                  >
                    Sign Up
                  </Link>
                </motion.div>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-3">
                <Link
                  href="/jobs"
                  className="block text-gray-700 hover:text-[#4640DE] transition-colors duration-300 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Find Jobs
                </Link>
                <Link
                  href="/companies"
                  className="block text-gray-700 hover:text-[#4640DE] transition-colors duration-300 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Browse Companies
                </Link>
                {user ? (
                  <>
                    <div className="flex items-center gap-2 py-2 text-sm text-[#25324B]">
                      <HiUserCircle className="text-[#4640DE] text-xl" />
                      <span className="font-medium">{user.name}</span>
                      <span className="text-xs text-[#A8ADB7]">({user.email})</span>
                    </div>
                    <button
                      onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                      className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors duration-300 py-2 w-full"
                    >
                      <HiLogout /> Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="block text-gray-700 hover:text-[#4640DE] transition-colors duration-300 py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      className="block bg-[#4640DE] text-white px-6 py-2 rounded-md hover:bg-[#3730A3] transition-colors duration-300 text-center"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
