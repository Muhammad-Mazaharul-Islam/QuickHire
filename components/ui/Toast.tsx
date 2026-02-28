'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { HiCheckCircle, HiXCircle, HiX } from 'react-icons/hi';
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type, onClose, duration = 4000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-lg shadow-xl ${
          type === 'success'
            ? 'bg-[#D4F6E4] text-[#0BA02C] border border-[#0BA02C]/20'
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}
      >
        {type === 'success' ? (
          <HiCheckCircle className="text-xl flex-shrink-0" />
        ) : (
          <HiXCircle className="text-xl flex-shrink-0" />
        )}
        <p className="text-sm font-medium">{message}</p>
        <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100 transition-opacity">
          <HiX className="text-base" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
