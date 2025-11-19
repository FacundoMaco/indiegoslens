import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import '../styles/Hero.css';

const Hero = () => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const bgRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.to(bgRef.current, {
            scale: 1,
            duration: 2,
            ease: 'power2.out'
        })
            .to(titleRef.current, {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                stagger: 0.1
            }, '-=1.5')
            .to(subtitleRef.current, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power2.out'
            }, '-=0.5');

    }, { scope: containerRef });

    return (
        <section className="hero" ref={containerRef}>
            <div className="hero-bg">
                <img
                    ref={bgRef}
                    src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2874&auto=format&fit=crop"
                    alt="Misty Peruvian Forest"
                />
            </div>
            <div className="hero-content">
                <h1 className="hero-title" ref={titleRef}>
                    Diego Mata
                </h1>
                <p className="hero-subtitle" ref={subtitleRef}>
                    Fauna & Naturaleza Peruana
                </p>
            </div>
            <div className="scroll-indicator">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
