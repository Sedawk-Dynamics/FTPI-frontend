'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop&q=60"
          alt="Background"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
          priority
        />
      </div>

      {/* Dark overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900/95 via-navy-800/90 to-navy-950/95" />

      {/* Animated gradient layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900/50 via-transparent to-navy-950/50 animate-gradient" style={{ backgroundSize: '200% 200%' }} />

      {/* Decorative floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-gold-400/15 rounded-full blur-[100px] animate-float" />
        <div className="absolute top-1/3 -right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-[80px] animate-float-delay" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-navy-400/15 rounded-full blur-[90px] animate-float" />
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-gold-300/8 rounded-full blur-[60px] animate-pulse-glow" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Top decorative line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-60" />

      {/* Logo */}
      <Link href="/" className="relative flex items-center gap-3 mb-8 group animate-fade-in">
        <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-500 rounded-xl flex items-center justify-center shadow-lg shadow-gold-400/20 group-hover:shadow-gold-400/40 transition-shadow duration-300">
          <span className="text-navy-900 font-bold text-xl">F</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-wide">FTPI</h1>
          <p className="text-xs text-gray-400">Federation of Tax Practitioners India</p>
        </div>
      </Link>

      {/* Form card */}
      <div className="w-full max-w-md relative animate-scale-in">
        {children}
      </div>

      {/* Footer */}
      <p className="relative text-sm text-gray-500 mt-8 animate-fade-in-delay-2">
        &copy; {new Date().getFullYear()} FTPI. All rights reserved.
      </p>
    </div>
  );
}
