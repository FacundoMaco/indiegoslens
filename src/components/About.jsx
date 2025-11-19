import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import '../styles/About.css';

const About = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        const section = containerRef.current;

        gsap.to('.about-content', {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
            },
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out'
        });

        gsap.to('.about-image-wrapper', {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
            },
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            delay: 0.2
        });
    }, { scope: containerRef });

    return (
        <section className="about-section" id="about" ref={containerRef}>
            <div className="container about-container">
                <div className="about-image-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1552168324-d612d77725e3?q=80&w=2000&auto=format&fit=crop"
                        alt="Photographer in action"
                        className="about-img"
                    />
                </div>
                <div className="about-content">
                    <h2 className="about-title">Behind the Lens</h2>
                    <p className="about-text">
                        I am Diego Mata Gulman, a photographer dedicated to capturing the untold stories of Peru's rich biodiversity.
                        From the depths of the Amazon to the peaks of the Andes, my mission is to document the fragile beauty of our natural world.
                    </p>
                    <p className="about-text">
                        My work is an invitation to pause, observe, and appreciate the intricate details of fauna y naturaleza that often go unnoticed.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
