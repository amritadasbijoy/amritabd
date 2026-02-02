import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container about-content">
                <div className="about-image-container">
                    <img
                        src="/profile.jpg"
                        alt="Amrita Chandra Das"
                        className="about-image"
                    />
                </div>
                <div className="about-text">
                    <h2>About Me</h2>
                    <p>
                        I am a specialist Educational Video Editor who focuses on clarity, pacing, and learner understanding.
                        Unlike general editors, I understand that educational content needs to be easy to follow, not just visually impressive.
                    </p>
                    <p>
                        I work remotely with global clients, helping course creators and trainers efficiently produce high-quality lessons.
                        With a strong technical background, I am comfortable navigating software interfaces and dashboards, making me
                        reliable for long-term course projects.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
