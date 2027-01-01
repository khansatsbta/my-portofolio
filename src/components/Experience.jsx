import React from 'react';

const experiences = [
    {
        company: 'PT eBdesk Technology',
        roles: [
            {
                title: 'Data Engineer (AI Native Division)',
                period: 'September 2026 - Present',
                description: [
                    'Build and maintain end-to-end ETL and real-time streaming pipelines that prepare structured and unstructured data for AI workflows.',
                    'Develop web and social media crawlers to collect, clean, and process targeted data by keyword, account, and persona.',
                    'Research and build custom MCP server tools and internal utilities for AI agents, including search, data aggregation, and sandboxed scraping.',
                    'Developed an autonomous mobile agent for social media platforms that handles persona-based feed shaping, engagement (likes, comments, follows), and automated photo/video posting.'
                ]
            },
            {
                title: 'Data Engineer',
                period: 'January 2026 - September 2026',
                description: [
                    'Managed the full lifecycle of production data pipelines, from real-time streaming ingestion to structured downstream storage.',
                    'Built an automated Root Cause Analysis (RCA) system that maps complex data pipelines into Knowledge Graphs and pairs them with a Chain of Thought (CoT) AI agent to spot anomalies and suggest fixes.',
                    'Developed an automated, high-throughput web scraping infrastructure to collect and standardize unstructured data from external endpoints.',
                    'Engineered backend pipelines for a conversational AI system, connecting live metadata streams with custom MCP tools for tool-calling workflows.'
                ]
            }
        ]
    },
    {
        company: 'PT Multiartha Prima Sejahtera (LSP Digital Marketing)',
        roles: [
            {
                title: 'Data Engineer (Data & AI)',
                period: 'September 2025 - January 2026',
                description: [
                    'Engineered a full payroll processing system automating base pay, attendance deductions, overtime rules, and PPh 21 tax calculations for the finance team.',
                    'Built a real-time budget control system combining AI OCR invoice scanning with automated expenditure checks and overage alerts.',
                    'Architected an automated news-to-WordPress content pipeline using a fine-tuned Qwen LLM for readable SEO articles, monitored through a Streamlit dashboard.',
                    'Built a RAG-based information retrieval agent backed by a custom-scraped knowledge base so users can query public sector websites through chat.'
                ]
            }
        ]
    },
    {
        company: 'M-Knows Consulting',
        roles: [
            {
                title: 'Data Scientist Intern',
                period: 'September 2024 - January 2025',
                description: [
                    'Developed a credit scoring model achieving 96% accuracy by combining user geolocation movement data with stability metrics.',
                    'Built a PDF RAG chatbot with vector similarity indexing and the OpenAI API for fast document search and question answering.',
                    'Created a WhatsApp PDF RAG bot connected to the OpenAI API and Twilio for real-time customer support responses.',
                    'Collaborated with cross-functional engineering and business teams to deliver project milestones on schedule.'
                ]
            }
        ]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="section-padding" style={{ backgroundColor: 'var(--bg-color)' }}>
            <div style={{ marginBottom: '4.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2 className="text-huge" style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    career <br /> <span style={{ color: 'var(--accent-text)' }}>exhibition.</span>
                </h2>
                <div
                    style={{
                        color: 'var(--text-secondary)',
                        fontSize: '1.05rem',
                        maxWidth: '800px',
                        width: '100%',
                        textAlign: 'left',
                        lineHeight: 1.7,
                        marginTop: '1.5rem',
                    }}
                >
                    <h3
                        style={{
                            marginBottom: '1rem',
                            fontWeight: 800,
                            fontSize: '1.15rem',
                            color: 'var(--text-primary)',
                        }}
                    >
                        Experience highlights
                    </h3>
                    <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.7rem', listStyleType: 'square' }}>
                        <li>Hands-on experience in data engineering, AI integration, and end-to-end pipeline development</li>
                        <li>Practical expertise in LLMs, RAG, MCP tooling, and agentic workflows</li>
                        <li>Track record building automated financial, payroll, and information retrieval systems</li>
                        <li>Experienced collaborating across engineering, product, and business teams</li>
                        <li>Skilled in Knowledge Graph modeling and Chain of Thought (CoT) reasoning pipelines</li>
                        <li>Native Indonesian and advanced English proficiency</li>
                    </ul>
                </div>
            </div>

            <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
                {experiences.map((exp, index) => (
                    <div
                        key={exp.company}
                        style={{
                            borderBottom: index !== experiences.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                            paddingBottom: index !== experiences.length - 1 ? '3.5rem' : 0,
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '2.25rem', flexWrap: 'wrap' }}>
                            <span
                                aria-hidden="true"
                                style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 900, color: 'var(--text-muted)' }}
                            >
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <h3 className="serif-text" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.4rem)', color: 'var(--text-primary)', fontWeight: 600 }}>
                                {exp.company}
                            </h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                            {exp.roles.map((role) => (
                                <div key={`${role.title}-${role.period}`} style={{ display: 'flex', flexWrap: 'wrap', gap: '1.75rem 2.5rem', alignItems: 'start' }}>
                                    <div style={{ flex: '1 1 250px', borderTop: '3px solid var(--border-strong)', paddingTop: '1rem' }}>
                                        <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.4rem', lineHeight: 1.3 }}>
                                            {role.title}
                                        </h4>
                                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', fontWeight: 600 }}>
                                            {role.period}
                                        </span>
                                    </div>

                                    <div style={{ flex: '2 1 380px', minWidth: 0 }}>
                                        <ul style={{ listStyleType: 'none', color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                                            {role.description.map((item, i) => (
                                                <li key={i} style={{ marginBottom: '1rem', position: 'relative', paddingLeft: '1.75rem' }}>
                                                    <span
                                                        aria-hidden="true"
                                                        style={{
                                                            position: 'absolute',
                                                            left: 0,
                                                            top: '13px',
                                                            width: '12px',
                                                            height: '2px',
                                                            backgroundColor: 'var(--accent-text)',
                                                        }}
                                                    />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
