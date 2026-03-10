'use client';

import { useLanguage } from './LanguageProvider';

export default function BreakingTicker({ news = [] }) {
    const { t } = useLanguage();

    if (!news || news.length === 0) {
        return (
            <div className="breaking-ticker">
                <div className="container">
                    <span className="breaking-label">{t('sections.breakingNews')}</span>
                    <div className="ticker-content">
                        <div className="ticker-scroll">
                            <span>Welcome to Live Sri Lanka — Your trusted news source</span>
                            <span>Welcome to Live Sri Lanka — Your trusted news source</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const tickerItems = [...news, ...news]; // Duplicate for seamless scroll

    return (
        <div className="breaking-ticker">
            <div className="container">
                <span className="breaking-label">{t('sections.breakingNews')}</span>
                <div className="ticker-content">
                    <div className="ticker-scroll">
                        {tickerItems.map((item, i) => (
                            <span key={i}>🚨 {item.title}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
