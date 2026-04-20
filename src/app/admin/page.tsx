'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Photo } from '@/types';
import { monsters } from '@/data/monsters';

const AdminMapPicker = dynamic(() => import('@/components/AdminMapPicker'), {
  ssr: false,
  loading: () => (
    <div className="h-[360px] bg-halloween-card rounded-xl flex items-center justify-center border border-white/10">
      <p className="text-halloween-orange font-creepster text-lg animate-pulse">Loading map…</p>
    </div>
  ),
});

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [monsterType, setMonsterType] = useState('');
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [error, setError] = useState('');
  const [photos, setPhotos] = useState<Photo[]>([]);

  const fileRef = useRef<HTMLInputElement>(null);

  async function loadPhotos() {
    const res = await fetch('/api/photos');
    if (res.ok) setPhotos(await res.json());
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
    if (f) {
      const url = URL.createObjectURL(f);
      setPreview(url);
    } else {
      setPreview(null);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!file) return setError('Please select a photo.');
    if (!title.trim()) return setError('Please enter a title.');
    if (lat === null || lng === null) return setError('Please click the map to place a pin.');

    setStatus('uploading');

    const fd = new FormData();
    fd.append('photo', file);
    fd.append('title', title.trim());
    fd.append('description', description.trim());
    fd.append('lat', String(lat));
    fd.append('lng', String(lng));
    if (monsterType) fd.append('monsterType', monsterType);

    try {
      const res = await fetch('/api/photos', {
        method: 'POST',
        headers: { 'x-admin-password': password },
        body: fd,
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error ?? 'Upload failed');
      }

      setStatus('success');
      setFile(null);
      setPreview(null);
      setTitle('');
      setDescription('');
      setMonsterType('');
      setLat(null);
      setLng(null);
      if (fileRef.current) fileRef.current.value = '';
      await loadPhotos();
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
      setStatus('error');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this sighting?')) return;
    await fetch(`/api/photos/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': password },
    });
    await loadPhotos();
  }

  function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    // Quick client check — real auth is enforced server-side
    if (!password.trim()) {
      setAuthError('Enter the admin password.');
      return;
    }
    setAuthError('');
    setAuthenticated(true);
    loadPhotos();
  }

  if (!authenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <p className="text-5xl mb-3">🔑</p>
            <h1 className="font-creepster text-4xl text-halloween-orange">Admin Panel</h1>
            <p className="text-gray-400 text-sm mt-1">Enter your password to continue</p>
          </div>
          <form
            onSubmit={handleAuth}
            className="bg-halloween-card border border-white/10 rounded-2xl p-6 space-y-4"
          >
            <input
              type="password"
              placeholder="Admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-halloween-orange/60 transition-colors"
            />
            {authError && <p className="text-sm text-red-400">{authError}</p>}
            <button
              type="submit"
              className="w-full bg-halloween-orange hover:bg-halloween-orange-light text-white font-semibold py-3 rounded-xl transition-colors"
            >
              Unlock Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-creepster text-4xl text-halloween-orange">Admin Panel</h1>
          <p className="text-gray-400 text-sm mt-1">Upload monster sighting photos</p>
        </div>
        <button
          onClick={() => setAuthenticated(false)}
          className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
        >
          Sign out
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload form */}
        <div>
          <h2 className="font-creepster text-2xl text-white mb-4">📸 New Sighting</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* File input */}
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Photo *</label>
              {preview ? (
                <div className="relative rounded-xl overflow-hidden border border-halloween-orange/40 mb-2">
                  <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
                  <button
                    type="button"
                    onClick={() => { setFile(null); setPreview(null); if (fileRef.current) fileRef.current.value = ''; }}
                    className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white rounded-full w-7 h-7 flex items-center justify-center text-xs"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center h-36 border-2 border-dashed border-white/20 hover:border-halloween-orange/60 rounded-xl cursor-pointer transition-colors bg-halloween-card group">
                  <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">📷</span>
                  <span className="text-sm text-gray-400">Click to choose a photo</span>
                  <span className="text-xs text-gray-600 mt-1">JPEG, PNG, WebP — max 8 MB</span>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Ghost spotted on Oak Street"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-halloween-orange/60 transition-colors text-sm"
              />
            </div>

            {/* Monster type */}
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Monster Type</label>
              <select
                value={monsterType}
                onChange={(e) => setMonsterType(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-halloween-orange/60 transition-colors text-sm"
              >
                <option value="" className="bg-halloween-black">Unknown monster</option>
                {monsters.map((m) => (
                  <option key={m.slug} value={m.slug} className="bg-halloween-black">
                    {m.emoji} {m.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what was spotted…"
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-halloween-orange/60 transition-colors text-sm resize-none"
              />
            </div>

            {/* Location display */}
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Location *{' '}
                {lat !== null && lng !== null && (
                  <span className="text-halloween-orange font-mono">
                    ({lat.toFixed(5)}, {lng.toFixed(5)})
                  </span>
                )}
              </label>
              <AdminMapPicker
                lat={lat}
                lng={lng}
                onChange={(newLat, newLng) => { setLat(newLat); setLng(newLng); }}
                existingPins={photos.map((p) => ({ lat: p.lat, lng: p.lng, title: p.title }))}
              />
            </div>

            {error && (
              <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/30 rounded-xl px-4 py-2">
                ⚠ {error}
              </p>
            )}

            {status === 'success' && (
              <p className="text-sm text-green-400 bg-green-400/10 border border-green-400/30 rounded-xl px-4 py-2">
                ✓ Sighting uploaded successfully!
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'uploading'}
              className="w-full bg-halloween-orange hover:bg-halloween-orange-light disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors"
            >
              {status === 'uploading' ? '⏳ Uploading…' : '📍 Pin Monster Sighting'}
            </button>
          </form>
        </div>

        {/* Existing sightings */}
        <div>
          <h2 className="font-creepster text-2xl text-white mb-4">
            📌 Pinned Sightings ({photos.length})
          </h2>
          {photos.length === 0 ? (
            <div className="bg-halloween-card border border-white/10 rounded-2xl p-8 text-center text-gray-500">
              <p className="text-3xl mb-2">📭</p>
              <p className="text-sm">No sightings pinned yet</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
              {photos
                .slice()
                .reverse()
                .map((photo) => {
                  const monster = monsters.find((m) => m.slug === photo.monsterType);
                  return (
                    <div
                      key={photo.id}
                      className="flex gap-3 bg-halloween-card border border-white/10 rounded-xl p-3 group"
                    >
                      <img
                        src={`/uploads/${photo.filename}`}
                        alt={photo.title}
                        className="w-16 h-16 object-cover rounded-lg shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{photo.title}</p>
                        {monster && (
                          <p className="text-xs text-halloween-orange-light mt-0.5">
                            {monster.emoji} {monster.name}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-0.5 font-mono">
                          {photo.lat.toFixed(4)}, {photo.lng.toFixed(4)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete(photo.id)}
                        className="text-gray-600 hover:text-red-400 transition-colors shrink-0 self-start"
                        title="Delete sighting"
                      >
                        🗑
                      </button>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
