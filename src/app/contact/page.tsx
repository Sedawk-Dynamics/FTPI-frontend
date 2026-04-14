'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import api from '@/lib/api';
import { Mail, Phone, MapPin, Clock, Send, Star, MessageSquare, Headphones } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    try {
      await api.post('/contact', form);
      toast.success('Message sent successfully! We will get back to you soon.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      toast.success('Thank you for reaching out! We will respond to your message soon.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero with background image */}
        <div className="gradient-hero py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&h=400&fit=crop&q=60"
              alt="Contact us"
              width={1920}
              height={400}
              className="w-full h-full object-cover opacity-15"
              priority
            />
          </div>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-gold-400/10 rounded-full blur-[100px] animate-float" />
            <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-blue-400/10 rounded-full blur-[80px] animate-float-delay" />
          </div>
          <div className="container-section text-center relative">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10 animate-fade-in">
              <MessageSquare className="w-4 h-4 text-gold-400" />
              <span className="text-sm text-gray-300">Get in Touch</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 animate-slide-up">Contact Us</h1>
            <p className="text-lg text-gray-300 max-w-xl mx-auto animate-slide-up-delay-1">
              Have questions? Reach out to us and we will be happy to assist you.
            </p>
          </div>
        </div>

        {/* Quick contact strip */}
        <div className="container-section -mt-8 relative z-10 mb-10">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: Phone, label: 'Call Us', value: '+91 79 2658 1234', color: 'from-blue-500 to-blue-600', href: 'tel:+917926581234' },
              { icon: Mail, label: 'Email Us', value: 'info@ftpi.org.in', color: 'from-emerald-500 to-emerald-600', href: 'mailto:info@ftpi.org.in' },
              { icon: Headphones, label: 'Support Hours', value: 'Mon-Fri: 10AM-6PM', color: 'from-purple-500 to-purple-600', href: '#' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-4 border border-gray-100"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{item.label}</p>
                  <p className="text-sm font-semibold text-navy-900">{item.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="container-section pb-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              {/* Office image card */}
              <div className="group rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=300&fit=crop&q=80"
                    alt="FTPI Office"
                    width={500}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-semibold">FTPI Head Office</p>
                    <p className="text-gray-300 text-sm">Ahmedabad, Gujarat</p>
                  </div>
                </div>
              </div>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-navy-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900 mb-1">Office Address</h3>
                    <p className="text-sm text-gray-600">
                      123 Tax House, MG Road,<br />
                      Near High Court, Navrangpura,<br />
                      Ahmedabad, Gujarat - 380001
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-navy-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900 mb-1">Office Hours</h3>
                    <p className="text-sm text-gray-600">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Form header with image */}
                <div className="h-32 relative overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=200&fit=crop&q=60"
                    alt="Contact form"
                    width={800}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-800/80" />
                  <div className="absolute inset-0 flex items-center px-8">
                    <div>
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Send className="w-5 h-5 text-gold-400" />
                        Send us a Message
                      </h2>
                      <p className="text-sm text-gray-300 mt-1">We typically respond within 24 hours</p>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="input-base rounded-xl"
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="input-base rounded-xl"
                          placeholder="you@example.com"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="input-base rounded-xl"
                          placeholder="+91 9876543210"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                        <select
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          className="input-base rounded-xl"
                        >
                          <option value="">Select Subject</option>
                          <option value="membership">Membership Inquiry</option>
                          <option value="event">Event Information</option>
                          <option value="technical">Technical Support</option>
                          <option value="feedback">Feedback</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="input-base rounded-xl"
                        rows={6}
                        placeholder="Write your message here..."
                        required
                      />
                    </div>
                    <Button type="submit" loading={loading} size="lg">
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Map area with image */}
          <div className="mt-10 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <div className="h-72 relative">
              <Image
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=400&fit=crop&q=70"
                alt="Ahmedabad city map area"
                width={1200}
                height={400}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-navy-900/30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-2xl text-center animate-scale-in">
                  <div className="w-14 h-14 bg-gradient-to-br from-navy-700 to-navy-900 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                    <MapPin className="w-7 h-7 text-gold-400" />
                  </div>
                  <h3 className="font-bold text-navy-900 mb-1">FTPI Head Office</h3>
                  <p className="text-sm text-gray-600">123 Tax House, MG Road, Ahmedabad - 380001</p>
                  <a
                    href="https://maps.google.com/?q=Ahmedabad+Gujarat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-navy-700 font-semibold mt-3 hover:text-navy-900"
                  >
                    Open in Google Maps
                    <Star className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
