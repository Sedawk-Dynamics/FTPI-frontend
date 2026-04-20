'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { News } from '@/types';
import { formatDate } from '@/lib/utils';
import { BookOpen, Calendar, ArrowRight, Newspaper, Star } from 'lucide-react';

const fallbackImages = [
  'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&h=400&fit=crop&q=80',
];

export default function NewsPage() {
  const [newsList, setNewsList] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await api.get('/news/public?limit=50');
        setNewsList(res.data.data?.news || []);
      } catch {
        setNewsList([]);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero with background */}
        <div className="gradient-hero py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1504711434969-e33886168d5c?w=1920&h=400&fit=crop&q=60"
              alt="News background"
              width={1920}
              height={400}
              className="w-full h-full object-cover opacity-15"
              priority
            />
          </div>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-gold-400/10 rounded-full blur-[100px] animate-float" />
            <div className="absolute top-1/2 -right-10 w-48 h-48 bg-blue-400/10 rounded-full blur-[80px] animate-float-delay" />
          </div>
          <div className="container-section text-center relative">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10 animate-fade-in">
              <Newspaper className="w-4 h-4 text-gold-400" />
              <span className="text-sm text-gray-300">Stay Updated</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 animate-slide-up">News & Updates</h1>
            <p className="text-lg text-gray-300 max-w-xl mx-auto animate-slide-up-delay-1">
              Stay informed with the latest news on taxation, regulatory changes, and FTPI activities.
            </p>
          </div>
        </div>

        <div className="container-section py-10">
          {loading ? (
            <div className="py-16"><Spinner size="lg" /></div>
          ) : newsList.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700">No News Available</h3>
              <p className="text-gray-500 mt-2 max-w-md mx-auto">Check back later for the latest updates on taxation, regulatory changes, and FTPI activities.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsList.map((news, i) => (
                <article
                  key={news.id}
                  className="group animate-slide-up"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                    <div className="h-52 relative overflow-hidden">
                      {news.imageUrl ? (
                        <img
                          src={news.imageUrl}
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      ) : (
                        <Image
                          src={fallbackImages[i % fallbackImages.length]}
                          alt={news.title}
                          width={600}
                          height={400}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <span className="text-xs text-white/80 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-md flex items-center gap-1.5 w-fit">
                          <Calendar className="w-3 h-3" />
                          {formatDate(news.publishedAt || news.createdAt)}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="font-bold text-navy-900 mb-2 line-clamp-2 group-hover:text-navy-700 transition-colors">{news.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-3 flex-1">{news.content}</p>
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <span className="inline-flex items-center gap-1 text-sm text-navy-700 font-semibold group-hover:text-navy-900 cursor-pointer">
                          Read Full Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
