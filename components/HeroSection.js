'use client';

export default function HeroSection({ news = [] }) {
    if (news.length === 0) {
        return (
            <section className="hero-section">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-main" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '24px', fontWeight: 700 }}>
                            <div style={{ textAlign: 'center', padding: '40px' }}>
                                <h2 style={{ marginBottom: '12px' }}>Welcome to Live Sri Lanka</h2>
                                <p style={{ opacity: 0.7, fontSize: '16px' }}>Add your first news article from the admin panel</p>
                            </div>
                        </div>
                        <div className="hero-sidebar">
                            <div className="hero-side-card" style={{ background: 'linear-gradient(135deg, #2d3436, #636e72)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                <span>Side Story 1</span>
                            </div>
                            <div className="hero-side-card" style={{ background: 'linear-gradient(135deg, #2d3436, #636e72)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                <span>Side Story 2</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    const mainNews = news[0];
    const sideNews = news.slice(1, 3);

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

    return (
        <section className="hero-section">
            <div className="container">
                <div className="hero-grid">
                    <a href={`/news/${mainNews.id}`} className="hero-main">
                        <img src={mainNews.image_url} alt={mainNews.title} />
                        <div className="hero-main-overlay">
                            <span className={`category-tag ${categoryColors[mainNews.category]}`}>
                                {categoryLabels[mainNews.category]}
                            </span>
                            <h2>{mainNews.title}</h2>
                            <p>{mainNews.content.substring(0, 120)}...</p>
                        </div>
                    </a>
                    <div className="hero-sidebar">
                        {sideNews.map((item) => (
                            <a href={`/news/${item.id}`} className="hero-side-card" key={item.id}>
                                <img src={item.image_url} alt={item.title} />
                                <div className="hero-side-overlay">
                                    <span className={`category-tag ${categoryColors[item.category]}`}>
                                        {categoryLabels[item.category]}
                                    </span>
                                    <h3>{item.title}</h3>
                                </div>
                            </a>
                        ))}
                        {sideNews.length < 2 && (
                            <div className="hero-side-card" style={{ background: 'linear-gradient(135deg, #2d3436, #636e72)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                <span>More stories coming...</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
