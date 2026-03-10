'use client';

import { useState } from 'react';
import { useLanguage } from './LanguageProvider';

export default function NavMenu() {
    const { t } = useLanguage();
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const navItems = [
        { key: 'home', href: '/' },
        { key: 'local', href: '/?cat=earliest' },
        { key: 'politics', href: '/?cat=earliest' },
        { key: 'business', href: '/?cat=earliest' },
        { key: 'world', href: '/?cat=world' },
        { key: 'sports', href: '/?cat=sport' },
        { key: 'technology', href: '/?cat=earliest' },
        { key: 'entertainment', href: '/?cat=earliest' },
        { key: 'videos', href: '/?cat=video' },
        { key: 'contact', href: '#contact' },
    ];

    return (
        <>
            <nav className="main-nav">
                <div className="container">
                    <button
                        className="hamburger"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? '✕' : '☰'}
                    </button>
                    <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
                        {navItems.map((item) => (
                            <li key={item.key}>
                                <a href={item.href} onClick={() => setMenuOpen(false)}>
                                    {t(`nav.${item.key}`)}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <button
                        className="nav-search"
                        onClick={() => setSearchOpen(true)}
                        aria-label="Search"
                    >
                        🔍
                    </button>
                </div>
            </nav>

            <div className={`search-overlay ${searchOpen ? 'active' : ''}`}>
                <button className="search-close" onClick={() => setSearchOpen(false)}>✕</button>
                <div className="search-overlay-inner">
                    <input
                        type="text"
                        placeholder={t('search.placeholder')}
                        autoFocus={searchOpen}
                    />
                </div>
            </div>
        </>
    );
}
