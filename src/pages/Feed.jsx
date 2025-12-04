import React, { useState, useEffect, useRef } from 'react';
import ReelCard from '../components/ReelCard';
import { REELS } from '../data/mockData';
import './Feed.css';

const Feed = () => {
    const [activeReelId, setActiveReelId] = useState(REELS[0].id);
    const feedRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveReelId(entry.target.dataset.id);
                    }
                });
            },
            {
                threshold: 0.6, // Trigger when 60% of the card is visible
            }
        );

        const cards = document.querySelectorAll('.reel-card');
        cards.forEach((card) => observer.observe(card));

        return () => {
            cards.forEach((card) => observer.unobserve(card));
        };
    }, []);

    return (
        <div className="feed-container" ref={feedRef}>
            {REELS.map((reel) => (
                <div key={reel.id} data-id={reel.id} className="reel-wrapper">
                    <ReelCard reel={reel} isActive={activeReelId === reel.id} />
                </div>
            ))}
        </div>
    );
};

export default Feed;
