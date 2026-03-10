'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
    const router = useRouter();
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ earliest: 0, sport: 0, world: 0, video: 0 });

    useEffect(() => {
        checkAuth();
        fetchNews();
    }, []);

    async function checkAuth() {
        const res = await fetch('/api/auth/check', { method: 'POST' });
        const data = await res.json();
        if (!data.authenticated) {
            router.push('/admin/login');
        }
    }

    async function fetchNews() {
        try {
            const res = await fetch('/api/news');
            const data = await res.json();
            const items = Array.isArray(data) ? data : [];
            setNews(items);

            // Calculate stats
            const s = { earliest: 0, sport: 0, world: 0, video: 0 };
            items.forEach((item) => {
                if (s[item.category] !== undefined) s[item.category]++;
            });
            setStats(s);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    }

    async function handleDelete(id) {
        if (!confirm('Are you sure you want to delete this news article?')) return;

        try {
            const res = await fetch(`/api/news/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setNews(news.filter((n) => n.id !== id));
            }
        } catch (err) {
            alert('Failed to delete');
        }
    }

    async function handleLogout() {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/admin/login');
    }

    const categoryLabels = {
        earliest: 'Latest News',
        sport: 'Sports',
        world: 'World News',
        video: 'Video',
    };

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-sidebar-logo">
                    LIVE<span>SRILANKA</span>
                </div>
                <ul className="admin-nav">
                    <li>
                        <Link href="/admin/dashboard" className="active">
                            📊 Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link href="/admin/create">
                            ➕ Add News
                        </Link>
                    </li>
                    <li>
                        <Link href="/" target="_blank">
                            🌐 View Site
                        </Link>
                    </li>
                </ul>
                <button
                    onClick={handleLogout}
                    className="btn btn-outline"
                    style={{ marginTop: 'auto', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}
                >
                    🚪 Logout
                </button>
            </aside>

            <main className="admin-main">
                <div className="admin-header">
                    <h1>Dashboard</h1>
                    <Link href="/admin/create" className="btn btn-primary">
                        ➕ Add News Article
                    </Link>
                </div>

                {/* Stats */}
                <div className="stats-grid">
                    {Object.entries(stats).map(([key, value]) => (
                        <div className="stat-card" key={key}>
                            <h3>{categoryLabels[key]}</h3>
                            <div className="stat-value">{value}</div>
                        </div>
                    ))}
                </div>

                {/* News Table */}
                <div className="admin-table">
                    {loading ? (
                        <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                            Loading...
                        </p>
                    ) : news.length === 0 ? (
                        <div style={{ padding: '60px', textAlign: 'center' }}>
                            <p style={{ fontSize: '16px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                                No news articles yet
                            </p>
                            <Link href="/admin/create" className="btn btn-primary">
                                Create your first article
                            </Link>
                        </div>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Breaking</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {news.map((item) => (
                                    <tr key={item.id}>
                                        <td>
                                            <img
                                                src={item.image_url}
                                                alt=""
                                                className="news-thumb"
                                                onError={(e) => { e.target.style.display = 'none'; }}
                                            />
                                        </td>
                                        <td>
                                            <strong>{item.title.substring(0, 50)}{item.title.length > 50 ? '...' : ''}</strong>
                                        </td>
                                        <td>
                                            <span
                                                className={`category-tag cat-${item.category}`}
                                                style={{ fontSize: '11px', padding: '2px 8px' }}
                                            >
                                                {categoryLabels[item.category] || item.category}
                                            </span>
                                        </td>
                                        <td>{item.is_breaking ? '🚨 Yes' : 'No'}</td>
                                        <td style={{ fontSize: '12px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                                            {new Date(item.created_at).toLocaleDateString()}
                                        </td>
                                        <td>
                                            <div className="actions">
                                                <Link href={`/admin/edit/${item.id}`} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>
                                                    ✏️ Edit
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="btn btn-danger"
                                                    style={{ padding: '6px 12px', fontSize: '12px' }}
                                                >
                                                    🗑️ Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>
        </div>
    );
}
