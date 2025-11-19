import React from 'react';
import '../styles/Contact.css';

const Contact = () => {
    return (
        <section className="contact-section" id="contact">
            <div className="container">
                <h2 className="contact-title">Let's Create Together</h2>
                <a href="mailto:contact@diegomata.com" className="contact-cta">
                    Get in Touch
                </a>
            </div>
        </section>
    );
};

export default Contact;
