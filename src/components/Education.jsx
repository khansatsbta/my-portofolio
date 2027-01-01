import React from 'react';

const Education = () => {
    return (
        <section id="education" className="section-padding dark-section">
            <h2
                className="text-huge"
                style={{ textAlign: 'center', marginBottom: '4rem', color: 'var(--dark-section-text)' }}
            >
                academic <br />{' '}
                <span className="serif-text" style={{ color: 'var(--dark-section-accent)' }}>
                    background.
                </span>
            </h2>

            <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                <div style={{ borderBottom: '1px solid rgba(248, 247, 244, 0.16)', paddingBottom: '3rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem 2rem' }}>
                        <div>
                            <h3 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', fontWeight: 800 }}>
                                Universitas Negeri Semarang
                            </h3>
                            <p
                                className="serif-text"
                                style={{ fontSize: '1.35rem', color: 'var(--dark-section-accent)', marginTop: '0.4rem' }}
                            >
                                Computer Science, Information Systems
                            </p>
                        </div>
                        <div style={{ textAlign: 'left', minWidth: '160px' }}>
                            <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>August 2021 - July 2025</span>
                            <p style={{ fontSize: '1.05rem', marginTop: '0.4rem', color: 'var(--dark-section-secondary)' }}>
                                GPA: 3.74 / 4.00
                            </p>
                        </div>
                    </div>
                </div>

                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem 2rem' }}>
                        <div>
                            <h3 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', fontWeight: 800 }}>
                                Bangkit Academy
                            </h3>
                            <p
                                className="serif-text"
                                style={{ fontSize: '1.35rem', color: 'var(--dark-section-accent)', marginTop: '0.4rem' }}
                            >
                                Machine Learning Cohort
                            </p>
                        </div>
                        <div style={{ textAlign: 'left', minWidth: '160px' }}>
                            <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>August 2023 - January 2024</span>
                            <p style={{ fontSize: '1.05rem', marginTop: '0.4rem', color: 'var(--dark-section-secondary)' }}>
                                Independent Study
                            </p>
                        </div>
                    </div>
                    <p
                        style={{
                            marginTop: '1.25rem',
                            fontSize: '1.1rem',
                            lineHeight: 1.65,
                            color: 'var(--dark-section-secondary)',
                            maxWidth: '640px',
                        }}
                    >
                        Hands-on study in machine learning, data analytics, and project delivery using TensorFlow.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Education;
