import React from 'react';
import { TbMapPin, TbArrowUpRight } from 'react-icons/tb';

const Hero = () => {
    return (
        <section id="home" className="section-padding hero-section">
            <div className="hero-grid">
                <div style={{ zIndex: 2 }}>
                    <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span className="serif-text" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
                            Hey, there
                        </span>
                        <div style={{ width: '56px', height: '1px', backgroundColor: 'var(--text-primary)' }} />
                    </div>

                    <h1 className="text-huge" style={{ marginBottom: '1.5rem' }}>
                        khansa <br /> tsabita.
                    </h1>

                    <p
                        style={{
                            maxWidth: '470px',
                            fontSize: '1.125rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '2.5rem',
                            lineHeight: 1.65,
                        }}
                    >
                        I am a Data &amp; AI Engineer building ETL pipelines, web crawlers, and applied LLM and RAG systems for production teams.
                    </p>

                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '2.25rem', fontWeight: 800, lineHeight: 1 }}>2+</span>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                                Years experience
                            </span>
                        </div>
                        <div style={{ width: '1px', height: '40px', backgroundColor: 'var(--border-subtle)' }} />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '2.25rem', fontWeight: 800, lineHeight: 1 }}>10+</span>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                                Projects
                            </span>
                        </div>

                        <a
                            href="#projects"
                            className="hero-scroll-btn"
                            aria-label="Scroll to projects section"
                        >
                            <TbArrowUpRight size={26} aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }}>
                        <div
                            className="artsy-shape-2"
                            style={{
                                width: '100%',
                                aspectRatio: '4 / 5',
                                backgroundColor: 'var(--accent-color)',
                                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                            }}
                        >
                            <img
                                src="/profile.jpg"
                                alt="Portrait of Khansa Tsabita"
                                width={420}
                                height={525}
                                fetchPriority="high"
                                className="image-cover"
                                style={{
                                    opacity: 0.96,
                                    filter: 'grayscale(25%) contrast(108%)',
                                    transition: 'filter 0.4s ease',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.filter = 'grayscale(0%) contrast(100%)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.filter = 'grayscale(25%) contrast(108%)';
                                }}
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        </div>

                        <div className="hero-location-tag">
                            <TbMapPin size={20} color="var(--accent-text)" aria-hidden="true" />
                            <span>Jakarta / Tangerang</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
