import './globals.css';

export const metadata = {
    title: 'Live Sri Lanka - Latest News from Sri Lanka',
    description: 'Get the latest breaking news, sports, world news, and video coverage from Sri Lanka. Your trusted source for Sri Lankan news in Sinhala, Tamil, and English.',
    keywords: 'Sri Lanka news, breaking news, sports, world news, Sinhala news, Tamil news',
    openGraph: {
        title: 'Live Sri Lanka - Latest News',
        description: 'Your trusted source for Sri Lankan news',
        siteName: 'Live Sri Lanka',
        type: 'website',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body>{children}</body>
        </html>
    );
}
