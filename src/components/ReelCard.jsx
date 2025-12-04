import React, { useRef, useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, MoreVertical, Play, Pause, Sparkles } from 'lucide-react';
import { USERS } from '../data/mockData';
import './ReelCard.css';

const ReelCard = ({ reel, isActive }) => {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    const creator = USERS.find(u => u.id === reel.creatorId);

    const isInstagram = reel.videoUrl?.includes('instagram.com');

    const getInstagramEmbedUrl = (url) => {
        const match = url.match(/\/reel\/([^/?]+)/);
        return match ? `https://www.instagram.com/reel/${match[1]}/embed` : url;
    };

    useEffect(() => {
        if (isActive && !isInstagram) {
            videoRef.current.currentTime = 0;
            videoRef.current.play().then(() => {
                setIsPlaying(true);
            }).catch(err => {
                console.log("Autoplay prevented:", err);
                setIsPlaying(false);
            });
        } else if (!isInstagram) {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    }, [isActive, isInstagram]);

    const togglePlay = () => {
        if (isInstagram) return; // Let iframe handle playback
        if (isPlaying) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleLike = (e) => {
        e.stopPropagation();
        setIsLiked(!isLiked);
    };

    const [showAiSummary, setShowAiSummary] = useState(false);

    const handleAiSummary = (e) => {
        e.stopPropagation();
        setShowAiSummary(!showAiSummary);
    };

    return (
        <div className="reel-card" onClick={togglePlay}>
            {isInstagram ? (
                <iframe
                    src={getInstagramEmbedUrl(reel.videoUrl)}
                    className="reel-video instagram-embed"
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency="true"
                    allow="encrypted-media"
                    title={reel.title}
                ></iframe>
            ) : (
                <>
                    <video
                        ref={videoRef}
                        src={reel.videoUrl}
                        className="reel-video"
                        loop
                        playsInline
                        muted
                    />
                    {!isPlaying && (
                        <div className="play-overlay">
                            <Play size={48} fill="rgba(255,255,255,0.8)" stroke="none" />
                        </div>
                    )}
                </>
            )}

            <div className="reel-overlay" style={{ pointerEvents: isInstagram ? 'none' : 'auto' }}>
                <div className="reel-content">
                    <div className="creator-info">
                        <img src={creator?.avatar} alt={creator?.name} className="avatar" />
                        <span className="creator-name">{creator?.handle}</span>
                        <button className="follow-btn" style={{ pointerEvents: 'auto' }}>Follow</button>
                    </div>

                    <h3 className="reel-title">{reel.title}</h3>
                    <p className="reel-description">{reel.description}</p>

                    <div className="reel-tags">
                        {reel.tags.map(tag => (
                            <span key={tag} className="tag">#{tag}</span>
                        ))}
                    </div>
                </div>

                <div className="reel-actions" style={{ pointerEvents: 'auto' }}>
                    <button className="action-btn" onClick={handleLike}>
                        <Heart size={28} fill={isLiked ? "#f72585" : "none"} color={isLiked ? "#f72585" : "white"} />
                        <span className="action-count">{reel.likes + (isLiked ? 1 : 0)}</span>
                    </button>

                    <button className="action-btn">
                        <MessageCircle size={28} />
                        <span className="action-count">{reel.comments}</span>
                    </button>

                    <button className="action-btn" onClick={handleAiSummary} style={{ background: 'linear-gradient(135deg, #4cc9f0, #4361ee)', borderRadius: '50%', padding: '8px', marginTop: '8px', border: 'none' }}>
                        <Sparkles size={24} color="white" />
                    </button>

                    <button className="action-btn">
                        <Share2 size={28} />
                        <span className="action-label">Share</span>
                    </button>

                    <button className="action-btn">
                        <MoreVertical size={28} />
                    </button>
                </div>
            </div>

            {showAiSummary && (
                <div className="ai-summary-modal" style={{
                    position: 'absolute',
                    bottom: '0',
                    left: '0',
                    width: '100%',
                    background: 'rgba(0,0,0,0.9)',
                    backdropFilter: 'blur(10px)',
                    padding: '20px',
                    borderTopLeftRadius: '20px',
                    borderTopRightRadius: '20px',
                    zIndex: 100,
                    animation: 'slideUp 0.3s ease-out'
                }} onClick={(e) => e.stopPropagation()}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                        <Sparkles size={20} color="#4cc9f0" />
                        <h4 style={{ margin: 0, color: '#4cc9f0' }}>AI Summary</h4>
                    </div>
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'rgba(255,255,255,0.9)' }}>
                        This video covers the key concepts of {reel.title}. It explains the core principles and provides practical examples. Perfect for quick learning!
                    </p>
                    <button onClick={() => setShowAiSummary(false)} style={{
                        width: '100%',
                        padding: '12px',
                        background: 'rgba(255,255,255,0.1)',
                        border: 'none',
                        borderRadius: '12px',
                        color: 'white',
                        marginTop: '15px',
                        fontWeight: '600'
                    }}>
                        Close
                    </button>
                </div>
            )}
        </div>
    );
};

export default ReelCard;
