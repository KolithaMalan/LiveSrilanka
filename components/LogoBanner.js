'use client';

import { useLanguage } from './LanguageProvider';
import AdSlot from './AdSlot';

export default function LogoBanner() {
    const { t } = useLanguage();

    return (
        <div className="logo-banner">
            <div className="container">
                <a href="/" className="site-logo">
                    <div>
                        <div className="site-logo-text">
                            LIVE<span>SRILANKA</span>
                        </div>
                        <div className="site-logo-subtitle">Your Trusted News Source</div>
                    </div>
                </a>
                <div className="header-ad">
                    <AdSlot size="leaderboard" />
                </div>
            </div>
        </div>
    );
}
