'use client';

export default function NewsCard({ news, large = false }) {
    if (!news) return null;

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

    const dateStr = new Date(news.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });

    return (
        <a href={`/news/${news.id}`} className={`news-card ${large ? 'news-card-large' : ''}`}>
            <div className="news-card-image">
                <img
                    src={news.image_url}
                    alt={news.title}
                    loading="lazy"
                />
            </div>
            <div className="news-card-body">
                <span className={`category-tag ${categoryColors[news.category] || 'cat-earliest'}`}>
                    {categoryLabels[news.category] || news.category}
                </span>
                <h3>{news.title}</h3>
                <span className="news-date">{dateStr}</span>
            </div>
        </a>
    );
}
