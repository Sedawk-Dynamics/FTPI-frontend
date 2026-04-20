'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Spinner from '@/components/ui/Spinner';
import api from '@/lib/api';
import { Event } from '@/types';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';
import {
  Plus, Pencil, Trash2, Eye, EyeOff, Calendar, MapPin, Clock,
  ImageIcon, Upload,
} from 'lucide-react';

const API_ORIGIN = 'http://localhost:5000';

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Event | null>(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    venue: '',
    date: '',
    isPublished: true,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/events?limit=50');
      setEvents(res.data.data?.events || []);
    } catch {
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const resetForm = () => {
    setForm({ title: '', description: '', venue: '', date: '', isPublished: true });
    setImageFile(null);
    setImagePreview(null);
  };

  const openCreateModal = () => {
    setEditingEvent(null);
    resetForm();
    setModalOpen(true);
  };

  const openEditModal = (event: Event) => {
    setEditingEvent(event);
    setForm({
      title: event.title,
      description: event.description,
      venue: event.venue || '',
      date: event.date?.split('T')[0] || '',
      isPublished: event.isPublished,
    });
    setImageFile(null);
    setImagePreview(event.imageUrl ? `${API_ORIGIN}${event.imageUrl}` : null);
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
    if (!form.title.trim() || !form.date || !form.description.trim()) {
      toast.error('Title, description and date are required');
      return;
    }
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('description', form.description);
      fd.append('date', form.date);
      if (form.venue) fd.append('venue', form.venue);
      fd.append('isPublished', String(form.isPublished));
      if (imageFile) fd.append('eventImage', imageFile);

      const config = { headers: { 'Content-Type': 'multipart/form-data' } };
      if (editingEvent) {
        await api.put(`/admin/events/${editingEvent.id}`, fd, config);
        toast.success('Event updated');
      } else {
        await api.post('/admin/events', fd, config);
        toast.success('Event created');
      }
      setModalOpen(false);
      fetchEvents();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err.response?.data?.message || 'Failed to save event');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await api.delete(`/admin/events/${deleteTarget.id}`);
      toast.success('Event deleted');
      setDeleteTarget(null);
      fetchEvents();
    } catch {
      toast.error('Failed to delete');
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (event: Event) => {
    try {
      const fd = new FormData();
      fd.append('isPublished', String(!event.isPublished));
      await api.put(`/admin/events/${event.id}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success(event.isPublished ? 'Event unpublished' : 'Event published');
      fetchEvents();
    } catch {
      toast.error('Failed to update');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Events Management</h1>
          <p className="text-gray-500 mt-1">Create and manage events · {events.length} total</p>
        </div>
        <Button onClick={openCreateModal}>
          <Plus className="w-4 h-4 mr-2" />
          Add Event
        </Button>
      </div>

      {loading ? (
        <div className="py-16"><Spinner /></div>
      ) : events.length === 0 ? (
        <Card className="text-center py-16">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No events yet</p>
          <Button onClick={openCreateModal} variant="secondary" className="mt-4">
            Create First Event
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <Card key={event.id} hover>
              <div className="flex items-start gap-4">
                {event.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`${API_ORIGIN}${event.imageUrl}`}
                    alt={event.title}
                    className="w-24 h-24 object-cover rounded-lg shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 bg-navy-800 rounded-xl flex flex-col items-center justify-center text-white shrink-0">
                    <span className="text-xs font-medium">
                      {event.date ? formatDate(event.date, 'MMM') : 'TBD'}
                    </span>
                    <span className="text-lg font-bold leading-none">
                      {event.date ? formatDate(event.date, 'dd') : '--'}
                    </span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-semibold text-navy-900">{event.title}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      event.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {event.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-2">{event.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400 flex-wrap">
                    {event.venue && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {event.venue}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {event.date ? formatDate(event.date) : 'TBD'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => togglePublish(event)}
                    className="p-2 text-gray-400 hover:text-navy-600 hover:bg-gray-100 rounded-lg transition-colors"
                    title={event.isPublished ? 'Unpublish' : 'Publish'}
                  >
                    {event.isPublished ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => openEditModal(event)}
                    className="p-2 text-gray-400 hover:text-navy-600 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(event)}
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
        title={editingEvent ? 'Edit Event' : 'Create Event'}
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input-base"
              placeholder="Event title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-base"
              rows={4}
              placeholder="Event description..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="input-base"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Venue</label>
              <input
                value={form.venue}
                onChange={(e) => setForm({ ...form, venue: e.target.value })}
                className="input-base"
                placeholder="Event venue"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Image {editingEvent?.imageUrl && <span className="text-xs text-gray-400">(leave blank to keep current)</span>}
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
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} loading={saving}>
              {editingEvent ? 'Update' : 'Create'} Event
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete confirm */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Event">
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
