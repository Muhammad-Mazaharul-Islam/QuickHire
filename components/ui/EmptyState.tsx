'use client';

import { HiSearch } from 'react-icons/hi';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export default function EmptyState({ title, description, icon }: EmptyStateProps) {
  return (
    <div className="text-center py-16 px-4">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F8F8FD] rounded-full mb-4">
        {icon || <HiSearch className="text-2xl text-[#7C8493]" />}
      </div>
      <h3 className="text-lg font-semibold text-[#25324B] mb-2">{title}</h3>
      <p className="text-[#515B6F] text-sm max-w-md mx-auto">{description}</p>
    </div>
  );
}
