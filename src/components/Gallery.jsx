import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import '../styles/Gallery.css';

gsap.registerPlugin(ScrollTrigger);

import whaleImg from '../assets/images/whale.png';
import hummingbirdImg from '../assets/images/hummingbird.png';
import snakeImg from '../assets/images/snake.png';
import landscapeImg from '../assets/images/landscape.png';

const images = [
    { src: whaleImg, title: 'Recent Work' },
    { src: hummingbirdImg, title: 'Portfolio Highlight' },
    { src: snakeImg, title: 'Nature Detail' },
    { src: landscapeImg, title: 'Captured Moment' },
    { src: whaleImg, title: 'Wild Beauty' },
    { src: snakeImg, title: 'Serenity' },
    { src: landscapeImg, title: 'Atmosphere' },
    { src: hummingbirdImg, title: 'Light & Shadow' },
    { src: whaleImg, title: 'Perspective' },
];

const Gallery = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        const items = gsap.utils.toArray('.gallery-item');

        items.forEach((item, i) => {
            gsap.to(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
                delay: (i % 3) * 0.1 // Stagger based on column index roughly
            });
        });

    }, { scope: containerRef });

    return (
        <section className="gallery-section" id="gallery" ref={containerRef}>
            <div className="container">
                <div className="gallery-header">
                    <h2 className="gallery-title">Selected Works</h2>
                    <p className="gallery-subtitle">A Glimpse into the Wild</p>
                </div>
                <div className="gallery-grid">
                    {images.map((img, index) => (
                        <div key={index} className="gallery-item">
                            <img src={img.src} alt={img.title} className="gallery-img" loading="lazy" />
                            <div className="gallery-overlay">
                                <span className="gallery-caption">{img.title}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
