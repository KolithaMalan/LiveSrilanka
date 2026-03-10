'use client';

import { useLanguage } from './LanguageProvider';

export default function VideoSection({ news = [] }) {
    const { t } = useLanguage();

    if (news.length === 0) return null;

    return (
        <section className="video-section">
            <div className="container">
                <div className="section-header">
                    <h2>{t('sections.videoNews')}</h2>
                    <div className="section-line"></div>
                </div>
                <div className="video-grid">
                    {news.slice(0, 3).map((item) => (
                        <a href={`/news/${item.id}`} className="video-card" key={item.id}>
                            <img src={item.image_url} alt={item.title} loading="lazy" />
                            <div className="video-play-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </div>
                            <div className="video-card-info">
                                <h3>{item.title}</h3>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
