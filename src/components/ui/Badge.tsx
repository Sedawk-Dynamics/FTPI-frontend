'use client';

import React from 'react';
import { cn, getStatusColor } from '@/lib/utils';
import { MembershipStatus } from '@/types';

interface BadgeProps {
  status: MembershipStatus;
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({ status, size = 'md', className }: BadgeProps) {
  const colors = getStatusColor(status);

  return (
    <span
      className={cn(
        'inline-flex items-center font-semibold rounded-full',
        colors.bg,
        colors.text,
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        className
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full mr-1.5', colors.dot)} />
      {status}
    </span>
  );
}
