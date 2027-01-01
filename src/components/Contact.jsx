import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="section-padding" style={{ paddingBottom: '5rem' }}>
            <div
                style={{
                    textAlign: 'center',
                    maxWidth: '900px',
                    margin: '0 auto',
                    padding: 'clamp(2.5rem, 6vw, 4.5rem) 0',
                    borderTop: '4px solid var(--border-strong)',
                    borderBottom: '4px solid var(--border-strong)',
                }}
            >
                <h2 className="text-huge" style={{ marginBottom: '2rem', lineHeight: 0.95 }}>
                    let&apos;s <br />
                    <span className="serif-text" style={{ color: 'var(--accent-text)' }}>
                        connect.
                    </span>
                </h2>
                <p
                    style={{
                        color: 'var(--text-secondary)',
                        marginBottom: '2.75rem',
                        fontSize: 'clamp(1.05rem, 2.2vw, 1.2rem)',
                        lineHeight: 1.65,
                        maxWidth: '640px',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                    }}
                >
                    Looking for a Data Engineer, AI Engineer, or Data Scientist, or have a project you want to collaborate on? Send me an email or reach out below.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
                    <a
                        href="mailto:khansatsabita17@gmail.com"
                        className="btn-primary"
                        style={{ fontSize: '1.1rem', padding: '16px 44px' }}
                    >
                        Email me
                    </a>

                    <div className="contact-social-links">
                        <a
                            href="https://linkedin.com/in/khansatsbta"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-social-link"
                        >
                            LinkedIn
                        </a>
                        <a
                            href="https://github.com/khansatsbta"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-social-link"
                        >
                            GitHub
                        </a>
                        <a
                            href="https://gitlab.com/khansatsbta"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-social-link"
                        >
                            GitLab
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
