'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { News } from '@/types';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Eye, EyeOff, Newspaper } from 'lucide-react';

export default function AdminNewsPage() {
  const [newsList, setNewsList] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: '',
    content: '',
    excerpt: '',
    isPublished: true,
  });

  const fetchNews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/news');
      setNewsList(res.data.data || []);
    } catch {
      setNewsList([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const openCreateModal = () => {
    setEditingNews(null);
    setForm({ title: '', content: '', excerpt: '', isPublished: true });
    setModalOpen(true);
  };

  const openEditModal = (news: News) => {
    setEditingNews(news);
    setForm({
      title: news.title,
      content: news.content,
      excerpt: news.excerpt,
      isPublished: news.isPublished,
    });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      toast.error('Title and content are required');
      return;
    }
    setSaving(true);
    try {
      if (editingNews) {
        await api.put(`/admin/news/${editingNews.id}`, form);
        toast.success('News updated successfully');
      } else {
        await api.post('/admin/news', form);
        toast.success('News created successfully');
      }
      setModalOpen(false);
      fetchNews();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save news');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this news article?')) return;
    try {
      await api.delete(`/admin/news/${id}`);
      toast.success('News deleted');
      fetchNews();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const togglePublish = async (news: News) => {
    try {
      await api.put(`/admin/news/${news.id}`, { isPublished: !news.isPublished });
      toast.success(news.isPublished ? 'News unpublished' : 'News published');
      fetchNews();
    } catch {
      toast.error('Failed to update');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">News Management</h1>
          <p className="text-gray-500 mt-1">Create and manage news articles.</p>
        </div>
        <Button onClick={openCreateModal}>
          <Plus className="w-4 h-4 mr-2" />
          Add News
        </Button>
      </div>

      {loading ? (
        <div className="py-16"><Spinner /></div>
      ) : newsList.length === 0 ? (
        <Card className="text-center py-16">
          <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No news articles yet</p>
          <Button onClick={openCreateModal} variant="secondary" className="mt-4">
            Create First Article
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {newsList.map((news) => (
            <Card key={news.id} hover>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-navy-900">{news.title}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      news.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {news.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-2">{news.excerpt || news.content}</p>
                  <p className="text-xs text-gray-400">
                    Created: {formatDate(news.createdAt)}
                    {news.publishedAt && ` | Published: ${formatDate(news.publishedAt)}`}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => togglePublish(news)}
                    className="p-2 text-gray-400 hover:text-navy-600 hover:bg-gray-100 rounded-lg transition-colors"
                    title={news.isPublished ? 'Unpublish' : 'Publish'}
                  >
                    {news.isPublished ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => openEditModal(news)}
                    className="p-2 text-gray-400 hover:text-navy-600 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(news.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingNews ? 'Edit News Article' : 'Create News Article'}
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input-base"
              placeholder="News title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
            <input
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="input-base"
              placeholder="Brief summary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="input-base"
              rows={8}
              placeholder="Full article content..."
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              className="w-4 h-4 text-navy-800 border-gray-300 rounded focus:ring-navy-500"
            />
            <span className="text-sm text-gray-700">Publish immediately</span>
          </label>
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} loading={saving}>
              {editingNews ? 'Update' : 'Create'} Article
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
