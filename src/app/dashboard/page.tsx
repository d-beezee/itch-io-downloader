'use client';

import { getAuthHeader, useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';

interface SearchTerm {
  id: number;
  term: string;
}

interface Link {
  id: number;
  url: string;
  searchTerms: SearchTerm[];
  lastChecked: string | null;
  createdAt: string;
}

export default function DashboardPage() {
  const { token, loading, logout } = useAuth();
  const [links, setLinks] = useState<Link[]>([]);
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
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setFormLoading(true);

    try {
      if (!url || !searchTermsInput) {
        throw new Error('URL and search terms are required');
      }

      const searchTerms = searchTermsInput
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t);

      if (searchTerms.length === 0) {
        throw new Error('At least one search term is required');
      }

      const response = await fetch('/api/links', {
        method: 'POST',
        headers: getAuthHeader(token!),
        body: JSON.stringify({ url, searchTerms }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to add link');
      }

      setSuccess('Link aggiunto con successo!');
      setUrl('');
      setSearchTermsInput('');
      setShowForm(false);
      await refetchLinks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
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
        throw new Error('Failed to delete link');
      }

      setSuccess('Link eliminato con successo!');
      await refetchLinks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Caricamento...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Itch.io Downloader
              </h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={logout}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">
          {error && (
            <div className="mb-4 rounded-md bg-red-50 p-4">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
          {success && (
            <div className="mb-4 rounded-md bg-green-50 p-4">
              <p className="text-sm text-green-700">{success}</p>
            </div>
          )}

          <div className="mb-6">
            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
              >
                Aggiungi Link
              </button>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white shadow rounded-lg p-6"
              >
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="url"
                      className="block text-sm font-medium text-gray-700"
                    >
                      URL Itch.io
                    </label>
                    <input
                      type="url"
                      id="url"
                      required
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://example.itch.io"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="searchTerms"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Termini di ricerca (separati da virgola)
                    </label>
                    <textarea
                      id="searchTerms"
                      required
                      value={searchTermsInput}
                      onChange={(e) => setSearchTermsInput(e.target.value)}
                      placeholder="es: Linux, Release, v1.0"
                      rows={4}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                    <p className="mt-2 text-sm text-gray-500">
                      I termini di ricerca verranno cercati nel contenuto della pagina.
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="submit"
                      disabled={formLoading}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                    >
                      {formLoading ? 'Aggiunta in corso...' : 'Aggiungi'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                    >
                      Annulla
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          {fetchLoading ? (
            <p className="text-gray-600">Caricamento link...</p>
          ) : links.length === 0 ? (
            <div className="bg-white shadow rounded-lg p-6">
              <p className="text-gray-600">Nessun link aggiunto ancora.</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {links.map((link) => (
                <div
                  key={link.id}
                  className="bg-white shadow rounded-lg overflow-hidden"
                >
                  <div className="px-6 py-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900">
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-500"
                          >
                            {link.url}
                          </a>
                        </h3>
                        <div className="mt-4">
                          <p className="text-sm font-medium text-gray-700 mb-2">
                            Termini di ricerca:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {link.searchTerms.map((term) => (
                              <span
                                key={term.id}
                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                              >
                                {term.term}
                              </span>
                            ))}
                          </div>
                        </div>
                        {link.lastChecked && (
                          <p className="mt-4 text-xs text-gray-500">
                            Ultimo controllo:{' '}
                            {new Date(link.lastChecked).toLocaleString('it-IT')}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => handleDeleteLink(link.id)}
                        className="ml-4 inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                      >
                        Elimina
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
