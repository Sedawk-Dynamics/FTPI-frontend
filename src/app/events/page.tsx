'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { Event } from '@/types';
import { formatDate } from '@/lib/utils';
import { Calendar, MapPin, Clock, ExternalLink, CalendarDays, Star, Users } from 'lucide-react';

const fallbackImages = [
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&q=80',
];

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get('/events');
        setEvents(res.data.data || []);
      } catch {
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero with background */}
        <div className="gradient-hero py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&h=400&fit=crop&q=60"
              alt="Events background"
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
              <CalendarDays className="w-4 h-4 text-gold-400" />
              <span className="text-sm text-gray-300">Mark Your Calendar</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 animate-slide-up">Events & Seminars</h1>
            <p className="text-lg text-gray-300 max-w-xl mx-auto animate-slide-up-delay-1">
              Join our professional development programs, workshops, and networking events.
            </p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="container-section -mt-8 relative z-10 mb-10">
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: CalendarDays, label: 'Annual Events', value: '200+', color: 'from-blue-500 to-blue-600' },
              { icon: Users, label: 'Participants Yearly', value: '10,000+', color: 'from-purple-500 to-purple-600' },
              { icon: MapPin, label: 'Cities Covered', value: '30+', color: 'from-emerald-500 to-emerald-600' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-4 sm:p-5 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-xl sm:text-2xl font-bold text-navy-800">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="container-section pb-12">
          {loading ? (
            <div className="py-16"><Spinner size="lg" /></div>
          ) : events.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700">No Upcoming Events</h3>
              <p className="text-gray-500 mt-2 max-w-md mx-auto">Check back later for upcoming events, workshops, and seminars.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {events.map((event, i) => (
                <div
                  key={event.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 animate-slide-up"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Event image */}
                    <div className="md:w-72 h-48 md:h-auto relative overflow-hidden shrink-0">
                      <Image
                        src={fallbackImages[i % fallbackImages.length]}
                        alt={event.title}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/60 to-transparent md:bg-gradient-to-r" />
                      {/* Date badge overlay */}
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-2.5 text-center shadow-lg min-w-[60px]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-navy-500 block">
                          {event.startDate ? formatDate(event.startDate, 'MMM') : 'TBD'}
                        </span>
                        <span className="text-2xl font-bold text-navy-900 block leading-none">
                          {event.startDate ? formatDate(event.startDate, 'dd') : '--'}
                        </span>
                        <span className="text-[10px] text-gray-500">
                          {event.startDate ? formatDate(event.startDate, 'yyyy') : ''}
                        </span>
                      </div>
                    </div>
                    {/* Event content */}
                    <div className="flex-1 p-6 flex flex-col justify-center">
                      <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-navy-700 transition-colors">{event.title}</h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{event.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg">
                          <MapPin className="w-4 h-4 text-navy-500" />
                          {event.venue}
                        </span>
                        <span className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg">
                          <Clock className="w-4 h-4 text-navy-500" />
                          {event.startDate ? formatDate(event.startDate, 'dd MMM yyyy') : 'TBD'}
                          {event.endDate && ` - ${formatDate(event.endDate, 'dd MMM yyyy')}`}
                        </span>
                      </div>
                    </div>
                    {event.registrationUrl && (
                      <div className="shrink-0 flex items-center p-6 pt-0 md:pt-6">
                        <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                          <Button variant="secondary" size="sm" className="group-hover:bg-navy-800 group-hover:text-white transition-colors">
                            Register <ExternalLink className="w-4 h-4 ml-1" />
                          </Button>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
