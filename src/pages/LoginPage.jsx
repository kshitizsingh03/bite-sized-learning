import React from 'react';
import { BookOpen, Video } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
    return (
        <div className="page-container" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            padding: '2rem',
            background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)'
        }}>
            <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>Bite-Sized Learning</h1>
            <p className="subtitle" style={{ marginBottom: '3rem', textAlign: 'center' }}>Choose your path to get started</p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                width: '100%',
                maxWidth: '800px'
            }}>
                {/* Learner Card */}
                <div
                    className="glass-panel"
                    onClick={() => onLogin('learner')}
                    style={{
                        padding: '3rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.3s ease, background 0.3s ease',
                        textAlign: 'center'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-10px)';
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    }}
                >
                    <div style={{
                        background: 'linear-gradient(135deg, #4361ee, #4cc9f0)',
                        padding: '1.5rem',
                        borderRadius: '50%',
                        marginBottom: '1.5rem',
                        boxShadow: '0 10px 20px rgba(67, 97, 238, 0.3)'
                    }}>
                        <BookOpen size={48} color="white" />
                    </div>
                    <h2 style={{ marginBottom: '1rem' }}>Learner</h2>
                    <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6' }}>
                        Watch educational reels, discover new skills, and track your progress.
                    </p>
                </div>

                {/* Creator Card */}
                <div
                    className="glass-panel"
                    onClick={() => onLogin('creator')}
                    style={{
                        padding: '3rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.3s ease, background 0.3s ease',
                        textAlign: 'center'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-10px)';
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    }}
                >
                    <div style={{
                        background: 'linear-gradient(135deg, #f72585, #b5179e)',
                        padding: '1.5rem',
                        borderRadius: '50%',
                        marginBottom: '1.5rem',
                        boxShadow: '0 10px 20px rgba(247, 37, 133, 0.3)'
                    }}>
                        <Video size={48} color="white" />
                    </div>
                    <h2 style={{ marginBottom: '1rem' }}>Creator</h2>
                    <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6' }}>
                        Upload reels, share your knowledge, and grow your audience.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
