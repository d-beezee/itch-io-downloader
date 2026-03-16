'use client';

import Link from 'next/link';
import { getAuthHeader, useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';

interface SearchTerm {
  id: number;
  term: string;
}

interface LinkData {
  id: number;
  url: string;
  searchTerms: SearchTerm[];
  lastChecked: string | null;
  createdAt: string;
}

export default function DashboardPage() {
  const { token, loading, logout } = useAuth();
  const [links, setLinks] = useState<LinkData[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [url, setUrl] = useState('');
  const [searchTermsInput, setSearchTermsInput] = useState('');
  const [fetchLoading, setFetchLoading] = useState(true);

  const refetchLinks = async () => {
    try {
      const response = await fetch('/api/links', {
        headers: getAuthHeader(token!),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch links');
      }

      const data = await response.json();
      setLinks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  useEffect(() => {
    if (token) {
      const init = async () => {
        try {
          setFetchLoading(true);
          await refetchLinks();
        } finally {
          setFetchLoading(false);
        }
      };

      init();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setFormLoading(true);

    try {
      if (!url || !searchTermsInput) {
        throw new Error('URL e termini di ricerca sono obbligatori');
      }

      const searchTerms = searchTermsInput
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t);

      if (searchTerms.length === 0) {
        throw new Error('Almeno un termine di ricerca è richiesto');
      }

      const response = await fetch('/api/links', {
        method: 'POST',
        headers: getAuthHeader(token!),
        body: JSON.stringify({ url, searchTerms }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Errore nell\'aggiunta del link');
      }

      setSuccess('Link aggiunto con successo!');
      setUrl('');
      setSearchTermsInput('');
      setShowForm(false);
      await refetchLinks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Si è verificato un errore');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteLink = async (linkId: number) => {
    if (!confirm('Sei sicuro di voler eliminare questo link?')) {
      return;
    }

    try {
      const response = await fetch(`/api/links/${linkId}`, {
        method: 'DELETE',
        headers: getAuthHeader(token!),
      });

      if (!response.ok) {
        throw new Error('Errore nell\'eliminazione del link');
      }

      setSuccess('Link eliminato con successo!');
      await refetchLinks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Si è verificato un errore');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
          <p className="text-purple-300">Caricamento...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated blobs background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative border-b border-purple-500/20 backdrop-blur-md bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                Itch.io Downloader
              </Link>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">
          {/* Alerts */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 backdrop-blur">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}
          {success && (
            <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 backdrop-blur">
              <p className="text-sm text-green-400">{success}</p>
            </div>
          )}

          {/* Add Link Button / Form */}
          <div className="mb-8">
            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:-translate-y-1"
              >
                ➕ Aggiungi Link
              </button>
            ) : (
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Aggiungi Nuovo Link</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* URL Input */}
                  <div>
                    <label htmlFor="url" className="block text-sm font-semibold text-purple-300 mb-2">
                      URL Itch.io
                    </label>
                    <input
                      type="url"
                      id="url"
                      required
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://example.itch.io"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-purple-500/30 text-white placeholder-purple-400/50 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                    />
                  </div>

                  {/* Search Terms Textarea */}
                  <div>
                    <label htmlFor="searchTerms" className="block text-sm font-semibold text-purple-300 mb-2">
                      Termini di ricerca (separati da virgola)
                    </label>
                    <textarea
                      id="searchTerms"
                      required
                      value={searchTermsInput}
                      onChange={(e) => setSearchTermsInput(e.target.value)}
                      placeholder="es: Linux, Release, v1.0"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-purple-500/30 text-white placeholder-purple-400/50 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all resize-none"
                    />
                    <p className="mt-2 text-xs text-purple-400">
                      I termini di ricerca verranno cercati nel contenuto della pagina
                    </p>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      disabled={formLoading}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formLoading ? (
                        <span className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Aggiunta in corso...</span>
                        </span>
                      ) : (
                        'Aggiungi Link'
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-6 py-3 rounded-xl border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 transition-all font-semibold"
                    >
                      Annulla
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Links Grid */}
          {fetchLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-purple-300">Caricamento link...</div>
            </div>
          ) : links.length === 0 ? (
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-8 text-center">
              <p className="text-purple-300">Nessun link aggiunto ancora.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {links.map((link) => (
                <div
                  key={link.id}
                  className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6 hover:border-purple-500/60 transition-all transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/20"
                >
                  {/* URL */}
                  <h3 className="text-lg font-bold mb-4">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-400 hover:text-pink-400 transition-colors break-all line-clamp-2"
                    >
                      {link.url}
                    </a>
                  </h3>

                  {/* Search Terms */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-purple-300 mb-2 uppercase tracking-wide">Termini di ricerca:</p>
                    <div className="flex flex-wrap gap-2">
                      {link.searchTerms.map((term) => (
                        <span
                          key={term.id}
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-purple-500/30 to-pink-600/30 text-purple-200 border border-purple-500/50"
                        >
                          {term.term}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Last Checked */}
                  {link.lastChecked && (
                    <p className="text-xs text-purple-400/70 mb-4">
                      Ultimo check: {new Date(link.lastChecked).toLocaleString('it-IT')}
                    </p>
                  )}

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteLink(link.id)}
                    className="w-full px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all text-sm font-medium"
                  >
                    🗑️ Elimina
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
