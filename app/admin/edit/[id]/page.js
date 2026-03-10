'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditNewsPage({ params }) {
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [category, setCategory] = useState('earliest');
    const [isBreaking, setIsBreaking] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [resolvedId, setResolvedId] = useState(null);

    useEffect(() => {
        async function init() {
            // Check auth
            const authRes = await fetch('/api/auth/check', { method: 'POST' });
            const authData = await authRes.json();
            if (!authData.authenticated) {
                router.push('/admin/login');
                return;
            }

            // Resolve params
            const p = await params;
            setResolvedId(p.id);
        }
        init();
    }, []);

    useEffect(() => {
        if (!resolvedId) return;

        async function fetchNews() {
            try {
                const res = await fetch(`/api/news/${resolvedId}`);
                if (res.ok) {
                    const data = await res.json();
                    setTitle(data.title);
                    setContent(data.content);
                    setImageUrl(data.image_url);
                    setCategory(data.category);
                    setIsBreaking(!!data.is_breaking);
                } else {
                    setError('News article not found');
                }
            } catch {
                setError('Failed to load news article');
            }
            setFetchLoading(false);
        }
        fetchNews();
    }, [resolvedId]);

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch(`/api/news/${resolvedId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title,
                    content,
                    image_url: imageUrl,
                    category,
                    is_breaking: isBreaking,
                }),
            });

            if (res.ok) {
                router.push('/admin/dashboard');
            } else {
                const data = await res.json();
                setError(data.error || 'Failed to update news');
            }
        } catch {
            setError('Something went wrong');
        }
        setLoading(false);
    }

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-sidebar-logo">
                    LIVE<span>SRILANKA</span>
                </div>
                <ul className="admin-nav">
                    <li>
                        <Link href="/admin/dashboard">📊 Dashboard</Link>
                    </li>
                    <li>
                        <Link href="/admin/create">➕ Add News</Link>
                    </li>
                    <li>
                        <Link href="/" target="_blank">🌐 View Site</Link>
                    </li>
                </ul>
            </aside>

            <main className="admin-main">
                <div className="admin-header">
                    <h1>Edit News Article</h1>
                    <Link href="/admin/dashboard" className="btn btn-outline">
                        ← Back to Dashboard
                    </Link>
                </div>

                <div style={{ maxWidth: '700px', background: '#fff', borderRadius: '12px', padding: '30px', boxShadow: 'var(--shadow-sm)' }}>
                    {fetchLoading ? (
                        <p style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                            Loading article...
                        </p>
                    ) : (
                        <>
                            {error && <div className="error-message">{error}</div>}

                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="category">Category *</label>
                                    <select
                                        id="category"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        required
                                    >
                                        <option value="earliest">Latest News (Earliest)</option>
                                        <option value="sport">Sports</option>
                                        <option value="world">World News</option>
                                        <option value="video">Video</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="title">Headline / Title *</label>
                                    <input
                                        id="title"
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="Enter the news headline"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="imageUrl">Cloudinary Image URL *</label>
                                    <input
                                        id="imageUrl"
                                        type="url"
                                        value={imageUrl}
                                        onChange={(e) => setImageUrl(e.target.value)}
                                        placeholder="Paste your Cloudinary image URL here"
                                        required
                                    />
                                    <div className="image-preview">
                                        {imageUrl ? (
                                            <img
                                                src={imageUrl}
                                                alt="Preview"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.nextSibling.style.display = 'flex';
                                                }}
                                            />
                                        ) : null}
                                        <div
                                            className="image-preview-placeholder"
                                            style={{ display: imageUrl ? 'none' : 'flex' }}
                                        >
                                            📷 Image preview will appear here
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="content">News Content *</label>
                                    <textarea
                                        id="content"
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                        placeholder="Write the full news article content here..."
                                        rows={8}
                                        required
                                    />
                                </div>

                                <div className="checkbox-group">
                                    <input
                                        type="checkbox"
                                        id="isBreaking"
                                        checked={isBreaking}
                                        onChange={(e) => setIsBreaking(e.target.checked)}
                                    />
                                    <label htmlFor="isBreaking">🚨 Mark as Breaking News (shows in ticker)</label>
                                </div>

                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'Updating...' : '✅ Update News'}
                                    </button>
                                    <Link href="/admin/dashboard" className="btn btn-outline">
                                        Cancel
                                    </Link>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}
