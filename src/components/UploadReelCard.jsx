import React from 'react';
import { Plus } from 'lucide-react';
import './UploadReelCard.css';

const UploadReelCard = () => {
    return (
        <div className="reel-card upload-reel-card">
            <div className="upload-content">
                <div className="plus-icon-container">
                    <Plus size={64} color="white" />
                </div>
                <h3 className="upload-text">Upload Reel</h3>
                <p className="upload-subtext">Share your knowledge</p>
            </div>
        </div>
    );
};

export default UploadReelCard;
