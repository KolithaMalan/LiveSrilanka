'use client';

import { useState, useEffect, createContext, useContext } from 'react';

const LanguageContext = createContext();

const translations = {
    en: null,
    si: null,
    ta: null,
};

export function LanguageProvider({ children }) {
    const [locale, setLocale] = useState('en');
    const [messages, setMessages] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadMessages() {
            try {
                let msgs;
                if (locale === 'si') {
                    msgs = (await import('@/messages/si.json')).default;
                } else if (locale === 'ta') {
                    msgs = (await import('@/messages/ta.json')).default;
                } else {
                    msgs = (await import('@/messages/en.json')).default;
                }
                setMessages(msgs);
            } catch {
                const msgs = (await import('@/messages/en.json')).default;
                setMessages(msgs);
            }
            setLoading(false);
        }
        loadMessages();
    }, [locale]);

    function switchLanguage(lang) {
        setLocale(lang);
        setLoading(true);
    }

    function t(key) {
        if (!messages) return key;
        const keys = key.split('.');
        let value = messages;
        for (const k of keys) {
            value = value?.[k];
        }
        return value || key;
    }

    return (
        <LanguageContext.Provider value={{ locale, switchLanguage, t, loading }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
    return ctx;
}
