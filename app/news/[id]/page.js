'use client';

import { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import TopHeader from '@/components/TopHeader';
import LogoBanner from '@/components/LogoBanner';
import NavMenu from '@/components/NavMenu';
import NewsCard from '@/components/NewsCard';
import AdSlot from '@/components/AdSlot';
import Footer from '@/components/Footer';

function ArticleContent({ params }) {
    const { t } = useLanguage();
    const [news, setNews] = useState(null);
    const [relatedNews, setRelatedNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [resolvedId, setResolvedId] = useState(null);

    useEffect(() => {
        async function resolveParams() {
            const p = await params;
            setResolvedId(p.id);
        }
        resolveParams();
    }, [params]);

    useEffect(() => {
        if (!resolvedId) return;

        async function fetchArticle() {
            try {
                const res = await fetch(`/api/news/${resolvedId}`);
                if (res.ok) {
                    const data = await res.json();
                    setNews(data);

                    // Fetch related news
                    const relRes = await fetch(`/api/news?category=${data.category}`);
                    if (relRes.ok) {
                        const relData = await relRes.json();
                        setRelatedNews(relData.filter((n) => n.id !== data.id).slice(0, 3));
                    }
                }
            } catch (err) {
                console.error('Failed to fetch article:', err);
            }
            setLoading(false);
        }
        fetchArticle();
    }, [resolvedId]);

    const categoryColors = {
        earliest: 'cat-earliest',
        sport: 'cat-sport',
        world: 'cat-world',
        video: 'cat-video',
    };

    const categoryLabels = {
        earliest: 'Latest',
        sport: 'Sports',
        world: 'World',
        video: 'Video',
    };

    if (loading) {
        return (
            <>
                <TopHeader />
                <LogoBanner />
                <NavMenu />
                <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
                    {t('common.loading')}
                </div>
                <Footer />
            </>
        );
    }

    if (!news) {
        return (
            <>
                <TopHeader />
                <LogoBanner />
                <NavMenu />
                <div style={{ textAlign: 'center', padding: '80px' }}>
                    <h2>Article not found</h2>
                    <p style={{ marginTop: '12px' }}><a href="/" style={{ color: 'var(--accent-blue)' }}>← Back to Home</a></p>
                </div>
                <Footer />
            </>
        );
    }

    const dateStr = new Date(news.created_at).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <>
            <TopHeader />
            <LogoBanner />
            <NavMenu />

            <div className="container">
                <div className="content-with-sidebar">
                    <article className="main-content article-page">
                        <div className="article-header">
                            <span className={`category-tag ${categoryColors[news.category]}`}>
                                {categoryLabels[news.category]}
                            </span>
                            <h1>{news.title}</h1>
                            <span className="article-meta">{dateStr}</span>
                        </div>

                        <img
                            src={news.image_url}
                            alt={news.title}
                            className="article-image"
                        />

                        <div className="article-content">
                            {news.content.split('\n').map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>

                        {/* Ad inside article */}
                        <AdSlot size="billboard" />

                        {/* Related News */}
                        {relatedNews.length > 0 && (
                            <div style={{ marginTop: '40px' }}>
                                <div className="section-header">
                                    <h2>{t('common.relatedNews')}</h2>
                                    <div className="section-line"></div>
                                </div>
                                <div className="news-grid">
                                    {relatedNews.map((item) => (
                                        <NewsCard key={item.id} news={item} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </article>

                    <aside className="sidebar">
                        <AdSlot size="rectangle" />
                        <AdSlot size="halfpage" />
                    </aside>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default function NewsArticlePage({ params }) {
    return (
        <LanguageProvider>
            <ArticleContent params={params} />
        </LanguageProvider>
    );
}
