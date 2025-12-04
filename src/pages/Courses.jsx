import React from 'react';
import { PlayCircle, Clock, BarChart } from 'lucide-react';
import { COURSES, USERS } from '../data/mockData';
import './Courses.css';

const Courses = () => {
    return (
        <div className="page-container courses-page">
            <header className="page-header">
                <h2 className="text-gradient">My Learning</h2>
                <p className="subtitle">Continue where you left off</p>
            </header>

            <div className="courses-grid">
                {COURSES.map(course => {
                    const creator = USERS.find(u => u.id === course.creatorId);
                    return (
                        <div key={course.id} className="course-card glass-panel">
                            <div className="course-thumbnail">
                                <img src={course.thumbnail} alt={course.title} />
                                <div className="play-icon">
                                    <PlayCircle size={40} color="white" fill="rgba(0,0,0,0.5)" />
                                </div>
                            </div>

                            <div className="course-info">
                                <span className="course-level">{course.level}</span>
                                <h3 className="course-title">{course.title}</h3>

                                <div className="course-meta">
                                    <div className="meta-item">
                                        <img src={creator?.avatar} alt={creator?.name} className="mini-avatar" />
                                        <span>{creator?.name}</span>
                                    </div>
                                </div>

                                <div className="course-stats">
                                    <div className="stat">
                                        <Clock size={14} />
                                        <span>{course.totalModules * 2}m</span>
                                    </div>
                                    <div className="stat">
                                        <BarChart size={14} />
                                        <span>{course.totalModules} Modules</span>
                                    </div>
                                </div>

                                <div className="progress-bar-container">
                                    <div className="progress-bar" style={{ width: '35%' }}></div>
                                </div>
                                <p className="progress-text">35% Complete</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Courses;
