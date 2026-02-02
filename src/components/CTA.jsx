import React from 'react';
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaTelegramPlane } from 'react-icons/fa';
import { SiUpwork, SiFiverr } from 'react-icons/si';

const CTA = () => {
    return (
        <section id="cta" style={{ textAlign: 'center', padding: '100px 20px', background: 'linear-gradient(to bottom, var(--color-bg), var(--color-surface))' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                Let’s Turn Your Knowledge Into<br /> Clear Learning Videos
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)', marginBottom: '2.5rem' }}>
                If you need a reliable editor for educational content, I’m ready to help.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                {/* Primary Actions */}
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <a href="mailto:amrita.bijoy@gmail.com" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FaEnvelope /> Start a Project
                    </a>
                    <a href="https://wa.me/8801829604705" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FaWhatsapp /> WhatsApp
                    </a>
                    <a href="https://t.me/+8801829604705" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FaTelegramPlane /> Telegram
                    </a>
                </div>

                {/* Marketplace Links */}
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '10px' }}>
                    <a href="https://www.upwork.com/freelancers/amritachandradas" target="_blank" rel="noopener noreferrer" className="btn btn-outline-sm">
                        <SiUpwork /> Upwork
                    </a>
                    <a href="https://www.fiverr.com/sellers/amritadasbijoy1/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-sm">
                        <SiFiverr /> Fiverr
                    </a>
                </div>

                {/* LinkedIn */}
                <div style={{ marginTop: '10px' }}>
                    <a href="https://www.linkedin.com/in/amritabijoy/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <FaLinkedin /> Connect on LinkedIn
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CTA;
