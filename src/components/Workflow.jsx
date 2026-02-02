import React from 'react';
import './Workflow.css';

const Workflow = () => {
    const steps = [
        "Understand learning goals",
        "Organize and clean footage",
        "Enhance clarity (zoom, callouts, pacing)",
        "Audio polish",
        "Final review & delivery"
    ];

    return (
        <section id="workflow" className="workflow-section">
            <div className="container">
                <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>My Workflow</h2>
                <div className="workflow-steps">
                    {steps.map((step, index) => (
                        <div key={index} className="workflow-step">
                            <div className="step-number">{index + 1}</div>
                            <p className="step-text">{step}</p>
                            {index < steps.length - 1 && <div className="step-connector"></div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Workflow;
