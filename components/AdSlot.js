'use client';

export default function AdSlot({ size = 'rectangle', className = '' }) {
    const sizeClass = {
        leaderboard: 'ad-leaderboard',
        billboard: 'ad-billboard',
        rectangle: 'ad-rectangle',
        halfpage: 'ad-halfpage',
    }[size] || 'ad-rectangle';

    const sizeLabel = {
        leaderboard: '728 × 90',
        billboard: '970 × 250',
        rectangle: '300 × 250',
        halfpage: '300 × 600',
    }[size] || '300 × 250';

    return (
        <div className={`ad-slot ${sizeClass} ${className}`}>
            <span className="ad-slot-label">Advertisement</span>
            {/* Replace this div with your Google AdSense code */}
            {/* <ins className="adsbygoogle" data-ad-client="ca-pub-XXXXX" data-ad-slot="XXXXX"></ins> */}
            <span>Ad {sizeLabel}</span>
        </div>
    );
}
