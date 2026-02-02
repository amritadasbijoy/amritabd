import { FaArrowRight, FaPlayCircle } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <div className="container hero-content">
        <h1 className="hero-name">Amrita Chandra Das</h1>
        <p className="hero-role">Educational Video Editor</p>
        <h2 className="hero-headline">
          Clear, Structured Video Editing<br /> for Online Learning
        </h2>
        <p className="hero-subhead">
          Screencasts • Tutorials • Online Courses
        </p>
        <p className="hero-value">
          I help educators, trainers, and course creators turn raw recordings into easy-to-follow learning experiences.
        </p>
        <div className="hero-buttons">
          <a href="#cta" className="btn btn-primary" style={{ gap: '10px' }}>
            Hire Me <FaArrowRight />
          </a>
          <a href="#workflow" className="btn btn-secondary" style={{ gap: '10px', display: 'inline-flex', alignItems: 'center' }}>
            <FaPlayCircle /> See How I Work
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
