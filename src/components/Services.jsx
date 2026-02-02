import React from 'react';
import './Services.css';

const Services = () => {
    const services = [
        {
            title: "Screencast Editing",
            features: ["Clean cuts", "Zooms & highlights", "Cursor focus", "Distraction removal"]
        },
        {
            title: "Tutorial & How-To Videos",
            features: ["Step-by-step clarity", "Logical pacing", "Visual guidance"]
        },
        {
            title: "Online Course Editing",
            features: ["Lesson consistency", "Module structure", "Long-form project support"]
        },
        {
            title: "Voice & Audio Cleanup",
            features: ["Noise reduction", "Clear speech", "Balanced audio"]
        }
    ];

    return (
        <section id="services" className="services-section">
            <div className="container">
                <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>What I Edit</h2>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <h3>{service.title}</h3>
                            <ul>
                                {service.features.map((feature, idx) => (
                                    <li key={idx}>{feature}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
