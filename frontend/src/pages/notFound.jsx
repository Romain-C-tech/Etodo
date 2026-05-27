import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/notFound.css';

// 404 Not Found page with carrot theme
function CarrotNotFound() {
    const navigate = useNavigate();

    // Handle navigation back to home
    const handleGoHome = () => {
        navigate('/');
    };

    return (
        <div className="error-page">
            {/* animated circles */}
            <div className="background-circles">
                <div className="circle"></div>
                <div className="circle"></div>
                <div className="circle"></div>
                <div className="circle"></div>
            </div>

            <div className="container">
                <div className="carrot-container">
                    <svg className="carrot-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        {/* The leaves */}
                        <g id="leaves">
                            <path d="M 90 30 Q 85 15 75 10 Q 80 20 78 30 Z" fill="#2d7a3e" opacity="0.8"/>
                            <path d="M 100 25 Q 100 10 110 5 Q 105 15 105 28 Z" fill="#3a9e4f" opacity="0.9"/>
                            <path d="M 110 30 Q 115 15 125 12 Q 118 22 115 32 Z" fill="#2d7a3e" opacity="0.8"/>
                            <path d="M 95 35 Q 90 20 80 18 Q 88 28 92 38 Z" fill="#4db560" opacity="0.7"/>
                        </g>
                        
                        {/* The body */}
                        <path d="M 100 40 Q 110 50 115 70 Q 118 90 115 110 Q 110 130 100 145 Q 90 130 85 110 Q 82 90 85 70 Q 90 50 100 40 Z" 
                              fill="#ff8533" stroke="#ff6b1a" strokeWidth="2"/>
                        
                        {/* Details */}
                        <path d="M 95 55 Q 97 60 95 65" stroke="#ff6b1a" strokeWidth="1.5" fill="none" opacity="0.6"/>
                        <path d="M 105 55 Q 103 60 105 65" stroke="#ff6b1a" strokeWidth="1.5" fill="none" opacity="0.6"/>
                        <path d="M 92 75 Q 94 80 92 85" stroke="#ff6b1a" strokeWidth="1.5" fill="none" opacity="0.6"/>
                        <path d="M 108 75 Q 106 80 108 85" stroke="#ff6b1a" strokeWidth="1.5" fill="none" opacity="0.6"/>
                        <path d="M 90 100 Q 92 105 90 110" stroke="#ff6b1a" strokeWidth="1.5" fill="none" opacity="0.6"/>
                        <path d="M 110 100 Q 108 105 110 110" stroke="#ff6b1a" strokeWidth="1.5" fill="none" opacity="0.6"/>
                        
                        {/* Eyes */}
                        <ellipse cx="93" cy="70" rx="4" ry="6" fill="#333"/>
                        <ellipse cx="107" cy="70" rx="4" ry="6" fill="#333"/>
                        <ellipse cx="94" cy="69" rx="1.5" ry="2" fill="white"/>
                        <ellipse cx="108" cy="69" rx="1.5" ry="2" fill="white"/>
                        
                        {/* Mouth */}
                        <path d="M 95 82 Q 100 85 105 82" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>
                        
                        {/* Magnifying glass */}
                        <g className="magnifying-glass">
                            <rect x="125" y="120" width="35" height="6" rx="3" fill="#8b4513" transform="rotate(45 140 123)"/>
                            <circle cx="130" cy="105" r="20" fill="rgba(173, 216, 230, 0.3)" stroke="#555" strokeWidth="3"/>
                            <ellipse cx="125" cy="100" rx="8" ry="10" fill="white" opacity="0.4"/>
                        </g>
                    </svg>
                </div>

                <div className="error-code">404</div>
                <div className="error-message">Carotte Not Found</div>
                <p className="error-description">
                    Oops! This carrot has disappeared from the vegetable garden.
                    Maybe it went off to look for other vegetables…
                </p>
                <button onClick={handleGoHome} className="home-button">
                    Go back to the vegetable garden 🥕
                </button>
            </div>
        </div>
    );
}

export default CarrotNotFound;