import React from 'react';
import { FaLinkedin, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { SiUpwork, SiFiverr } from 'react-icons/si';

const Footer = () => {
    return (
        <footer style={{
            textAlign: 'center',
            padding: '40px 20px',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.9rem',
            backgroundColor: 'var(--color-surface)'
        }}>
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center', gap: '25px', fontSize: '1.2rem' }}>
                <a href="https://www.linkedin.com/in/amritabijoy/" target="_blank" rel="noopener noreferrer" title="LinkedIn" style={{ color: 'var(--color-text-secondary)', transition: 'color 0.3s' }}>
                    <FaLinkedin />
                </a>
                <a href="https://www.upwork.com/freelancers/amritachandradas" target="_blank" rel="noopener noreferrer" title="Upwork" style={{ color: 'var(--color-text-secondary)', transition: 'color 0.3s' }}>
                    <SiUpwork />
                </a>
                <a href="https://www.fiverr.com/sellers/amritadasbijoy1/" target="_blank" rel="noopener noreferrer" title="Fiverr" style={{ color: 'var(--color-text-secondary)', transition: 'color 0.3s' }}>
                    <SiFiverr />
                </a>
                <a href="https://wa.me/8801829604705" target="_blank" rel="noopener noreferrer" title="WhatsApp" style={{ color: 'var(--color-text-secondary)', transition: 'color 0.3s' }}>
                    <FaWhatsapp />
                </a>
                <a href="mailto:amrita.bijoy@gmail.com" title="Email" style={{ color: 'var(--color-text-secondary)', transition: 'color 0.3s' }}>
                    <FaEnvelope />
                </a>
            </div>
            <p style={{ marginBottom: '5px', fontWeight: 'bold', color: '#fff' }}>Amrita Chandra Das</p>
            <p style={{ marginBottom: '5px' }}>Educational Video Editor</p>
            <p>Bangladesh • Remote Worldwide</p>
        </footer>
    );
};

export default Footer;
