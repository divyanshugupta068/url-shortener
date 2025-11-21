'use client';

import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setShortUrl('');

    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      // Construct full URL (assuming localhost for now, or window.location.origin)
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      setShortUrl(`${origin}/${data.shortCode}`);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Shorten Your Links
          </h1>
          <p className="mt-2 text-slate-400">
            Paste your long URL below and get a short, shareable link.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="url"
              required
              placeholder="https://example.com/very-long-url..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800/50 p-4 pl-4 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 p-4 font-semibold text-white shadow-lg hover:from-cyan-400 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02]"
          >
            {loading ? 'Shortening...' : 'Shorten URL'}
          </button>
        </form>

        {error && (
          <div className="rounded-lg bg-red-500/10 p-4 text-center text-red-400 border border-red-500/20">
            {error}
          </div>
        )}

        {shortUrl && (
          <div className="rounded-lg bg-slate-800/80 p-6 border border-slate-700 shadow-xl animate-in fade-in slide-in-from-bottom-4">
            <p className="mb-2 text-sm text-slate-400">Your short link:</p>
            <div className="flex items-center justify-between gap-2 rounded bg-slate-950/50 p-3 border border-slate-800">
              <a
                href={shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate text-cyan-400 hover:underline"
              >
                {shortUrl}
              </a>
              <button
                onClick={() => navigator.clipboard.writeText(shortUrl)}
                className="shrink-0 rounded bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 transition-colors"
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
