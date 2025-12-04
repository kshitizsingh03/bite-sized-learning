import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Settings, Award, Zap, Flame } from 'lucide-react';
import { USERS } from '../data/mockData';
import CreatorDashboard from '../components/CreatorDashboard';
import './Profile.css';

const Profile = () => {
    const { isCreatorMode } = useOutletContext();

    if (isCreatorMode) {
        return <CreatorDashboard />;
    }

    // Mocking the current user as the first user in our list
    const user = USERS[0];

    return (
        <div className="page-container profile-page">
            <header className="profile-header">
                <h2 className="text-gradient">Profile</h2>
                <Settings size={24} color="var(--text-secondary)" />
            </header>

            <div className="profile-card glass-panel">
                <div className="profile-main">
                    <img src={user.avatar} alt={user.name} className="profile-avatar" />
                    <div className="profile-text">
                        <h3 className="profile-name">{user.name}</h3>
                        <p className="profile-handle">{user.handle}</p>
                        <p className="profile-bio">{user.bio}</p>
                    </div>
                </div>

                <div className="profile-stats">
                    <div className="stat-box">
                        <span className="stat-value">12</span>
                        <span className="stat-label">Courses</span>
                    </div>
                    <div className="stat-box">
                        <span className="stat-value">1.2k</span>
                        <span className="stat-label">Followers</span>
                    </div>
                    <div className="stat-box">
                        <span className="stat-value">450</span>
                        <span className="stat-label">Following</span>
                    </div>
                </div>
            </div>

            <h3 className="section-title">Achievements</h3>
            <div className="achievements-grid">
                <div className="achievement-card glass-panel">
                    <div className="icon-box" style={{ background: 'rgba(247, 37, 133, 0.2)' }}>
                        <Flame size={24} color="#f72585" />
                    </div>
                    <div className="achievement-info">
                        <h4>7 Day Streak</h4>
                        <p>You are on fire!</p>
                    </div>
                </div>

                <div className="achievement-card glass-panel">
                    <div className="icon-box" style={{ background: 'rgba(67, 97, 238, 0.2)' }}>
                        <Zap size={24} color="#4361ee" />
                    </div>
                    <div className="achievement-info">
                        <h4>Fast Learner</h4>
                        <p>Completed 5 modules</p>
                    </div>
                </div>

                <div className="achievement-card glass-panel">
                    <div className="icon-box" style={{ background: 'rgba(255, 214, 10, 0.2)' }}>
                        <Award size={24} color="#ffd60a" />
                    </div>
                    <div className="achievement-info">
                        <h4>Top 1%</h4>
                        <p>This month</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
