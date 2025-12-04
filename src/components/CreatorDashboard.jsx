import React from 'react';
import { BarChart, Users, Video, TrendingUp } from 'lucide-react';

const CreatorDashboard = () => {
    return (
        <div className="page-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
            <header className="page-header">
                <h2 className="text-gradient">Creator Studio</h2>
                <p className="subtitle">Manage your content and analytics</p>
            </header>

            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.6)' }}>
                        <Users size={16} />
                        <span>Total Followers</span>
                    </div>
                    <span style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>12.5k</span>
                    <span style={{ color: '#4cc9f0', fontSize: '0.9rem' }}>+12% this week</span>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.6)' }}>
                        <TrendingUp size={16} />
                        <span>Total Views</span>
                    </div>
                    <span style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>45.2k</span>
                    <span style={{ color: '#4cc9f0', fontSize: '0.9rem' }}>+8% this week</span>
                </div>
            </div>

            <h3 style={{ marginBottom: '1rem' }}>Recent Uploads</h3>
            <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '60px', height: '80px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Video size={24} color="rgba(255,255,255,0.5)" />
                </div>
                <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>React Performance Tips</h4>
                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>
                        <span>1.2k views</span>
                        <span>45 comments</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreatorDashboard;
