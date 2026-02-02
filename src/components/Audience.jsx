import React from 'react';

const Audience = () => {
    return (
        <section className="container" style={{ backgroundColor: 'var(--color-surface)', borderRadius: '8px', padding: '60px 40px' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Who This Is For</h2>
            <ul style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '15px',
                listStyle: 'none',
                padding: 0,
                textAlign: 'center'
            }}>
                {[
                    "Online course creators",
                    "Educators & trainers",
                    "Software instructors",
                    "YouTubers teaching skills",
                    "Coaches & consultants"
                ].map((item, index) => (
                    <li key={index} style={{
                        fontSize: '1.1rem',
                        color: 'var(--color-text-main)',
                        fontWeight: '500'
                    }}>
                        {item}
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Audience;
