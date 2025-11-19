import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-copyright">
                    &copy; {new Date().getFullYear()} Diego Mata Gulman. All rights reserved.
                </div>
                <div className="footer-socials">
                    <a href="https://instagram.com/InDiegoslens" target="_blank" rel="noopener noreferrer" className="social-link">
                        Instagram
                    </a>
                    <a href="mailto:contact@diegomata.com" className="social-link">
                        Email
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
