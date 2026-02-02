import React from 'react';

const Skills = () => {
    return (
        <section className="container">
            <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                <h2>Extra Value I Bring</h2>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '15px',
                    marginTop: '2rem'
                }}>
                    {[
                        "Strong technical understanding",
                        "Clean handling of screen recordings",
                        "Efficient file management",
                        "Reliable communication",
                        "Smooth collaboration for long projects"
                    ].map((skill, index) => (
                        <span key={index} style={{
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                            padding: '12px 24px',
                            borderRadius: '25px',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            color: 'var(--color-text-main)',
                            fontSize: '1rem',
                            backdropFilter: 'blur(5px)',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}>
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
