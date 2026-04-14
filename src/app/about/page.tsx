'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Target, Eye, Award, Users, BookOpen, Scale, Heart, Shield, ChevronRight, Star } from 'lucide-react';

const objectives = [
  {
    icon: Award,
    title: 'Professional Standards',
    description: 'Upholding and promoting the highest standards of professional conduct among tax practitioners.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop&q=80',
  },
  {
    icon: BookOpen,
    title: 'Continuing Education',
    description: 'Providing regular training, workshops, and seminars on evolving tax laws and regulations.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=300&h=200&fit=crop&q=80',
  },
  {
    icon: Scale,
    title: 'Advocacy & Representation',
    description: 'Representing the interests of tax practitioners before government and regulatory authorities.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=300&h=200&fit=crop&q=80',
  },
  {
    icon: Users,
    title: 'Networking',
    description: 'Building a strong professional community for knowledge sharing and mutual support.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&h=200&fit=crop&q=80',
  },
  {
    icon: Heart,
    title: 'Welfare Programs',
    description: 'Providing financial assistance and welfare support to members and their families in times of need.',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=300&h=200&fit=crop&q=80',
  },
  {
    icon: Shield,
    title: 'Legal Support',
    description: 'Offering legal guidance and assistance to members on professional matters and disputes.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=300&h=200&fit=crop&q=80',
  },
];

const milestones = [
  { year: '1990', title: 'Foundation', description: 'FTPI established with 50 founding members in Gujarat.' },
  { year: '2000', title: 'National Expansion', description: 'Expanded operations to 10 states with 2,000+ members.' },
  { year: '2010', title: 'Digital Transformation', description: 'Launched online member portal and digital services.' },
  { year: '2017', title: 'GST Era', description: 'Played key role in training practitioners for GST implementation.' },
  { year: '2020', title: 'Virtual Programs', description: 'Successfully transitioned to virtual seminars reaching 10,000+ practitioners.' },
  { year: '2024', title: 'Growing Strong', description: '15,000+ members across 50+ districts with comprehensive digital platform.' },
];

const leaders = [
  {
    name: 'Shri Rajesh Patel',
    title: 'President',
    initials: 'RP',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&q=80',
  },
  {
    name: 'Smt. Meena Sharma',
    title: 'Vice President',
    initials: 'MS',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&q=80',
  },
  {
    name: 'Shri Amit Kumar',
    title: 'Secretary General',
    initials: 'AK',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=80',
  },
  {
    name: 'Shri Vikram Singh',
    title: 'Treasurer',
    initials: 'VS',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&q=80',
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        {/* Hero with background image */}
        <div className="gradient-hero py-24 relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=500&fit=crop&q=60"
              alt="About FTPI"
              width={1920}
              height={500}
              className="w-full h-full object-cover opacity-15"
              priority
            />
          </div>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-gold-400/10 rounded-full blur-[100px] animate-float" />
            <div className="absolute top-1/2 -right-10 w-64 h-64 bg-blue-400/10 rounded-full blur-[80px] animate-float-delay" />
          </div>
          <div className="container-section text-center relative">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10 animate-fade-in">
              <Star className="w-4 h-4 text-gold-400" />
              <span className="text-sm text-gray-300">Since 1990</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 animate-slide-up">
              About FTPI
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto animate-slide-up-delay-1">
              Dedicated to the advancement and welfare of tax practitioners across India since 1990.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <section className="py-16 lg:py-20">
          <div className="container-section">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 animate-slide-up">
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop&q=80"
                    alt="Our Mission"
                    width={600}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <div className="w-14 h-14 bg-navy-800 rounded-xl flex items-center justify-center shadow-lg">
                      <Target className="w-7 h-7 text-gold-400" />
                    </div>
                  </div>
                </div>
                <div className="p-6 pt-3">
                  <h2 className="text-2xl font-bold text-navy-900 mb-4">Our Mission</h2>
                  <p className="text-gray-600 leading-relaxed">
                    To empower tax practitioners across India by providing professional recognition,
                    continuing education, and a supportive community that upholds the highest standards
                    of ethical practice. We strive to be the bridge between tax professionals and
                    regulatory authorities, ensuring that the voice of practitioners is heard in
                    policy-making processes.
                  </p>
                </div>
              </div>
              <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 animate-slide-up-delay-1">
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=300&fit=crop&q=80"
                    alt="Our Vision"
                    width={600}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Eye className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 pt-3">
                  <h2 className="text-2xl font-bold text-navy-900 mb-4">Our Vision</h2>
                  <p className="text-gray-600 leading-relaxed">
                    To be India&apos;s most trusted and influential federation of tax practitioners, setting
                    benchmarks for professional excellence and contributing to a transparent, efficient,
                    and fair tax system. We envision a future where every tax practitioner in India has
                    access to the resources and support they need to serve their clients and the nation
                    with distinction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Are - with image */}
        <section className="py-16 lg:py-20 bg-gray-50">
          <div className="container-section">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative animate-slide-right">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700&h=500&fit=crop&q=80"
                    alt="FTPI team collaboration"
                    width={700}
                    height={500}
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 bg-navy-900 text-white rounded-2xl p-5 shadow-xl animate-float max-w-[200px]">
                  <p className="text-3xl font-bold text-gold-400">15,000+</p>
                  <p className="text-sm text-gray-300">Active Members Nationwide</p>
                </div>
              </div>
              <div>
                <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                  <Users className="w-4 h-4" />
                  Who We Are
                </div>
                <h2 className="text-3xl font-bold text-navy-900 mb-6">
                  A National Body for{' '}
                  <span className="text-gradient">Tax Professionals</span>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  The Federation of Tax Practitioners India (FTPI) is a nationally recognized professional
                  body that represents tax practitioners, consultants, chartered accountants, advocates,
                  and other professionals engaged in the field of taxation.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Established in 1990, we have grown from a small group of dedicated professionals to a
                  nationwide network of over 15,000 members spanning across 50+ districts. Our federation
                  works closely with the CBDT, CBIC, and various state tax departments.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { num: '50+', label: 'Districts' },
                    { num: '200+', label: 'Annual Events' },
                    { num: '34+', label: 'Years Active' },
                    { num: '100%', label: 'Dedication' },
                  ].map((s) => (
                    <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-100 text-center hover:shadow-md transition-shadow">
                      <p className="text-2xl font-bold text-navy-800">{s.num}</p>
                      <p className="text-xs text-gray-500">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Objectives */}
        <section className="py-16 lg:py-20">
          <div className="container-section">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                <Target className="w-4 h-4" />
                What We Do
              </div>
              <h2 className="text-3xl font-bold text-navy-900">Our Objectives</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {objectives.map((obj, i) => (
                <div
                  key={obj.title}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="h-36 relative overflow-hidden">
                    <Image
                      src={obj.image}
                      alt={obj.title}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />
                  </div>
                  <div className="p-5 -mt-6 relative">
                    <div className="w-12 h-12 bg-navy-800 rounded-xl flex items-center justify-center mb-3 shadow-lg border-4 border-white group-hover:scale-110 transition-transform duration-300">
                      <obj.icon className="w-6 h-6 text-gold-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-navy-900 mb-2">{obj.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{obj.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 lg:py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=800&fit=crop&q=50"
              alt="Timeline background"
              width={1920}
              height={800}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-900/95" />
          </div>
          <div className="container-section relative">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4 border border-white/10">
                <Star className="w-4 h-4 text-gold-400" />
                <span className="text-sm text-gray-300">Our History</span>
              </div>
              <h2 className="text-3xl font-bold text-white">Our Journey</h2>
            </div>
            <div className="max-w-3xl mx-auto">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className="flex gap-6 mb-8 last:mb-0 group animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-gold-400 to-gold-500 rounded-full flex items-center justify-center text-navy-900 font-bold text-sm shrink-0 shadow-lg shadow-gold-400/20 group-hover:scale-110 transition-transform duration-300">
                      {milestone.year}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gradient-to-b from-gold-400/50 to-navy-700 mt-2" />
                    )}
                  </div>
                  <div className="pb-8 pt-2">
                    <h3 className="font-semibold text-gold-400 mb-1 text-lg">{milestone.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-16 lg:py-20">
          <div className="container-section text-center">
            <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Users className="w-4 h-4" />
              Meet the Team
            </div>
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Our Leadership</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-12">
              Our federation is led by a team of experienced professionals committed to serving the
              tax practitioner community.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {leaders.map((leader, i) => (
                <div
                  key={leader.name}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="h-56 relative overflow-hidden">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-left">
                      <h3 className="font-bold text-white text-lg">{leader.name}</h3>
                      <p className="text-gold-400 text-sm font-medium">{leader.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
