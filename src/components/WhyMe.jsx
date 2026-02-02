import './WhyMe.css';
import { FaCheckCircle } from 'react-icons/fa';

const WhyMe = () => {
    return (
        <section id="why-me" className="whyme-section">
            <div className="container whyme-content">
                <div className="whyme-text">
                    <h2>Why My Editing Works for Learning</h2>
                    <div className="whyme-grid">
                        {[
                            "I edit for understanding, not entertainment",
                            "I remove confusion and dead time",
                            "I keep visuals consistent and calm",
                            "I reduce learner fatigue",
                            "I follow instructions precisely"
                        ].map((item, index) => (
                            <div key={index} className="whyme-item">
                                <FaCheckCircle className="whyme-icon" />
                                <span className="whyme-label">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="whyme-image-container">
                    <img
                        src="/profile-casual.jpg"
                        alt="Amrita Chandra Das with family"
                        className="whyme-image"
                    />
                </div>
            </div>
        </section>
    );
};

export default WhyMe;
