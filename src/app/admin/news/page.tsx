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
import {
  Plus, Pencil, Trash2, Eye, EyeOff, Newspaper, ImageIcon, Upload,
} from 'lucide-react';

const API_ORIGIN = 'http://localhost:5000';

export default function AdminNewsPage() {
  const [newsList, setNewsList] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<News | null>(null);

  const [form, setForm] = useState({
    title: '',
    content: '',
    isPublished: true,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/news?limit=50');
      setNewsList(res.data.data?.news || []);
    } catch {
      setNewsList([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const resetForm = () => {
    setForm({ title: '', content: '', isPublished: true });
    setImageFile(null);
    setImagePreview(null);
  };

  const openCreateModal = () => {
    setEditingNews(null);
    resetForm();
    setModalOpen(true);
  };

  const openEditModal = (news: News) => {
    setEditingNews(news);
    setForm({
      title: news.title,
      content: news.content,
      isPublished: news.isPublished,
    });
    setImageFile(null);
    setImagePreview(news.imageUrl ? `${API_ORIGIN}${news.imageUrl}` : null);
    setModalOpen(true);
  };

  const handleImage = (file: File | null) => {
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      toast.error('Title and content are required');
      return;
    }
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('content', form.content);
      fd.append('isPublished', String(form.isPublished));
      if (imageFile) fd.append('newsImage', imageFile);

      const config = { headers: { 'Content-Type': 'multipart/form-data' } };
      if (editingNews) {
        await api.put(`/admin/news/${editingNews.id}`, fd, config);
        toast.success('News updated');
      } else {
        await api.post('/admin/news', fd, config);
        toast.success('News created');
      }
      setModalOpen(false);
      fetchNews();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || 'Failed to save news');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await api.delete(`/admin/news/${deleteTarget.id}`);
      toast.success('News deleted');
      setDeleteTarget(null);
      fetchNews();
    } catch {
      toast.error('Failed to delete');
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (news: News) => {
    try {
      const fd = new FormData();
      fd.append('isPublished', String(!news.isPublished));
      await api.put(`/admin/news/${news.id}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success(news.isPublished ? 'News unpublished' : 'News published');
      fetchNews();
    } catch {
      toast.error('Failed to update');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">News Management</h1>
          <p className="text-gray-500 mt-1">Create and manage news articles · {newsList.length} total</p>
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
        <div className="grid gap-4">
          {newsList.map((news) => (
            <Card key={news.id} hover>
              <div className="flex items-start gap-4">
                {news.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`${API_ORIGIN}${news.imageUrl}`}
                    alt={news.title}
                    className="w-32 h-24 object-cover rounded-lg shrink-0"
                  />
                ) : (
                  <div className="w-32 h-24 bg-gray-100 rounded-lg shrink-0 flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-gray-300" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-semibold text-navy-900">{news.title}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      news.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {news.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-2">{news.content}</p>
                  <p className="text-xs text-gray-400">
                    Created {formatDate(news.createdAt)}
                    {news.publishedAt && ` · Published ${formatDate(news.publishedAt)}`}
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
                    onClick={() => setDeleteTarget(news)}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input-base"
              placeholder="News title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="input-base"
              rows={8}
              placeholder="Full article content..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Featured Image {editingNews?.imageUrl && <span className="text-xs text-gray-400">(leave blank to keep current)</span>}
            </label>
            {imagePreview ? (
              <div className="relative inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imagePreview} alt="preview" className="w-48 h-32 object-cover rounded-lg border" />
                <button
                  onClick={() => { setImageFile(null); setImagePreview(null); }}
                  className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 text-xs"
                >
                  ×
                </button>
              </div>
            ) : (
              <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <div className="text-center">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                  <span className="text-sm text-gray-500">Click to upload image</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImage(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>
            )}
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

      {/* Delete confirm */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Article">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Delete <strong>{deleteTarget?.title}</strong>? This cannot be undone.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete} loading={saving}>Delete</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
