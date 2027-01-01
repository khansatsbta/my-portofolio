import React from 'react';
import {
    TbCompass,
    TbBarbell,
    TbCoffee,
    TbDeviceGamepad2,
    TbMoonStars,
} from 'react-icons/tb';

const PERSONAL_TRAITS = [
    {
        icon: TbCompass,
        accent: true,
        label: 'ESTP personality',
        note: 'Energetic & action-oriented',
    },
    {
        icon: TbBarbell,
        accent: false,
        label: 'Fitness enthusiast',
        note: 'Disciplined & consistent',
    },
    {
        icon: TbCoffee,
        accent: true,
        label: 'Powered by latte',
        note: 'Essential coding fuel',
    },
    {
        icon: TbDeviceGamepad2,
        accent: false,
        label: 'Indie rock & gaming',
        note: 'How I unwind after work',
    },
    {
        icon: TbMoonStars,
        accent: true,
        label: 'Night owl coder',
        note: 'Best commits happen at 2 AM',
    },
];

const About = () => {
    return (
        <section id="about" style={{ width: '100%', overflow: 'hidden' }}>
            <div className="dark-section marquee-band">
                <div className="marquee-container" aria-hidden="true">
                    <div className="marquee-content">
                        about . about . about . about . about . about . about . about . about . about .{' '}
                    </div>
                </div>
            </div>

            <div className="section-padding" style={{ backgroundColor: 'var(--bg-color)' }}>
                <div className="about-grid">
                    <div>
                        <h2
                            style={{
                                fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
                                fontWeight: 800,
                                marginBottom: '2rem',
                                lineHeight: 1.02,
                                letterSpacing: '-0.03em',
                            }}
                        >
                            beyond <br /> the{' '}
                            <span
                                className="serif-text"
                                style={{ color: 'var(--accent-text)', fontSize: 'clamp(2.75rem, 6.5vw, 4rem)' }}
                            >
                                code
                            </span>
                        </h2>

                        <p
                            style={{
                                fontSize: '1.1rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '1.4rem',
                                lineHeight: 1.7,
                            }}
                        >
                            As a Data &amp; AI Engineer, I design and run end-to-end data pipelines and applied AI systems. Working in both native Indonesian and advanced English, I use Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and Knowledge Graphs to turn raw data into reliable automated workflows.
                        </p>
                        <p
                            style={{
                                fontSize: '1.1rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '1.4rem',
                                lineHeight: 1.7,
                            }}
                        >
                            I collaborate closely with product, engineering, and business teams so the underlying data infrastructure directly supports what the AI models need in production, from ingestion and cleaning to automated execution.
                        </p>
                        <p
                            style={{
                                fontSize: '1.1rem',
                                color: 'var(--text-secondary)',
                                lineHeight: 1.7,
                            }}
                        >
                            Day to day, I focus on reliability and maintainability: building custom Model Context Protocol (MCP) server tools for AI agents, maintaining high-throughput web and social media crawlers, and writing clear pipeline architecture docs so teams can operate systems with confidence.
                        </p>
                    </div>

                    <div
                        style={{
                            borderTop: '3px solid var(--border-strong)',
                            paddingTop: '1.75rem',
                        }}
                    >
                        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '2rem' }}>
                            Personal traits
                        </h3>

                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            {PERSONAL_TRAITS.map((trait, idx) => {
                                const Icon = trait.icon;
                                const isLast = idx === PERSONAL_TRAITS.length - 1;
                                return (
                                    <li
                                        key={trait.label}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            borderBottom: isLast ? 'none' : '1px solid var(--border-subtle)',
                                            paddingBottom: isLast ? 0 : '1.25rem',
                                            flexWrap: 'wrap',
                                        }}
                                    >
                                        <Icon
                                            size={24}
                                            color={trait.accent ? 'var(--accent-text)' : 'var(--text-primary)'}
                                            aria-hidden="true"
                                            style={{ flexShrink: 0 }}
                                        />
                                        <span style={{ fontSize: '1.05rem', fontWeight: 700 }}>{trait.label}</span>
                                        <span
                                            style={{
                                                marginLeft: 'auto',
                                                color: 'var(--text-secondary)',
                                                fontStyle: 'italic',
                                                fontSize: '0.95rem',
                                            }}
                                        >
                                            {trait.note}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
