import React from 'react';
import '../styles/Navigation.css';

const Navigation = () => {
    return (
        <nav className="nav">
            <div className="container nav-container">
                <a href="#" className="nav-logo">Diego Mata</a>
                <ul className="nav-links">
                    <li><a href="#gallery" className="nav-link">Work</a></li>
                    <li><a href="#about" className="nav-link">About</a></li>
                    <li><a href="#contact" className="nav-link">Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navigation;
