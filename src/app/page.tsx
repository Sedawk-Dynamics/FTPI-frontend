'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  Award,
  Users,
  CalendarDays,
  BookOpen,
  Shield,
  Heart,
  ArrowRight,
  MapPin,
  Clock,
  ChevronRight,
  Star,
  TrendingUp,
  Sparkles,
  Zap,
  Globe,
  GraduationCap,
  Play,
  CheckCircle2,
} from 'lucide-react';

const stats = [
  { label: 'Registered Members', value: '15,000+', icon: Users, color: 'from-blue-500 to-blue-600' },
  { label: 'Districts Covered', value: '50+', icon: MapPin, color: 'from-emerald-500 to-emerald-600' },
  { label: 'Years of Service', value: '34+', icon: Clock, color: 'from-amber-500 to-amber-600' },
  { label: 'Annual Events', value: '200+', icon: CalendarDays, color: 'from-purple-500 to-purple-600' },
];

const features = [
  {
    icon: Award,
    title: 'Professional Certification',
    description: 'Get officially certified as a recognized tax practitioner with FTPI membership credentials accepted across India.',
    gradient: 'from-amber-50 to-orange-50',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop&q=80',
  },
  {
    icon: Users,
    title: 'Member Network',
    description: 'Connect with 15,000+ tax professionals across India. Build relationships, share knowledge, and grow together.',
    gradient: 'from-blue-50 to-indigo-50',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=250&fit=crop&q=80',
  },
  {
    icon: CalendarDays,
    title: 'Events & Seminars',
    description: 'Access exclusive seminars, workshops, and conferences on latest tax laws, GST updates, and compliance.',
    gradient: 'from-purple-50 to-pink-50',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=250&fit=crop&q=80',
  },
  {
    icon: BookOpen,
    title: 'Resources & Downloads',
    description: 'Get access to comprehensive tax guides, templates, circulars, and research papers curated by experts.',
    gradient: 'from-emerald-50 to-teal-50',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop&q=80',
  },
  {
    icon: Shield,
    title: 'Tax Advisory',
    description: 'Receive expert advisory support on complex tax matters, representation before authorities, and legal guidance.',
    gradient: 'from-sky-50 to-cyan-50',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=250&fit=crop&q=80',
  },
  {
    icon: Heart,
    title: 'Welfare Fund',
    description: 'Benefit from our member welfare fund providing financial assistance during emergencies and medical needs.',
    gradient: 'from-rose-50 to-red-50',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=250&fit=crop&q=80',
  },
];

const latestNews = [
  {
    id: 1,
    title: 'New GST Return Filing Deadlines Announced for FY 2025-26',
    excerpt: 'The government has released updated guidelines for GST return filing deadlines applicable from April 2025.',
    date: '10 Apr 2026',
    category: 'GST Updates',
    color: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'FTPI Annual Conference 2026 - Registration Now Open',
    excerpt: 'Register now for the biggest tax practitioners conference of the year, featuring sessions by leading tax experts.',
    date: '08 Apr 2026',
    category: 'Events',
    color: 'bg-purple-500',
    image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&h=400&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'Income Tax Act Amendments: Key Changes for Practitioners',
    excerpt: 'A comprehensive overview of recent amendments to the Income Tax Act affecting tax practitioners and their clients.',
    date: '05 Apr 2026',
    category: 'Tax Updates',
    color: 'bg-emerald-500',
    image: 'https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?w=600&h=400&fit=crop&q=80',
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: 'GST Compliance Workshop',
    date: '25 Apr 2026',
    time: '10:00 AM - 4:00 PM',
    venue: 'FTPI Conference Hall, Ahmedabad',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'Annual General Meeting 2026',
    date: '15 May 2026',
    time: '11:00 AM - 2:00 PM',
    venue: 'Grand Hotel, Mumbai',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'Direct Tax Seminar Series',
    date: '01 Jun 2026',
    time: '9:30 AM - 5:00 PM',
    venue: 'Tax Bhavan, Delhi',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=300&fit=crop&q=80',
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="gradient-hero relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gold-400/10 rounded-full blur-[120px] animate-float" />
          <div className="absolute top-1/2 -right-20 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[100px] animate-float-delay" />
          <div className="absolute -bottom-32 left-1/3 w-[350px] h-[350px] bg-navy-400/15 rounded-full blur-[80px] animate-pulse-glow" />
        </div>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(212,168,67,0.3) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="container-section relative py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in border border-white/10">
                <Star className="w-4 h-4 text-gold-400" />
                <span className="text-sm text-gray-200">Established 1990 | Trusted by 15,000+ Professionals</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-slide-up">
                Federation of Tax{' '}
                <span className="text-gradient">Practitioners</span>{' '}
                India
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl animate-slide-up-delay-1">
                India&apos;s premier professional body for tax practitioners. Join our network of certified
                professionals and advance your career with professional recognition and exclusive member benefits.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up-delay-2">
                <Link
                  href="/register"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-gold-400 to-gold-500 text-navy-900 font-semibold rounded-xl hover:from-gold-300 hover:to-gold-400 transition-all duration-300 shadow-lg hover:shadow-gold-400/30 hover:shadow-2xl hover:-translate-y-0.5"
                >
                  Apply for Membership
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/30 transition-all duration-300 backdrop-blur-sm"
                >
                  <Play className="w-5 h-5" />
                  Learn More
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex items-center gap-6 mt-10 animate-fade-in-delay-2">
                {['Govt. Recognized', 'Pan-India Network', 'Since 1990'].map((badge) => (
                  <div key={badge} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-gold-400" />
                    <span className="text-xs text-gray-400 font-medium">{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Hero Image Collage */}
            <div className="hidden lg:block animate-scale-in">
              <div className="relative">
                {/* Main image */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/30 border border-white/10">
                  <Image
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=450&fit=crop&q=80"
                    alt="Tax professionals collaborating"
                    width={600}
                    height={450}
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="glass rounded-xl p-3 flex items-center gap-3">
                      <div className="w-10 h-10 bg-gold-400 rounded-lg flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5 text-navy-900" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">Trusted by Professionals</p>
                        <p className="text-gray-300 text-xs">15,000+ members across India</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating small image top-right */}
                <div className="absolute -top-6 -right-6 w-32 h-32 rounded-xl overflow-hidden shadow-xl border-2 border-white/20 animate-float z-10">
                  <Image
                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200&h=200&fit=crop&q=80"
                    alt="Financial documents"
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating small image bottom-left */}
                <div className="absolute -bottom-4 -left-6 w-36 h-28 rounded-xl overflow-hidden shadow-xl border-2 border-white/20 animate-float-delay z-10">
                  <Image
                    src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=250&h=200&fit=crop&q=80"
                    alt="Conference meeting"
                    width={250}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Decorative circle */}
                <div className="absolute -top-8 -left-8 w-20 h-20 bg-gold-400/20 rounded-full blur-md animate-pulse-glow" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 33.3C672 36.7 768 43.3 864 45C960 46.7 1056 43.3 1152 38.3C1248 33.3 1344 26.7 1392 23.3L1440 20V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#f9fafb" />
          </svg>
        </div>
      </section>

      {/* ═══════════════ STATS ═══════════════ */}
      <section className="bg-gray-50 -mt-1">
        <div className="container-section py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="relative bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-slide-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold text-navy-800 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ ABOUT ═══════════════ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-right">
              <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                <TrendingUp className="w-4 h-4" />
                About FTPI
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-6 leading-tight">
                Empowering Tax Professionals{' '}
                <span className="text-gradient">Since 1990</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The Federation of Tax Practitioners India (FTPI) is a premier professional body dedicated to
                the advancement of tax practitioners across the nation. With over three decades of service,
                we have been at the forefront of advocating for the rights and interests of tax professionals.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our mission is to foster professional excellence, provide continuing education, and create a
                strong network of tax practitioners who uphold the highest standards of ethical practice.
              </p>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-navy-700 font-semibold hover:text-navy-900 transition-colors"
              >
                Learn More About Us
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* About image grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 animate-slide-up">
                    <Image
                      src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop&q=80"
                      alt="Professional team meeting"
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 animate-slide-up-delay-1">
                    <Image
                      src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop&q=80"
                      alt="Tax documents and calculator"
                      width={400}
                      height={250}
                      className="w-full h-36 object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 animate-slide-up-delay-2">
                    <Image
                      src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=250&fit=crop&q=80"
                      alt="Office collaboration"
                      width={400}
                      height={250}
                      className="w-full h-36 object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 animate-slide-up-delay-3">
                    <Image
                      src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop&q=80"
                      alt="Seminar presentation"
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
              {/* Experience badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-navy-800 to-navy-900 text-white px-6 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-scale-in z-10">
                <div className="w-12 h-12 bg-gold-400 rounded-lg flex items-center justify-center">
                  <span className="text-navy-900 font-bold text-lg">34+</span>
                </div>
                <div>
                  <p className="font-bold text-sm">Years of Excellence</p>
                  <p className="text-xs text-gray-400">Serving Tax Professionals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURES ═══════════════ */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container-section">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Award className="w-4 h-4" />
              Why Join FTPI
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              Member Benefits & Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              FTPI membership opens doors to a comprehensive range of professional services and benefits
              designed to support your career growth.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={`group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Feature image */}
                <div className="h-40 overflow-hidden relative">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={400}
                    height={250}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${feature.gradient} opacity-40`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                </div>
                <div className="p-6 -mt-8 relative">
                  <div className={`w-14 h-14 ${feature.iconBg} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300 border-4 border-white`}>
                    <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ NEWS ═══════════════ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-section">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-700 px-4 py-1.5 rounded-full text-sm font-medium mb-3">
                <BookOpen className="w-4 h-4" />
                Stay Informed
              </div>
              <h2 className="text-3xl font-bold text-navy-900">Latest News</h2>
            </div>
            <Link
              href="/news"
              className="hidden sm:inline-flex items-center gap-1 text-navy-700 font-semibold hover:text-navy-900 transition-colors group"
            >
              View All <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {latestNews.map((news, i) => (
              <article
                key={news.id}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="h-52 relative overflow-hidden">
                  <Image
                    src={news.image}
                    alt={news.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs font-semibold text-white ${news.color} px-3 py-1 rounded-full shadow-lg`}>
                      {news.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs text-white/80 bg-black/30 backdrop-blur-sm px-2 py-1 rounded">{news.date}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-navy-900 mb-2 line-clamp-2 group-hover:text-navy-700 transition-colors">{news.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{news.excerpt}</p>
                  <Link
                    href="/news"
                    className="inline-flex items-center gap-1 text-sm text-navy-700 font-semibold mt-4 hover:text-navy-900 group/link"
                  >
                    Read More <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link href="/news" className="link-primary inline-flex items-center gap-1">
              View All News <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ EVENTS ═══════════════ */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container-section">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-700 px-4 py-1.5 rounded-full text-sm font-medium mb-3">
                <CalendarDays className="w-4 h-4" />
                Mark Your Calendar
              </div>
              <h2 className="text-3xl font-bold text-navy-900">Upcoming Events</h2>
            </div>
            <Link
              href="/events"
              className="hidden sm:inline-flex items-center gap-1 text-navy-700 font-semibold hover:text-navy-900 transition-colors group"
            >
              View All <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, i) => (
              <div
                key={event.id}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Event image */}
                <div className="h-44 relative overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/30 to-transparent" />
                  {/* Date overlay badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-2 text-center shadow-lg min-w-[56px]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-navy-500 block">{event.date.split(' ')[1]}</span>
                    <span className="text-xl font-bold text-navy-900 block leading-none">{event.date.split(' ')[0]}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-16">
                    <h3 className="font-bold text-white text-lg leading-tight">{event.title}</h3>
                  </div>
                </div>
                <div className="p-5">
                  <div className="space-y-2.5">
                    <div className="text-sm text-gray-600 flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-navy-50 rounded-lg flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4 text-navy-500" />
                      </div>
                      {event.time}
                    </div>
                    <div className="text-sm text-gray-600 flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-navy-50 rounded-lg flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4 text-navy-500" />
                      </div>
                      {event.venue}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="relative overflow-hidden">
        <div className="gradient-hero relative">
          {/* CTA background image */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=600&fit=crop&q=60"
              alt="Modern office"
              width={1920}
              height={600}
              className="w-full h-full object-cover opacity-15"
            />
          </div>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gold-400/10 rounded-full blur-[80px] animate-pulse-glow" />
            <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-blue-400/10 rounded-full blur-[60px] animate-float" />
          </div>

          <div className="container-section py-20 lg:py-24 text-center relative">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10 animate-fade-in">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span className="text-sm text-gray-300">Join 15,000+ Tax Professionals</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 animate-slide-up">Join FTPI Today</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10 animate-slide-up-delay-1">
              Become a part of India&apos;s largest community of tax practitioners. Get certified, connect with
              peers, and take your professional career to the next level.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up-delay-2">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-gold-400 to-gold-500 text-navy-900 font-semibold rounded-xl hover:from-gold-300 hover:to-gold-400 transition-all duration-300 shadow-lg hover:shadow-gold-400/30 hover:shadow-2xl hover:-translate-y-0.5"
              >
                Apply for Membership
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-10 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
