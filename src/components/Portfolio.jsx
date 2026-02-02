import React from 'react';
import { FaYoutube } from 'react-icons/fa';

const Portfolio = () => {
    return (
        <section id="portfolio" className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Sample Work</h2>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.2rem' }}>
                    Real examples of clarity, pacing, and flow.
                </p>
            </div>

            <div style={{
                maxWidth: '900px',
                margin: '0 auto',
                padding: '20px',
                background: 'linear-gradient(145deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9))',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.3)'
            }}>
                {/* Header inside the player card */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '15px',
                    color: '#fff',
                    paddingLeft: '5px'
                }}>
                    <FaYoutube style={{ color: '#FF0000', fontSize: '1.5rem' }} />
                    <span style={{ fontWeight: 600 }}>Featured Playlist</span>
                </div>

                <div style={{
                    position: 'relative',
                    paddingBottom: '56.25%', /* 16:9 Aspect Ratio */
                    height: 0,
                    overflow: 'hidden',
                    borderRadius: '12px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.5)'
                }}>
                    <iframe
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            border: 0
                        }}
                        src="https://www.youtube.com/embed/videoseries?list=PLMJTkd7Hz9X8B492IW5FLVIMpsdY07Vz3"
                        title="Educational Video Editing Samples"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen>
                    </iframe>
                </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <a
                    href="https://www.youtube.com/watch?v=1mNhMh4jEIw&list=PLMJTkd7Hz9X8B492IW5FLVIMpsdY07Vz3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                >
                    View Full Playlist on YouTube
                </a>
            </div>
        </section>
    );
};

export default Portfolio;
