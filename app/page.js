'use client';

import { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from '@/components/LanguageProvider';
import TopHeader from '@/components/TopHeader';
import LogoBanner from '@/components/LogoBanner';
import NavMenu from '@/components/NavMenu';
import BreakingTicker from '@/components/BreakingTicker';
import HeroSection from '@/components/HeroSection';
import NewsCard from '@/components/NewsCard';
import VideoSection from '@/components/VideoSection';
import AdSlot from '@/components/AdSlot';
import Footer from '@/components/Footer';

function HomeContent() {
    const { t } = useLanguage();
    const [allNews, setAllNews] = useState([]);
    const [groupedNews, setGroupedNews] = useState({});
    const [breakingNews, setBreakingNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [allRes, groupedRes, breakingRes] = await Promise.all([
                    fetch('/api/news'),
                    fetch('/api/news?grouped=true'),
                    fetch('/api/news?breaking=true'),
                ]);
                const all = await allRes.json();
                const grouped = await groupedRes.json();
                const breaking = await breakingRes.json();
                setAllNews(Array.isArray(all) ? all : []);
                setGroupedNews(grouped || {});
                setBreakingNews(Array.isArray(breaking) ? breaking : []);
            } catch (err) {
                console.error('Failed to fetch news:', err);
            }
            setLoading(false);
        }
        fetchData();
    }, []);

    const heroNews = allNews.slice(0, 3);
    const latestNews = allNews.slice(0, 6);
    const trendingNews = allNews.slice(0, 8);

    return (
        <>
            <TopHeader />
            <LogoBanner />
            <NavMenu />
            <BreakingTicker news={breakingNews.length > 0 ? breakingNews : allNews.slice(0, 3)} />

            {/* 5. Hero Section */}
            <HeroSection news={heroNews} />

            {/* 6. Ad Banner after Hero */}
            <div className="container">
                <AdSlot size="billboard" />
            </div>

            {/* 7. Latest News Grid */}
            <section className="news-section">
                <div className="container">
                    <div className="content-with-sidebar">
                        <div className="main-content">
                            <div className="section-header">
                                <h2>{t('sections.latestNews')}</h2>
                                <div className="section-line"></div>
                            </div>
                            {loading ? (
                                <p style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                                    {t('common.loading')}
                                </p>
                            ) : latestNews.length > 0 ? (
                                <div className="news-grid">
                                    {latestNews.map((item) => (
                                        <NewsCard key={item.id} news={item} />
                                    ))}
                                </div>
                            ) : (
                                <p style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                                    {t('common.noNews')}
                                </p>
                            )}
                        </div>

                        {/* 9. Right Sidebar */}
                        <aside className="sidebar">
                            <AdSlot size="rectangle" />

                            <div className="sidebar-widget">
                                <h3>{t('sections.trending')}</h3>
                                <ol className="trending-list">
                                    {trendingNews.length > 0 ? (
                                        trendingNews.map((item, i) => (
                                            <li key={item.id}>
                                                <a href={`/news/${item.id}`} style={{ display: 'flex', gap: '12px', textDecoration: 'none', color: 'inherit' }}>
                                                    <span className="trending-number">{i + 1}</span>
                                                    <span className="trending-text">{item.title}</span>
                                                </a>
                                            </li>
                                        ))
                                    ) : (
                                        <li>
                                            <span className="trending-number">-</span>
                                            <span className="trending-text">No trending news yet</span>
                                        </li>
                                    )}
                                </ol>
                            </div>

                            <AdSlot size="rectangle" />

                            <div className="sidebar-widget">
                                <h3>{t('sections.mostRead')}</h3>
                                <ol className="trending-list">
                                    {trendingNews.slice(0, 5).map((item, i) => (
                                        <li key={item.id}>
                                            <a href={`/news/${item.id}`} style={{ display: 'flex', gap: '12px', textDecoration: 'none', color: 'inherit' }}>
                                                <span className="trending-number">{i + 1}</span>
                                                <span className="trending-text">{item.title}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </div>

                            <AdSlot size="halfpage" />
                        </aside>
                    </div>
                </div>
            </section>

            {/* 8. Video Section */}
            <VideoSection news={groupedNews.video || []} />

            {/* 11. Category Sections */}
            {['earliest', 'sport', 'world'].map((cat) => {
                const catNews = groupedNews[cat] || [];
                if (catNews.length === 0) return null;
                return (
                    <section className="category-section" key={cat}>
                        <div className="container">
                            <div className="section-header">
                                <h2>{t(`categories.${cat}`)}</h2>
                                <div className="section-line"></div>
                            </div>
                            <div className="category-grid">
                                {catNews.slice(0, 6).map((item, i) => (
                                    <NewsCard key={item.id} news={item} large={i < 2} />
                                ))}
                            </div>
                        </div>
                    </section>
                );
            })}

            {/* Ad before footer */}
            <div className="container">
                <AdSlot size="billboard" />
            </div>

            {/* 12. Footer */}
            <Footer />
        </>
    );
}

export default function Home() {
    return (
        <LanguageProvider>
            <HomeContent />
        </LanguageProvider>
    );
}
