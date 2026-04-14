'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube, ArrowUpRight, Heart } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Membership', href: '/dashboard/membership' },
    { label: 'News & Updates', href: '/news' },
    { label: 'Events', href: '/events' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const services = [
    'Professional Certification',
    'Tax Advisory Services',
    'Continuing Education',
    'Legal Assistance',
    'Welfare Fund',
    'Library Resources',
  ];

  const socials = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-navy-900 to-navy-950 text-white overflow-hidden">
      {/* Top decorative border */}
      <div className="h-1 bg-gradient-to-r from-navy-800 via-gold-400 to-navy-800" />

      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold-400/5 rounded-full blur-[100px]" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-navy-400/10 rounded-full blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-gradient-to-br from-gold-400 to-gold-500 rounded-xl flex items-center justify-center shadow-lg shadow-gold-400/20">
                <span className="text-navy-900 font-bold text-lg">F</span>
              </div>
              <div>
                <h3 className="font-bold text-lg tracking-wide">FTPI</h3>
                <p className="text-xs text-gray-400">Federation of Tax Practitioners India</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Empowering tax professionals across India with knowledge, networking, and
              professional development since 1990.
            </p>
            <div className="flex gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 bg-white/5 hover:bg-gold-400 border border-white/10 hover:border-gold-400 text-gray-400 hover:text-navy-900 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-gold-400/20"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-5 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gold-400 rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group text-sm text-gray-400 hover:text-gold-400 transition-colors flex items-center gap-1"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-5 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gold-400 rounded-full" />
              Member Services
            </h4>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item} className="text-sm text-gray-400 flex items-center gap-2">
                  <span className="w-1 h-1 bg-gold-400/60 rounded-full shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gold-400 rounded-full" />
              Contact Info
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center shrink-0 group-hover:border-gold-400/30 transition-colors">
                  <MapPin className="w-4 h-4 text-gold-400" />
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  123 Tax House, MG Road,<br />
                  Ahmedabad, Gujarat - 380001
                </p>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center shrink-0 group-hover:border-gold-400/30 transition-colors">
                  <Phone className="w-4 h-4 text-gold-400" />
                </div>
                <a href="tel:+917926581234" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">
                  +91 79 2658 1234
                </a>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center shrink-0 group-hover:border-gold-400/30 transition-colors">
                  <Mail className="w-4 h-4 text-gold-400" />
                </div>
                <a href="mailto:info@ftpi.org.in" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">
                  info@ftpi.org.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            &copy; {new Date().getFullYear()} FTPI. Made with
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 inline" />
            in India
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-gray-500 hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-gray-500 hover:text-gold-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
