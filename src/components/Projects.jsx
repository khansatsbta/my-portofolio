import React, { useEffect, useRef, useState } from 'react';
import { TbChevronLeft, TbChevronRight, TbX } from 'react-icons/tb';
import RevealOnScroll from './RevealOnScroll';
import { trapFocus } from '../utils/focusTrap';

const projects = [
    {
        title: 'Autonomous AI Content Pipeline',
        featured: true,
        tech: ['Python', 'Requests', 'BeautifulSoup', 'Regex', 'Qwen LLM', 'Transformers', 'PEFT', 'TRL', 'Streamlit', 'WordPress / LinkedIn / Instagram API', 'Docker', 'PostgreSQL'],
        images: ['/project1.png', '/project1-article.png'],
        desc: 'Automated news scraping, fine-tuned LLM drafting, and multi-channel publishing monitored from a Streamlit dashboard.',
        details: [
            'Built an end-to-end pipeline that scrapes real-time news and drafts readable, SEO-structured articles.',
            'Fine-tuned Qwen LLM with PEFT and TRL to match natural editorial writing styles.',
            'Connected automated publishing workflows to WordPress, LinkedIn, and Instagram APIs.',
            'Built a Streamlit dashboard to monitor pipeline runs and review published output.'
        ]
    },
    {
        title: 'BNSP Licensing Automation',
        tech: ['JavaScript', 'Node.js', 'Selenium', 'Frontend Injection', 'Automation'],
        image: '/project3.png',
        desc: 'Browser automation connecting internal records to the BNSP certification portal for form submission and document uploads.',
        details: [
            'Built a JavaScript and Selenium bot linking internal databases directly to the BNSP portal.',
            'Automated login, multi-step form entry, and document uploads for certification requests.',
            'Implemented browser-side DOM injection to handle file uploads on portals without a public API.',
            'Reduced manual data entry time and submission typos across recurring compliance filings.'
        ]
    },
    {
        title: 'B2B Lead Gen Pipeline',
        tech: ['Python', 'Selenium', 'Requests', 'BeautifulSoup', 'Regex', 'OCR', 'ThreadPool', 'MySQL', 'Docker'],
        image: '/project2.png',
        desc: 'Multi-threaded scraping and OCR enrichment pipeline collecting B2B leads from PDDIKTI records and social profiles.',
        details: [
            'Built an automated scraper targeting university records (PDDIKTI) to compile structured B2B lead lists.',
            'Used multi-threaded Python workers to enrich records with public social media data.',
            'Added OCR extraction to parse contact details directly from Instagram post images.',
            'Stored cleaned and deduplicated records in MySQL for the marketing team.'
        ]
    },
    {
        title: 'Gov Info Retrieval Bot',
        tech: ['Python', 'TypeScript', 'Selenium', 'Requests', 'BeautifulSoup', 'ChromaDB', 'LangChain', 'FastAPI', 'Docker'],
        image: '/project_gov_bot.png',
        desc: 'RAG assistant backed by a custom-scraped knowledge base for querying complex public sector websites.',
        details: [
            'Built a RAG agent to simplify information lookup across deeply nested government websites.',
            'Scraped and indexed public portal pages into ChromaDB for semantic retrieval.',
            'Exposed a conversational interface via FastAPI so users can ask direct questions instead of clicking through menus.'
        ]
    },
    {
        title: 'Financial System & AI OCR',
        tech: ['Python', 'OCR', 'Flask', 'MySQL'],
        image: '/project_finance_ocr.png',
        desc: 'Real-time budget tracking system using AI OCR to parse invoices and alert finance teams on overspending.',
        details: [
            'Built a full-cycle budget tracking application backed by Flask and MySQL.',
            'Integrated an AI OCR parser to extract line items and totals from uploaded invoices.',
            'Added real-time budget comparison checks that flag overages for the finance team.'
        ]
    },
    {
        title: 'Payroll Processing System',
        tech: ['Python', 'MySQL', 'Flask', 'Automation'],
        image: '/project_payroll.png',
        desc: 'Automated payroll platform calculating base pay, attendance deductions, overtime rules, and PPh 21 tax compliance.',
        details: [
            'Automated base salary, attendance deductions, and multi-tier overtime calculations.',
            'Implemented Indonesian PPh 21 tax calculation modules to keep payroll compliant.',
            'Reduced manual spreadsheet work and calculation errors during monthly payroll runs.'
        ]
    },
    {
        title: 'AI Location Credit Scoring',
        tech: ['Python', 'Faker', 'PyCaret', 'Django', 'Tableau'],
        image: '/project_credit_score.png',
        desc: 'Credit risk model predicting default likelihood from user movement patterns and location stability metrics.',
        details: [
            'Developed a credit scoring model reaching 96% accuracy using geolocation and movement stability features.',
            'Combined GPS, social, and cell-tower signals to represent behavioral stability.',
            'Built interactive Tableau maps to explain feature patterns to business stakeholders.',
            'Served predictions through a Django API for frontend integration.'
        ]
    },
    {
        title: 'FAQ RAG Chatbot',
        tech: ['DeepSeek', 'Ollama', 'LangChain', 'FAISS', 'Docker', 'Streamlit'],
        image: '/project-nawa.jpeg',
        desc: 'Local-embedding FAQ chatbot using Ollama, FAISS, and DeepSeek for direct question answering.',
        details: [
            'Built a RAG chatbot that answers company FAQ queries directly from indexed documentation.',
            'Combined Ollama embedding models with local FAISS vector search for fast retrieval.',
            'Packaged the full Streamlit and LangChain stack in Docker for repeatable deployment.'
        ]
    },
    {
        title: 'Recraftify - Waste AI',
        tech: ['TensorFlow', 'MobileNetV2', 'Flask', 'Python'],
        image: '/project-re.jpeg',
        desc: 'Multi-class waste classification model (95% accuracy) trained on 23,000+ labeled images for the Recraftify app.',
        details: [
            'Led model development for the Recraftify mobile app to classify household waste categories.',
            'Collected and manually labeled a custom dataset of over 23,000 waste images.',
            'Fine-tuned a MobileNetV2 model in TensorFlow, achieving 95% classification accuracy.',
            'Deployed the trained model behind a Flask REST API for real-time mobile inference.'
        ]
    },
    {
        title: 'WhatsApp RAG Bot',
        tech: ['Twilio', 'OpenAI', 'LangChain', 'FAISS', 'AWS', 'Flask'],
        image: '/project-warag.jpeg',
        desc: 'Real-time WhatsApp customer support bot that retrieves answers from company PDFs via Twilio and OpenAI.',
        details: [
            'Connected a PDF RAG pipeline directly to WhatsApp using Twilio webhooks and the OpenAI API.',
            'Indexed PDF documents with FAISS for rapid retrieval during live customer chats.',
            'Hosted the Flask backend on AWS for continuous 24/7 operation.'
        ]
    },
    {
        title: 'Sentiment Analysis',
        tech: ['TensorFlow', 'LSTM', 'Regex', 'Scikit-learn', 'Python'],
        image: '/project_sentiment.png',
        desc: 'LSTM text classifier reaching 92% accuracy on cellular service provider customer tweets.',
        details: [
            'Cleaned and preprocessed customer tweet datasets covering cellular service providers.',
            'Trained a TensorFlow LSTM classifier to separate positive and negative feedback automatically.',
            'Achieved 92% accuracy to surface customer satisfaction trends without manual tagging.'
        ]
    },
    {
        title: 'Coursera Analysis',
        tech: ['Scrapy', 'DeepSeek', 'NLTK', 'Scikit-learn', 'SciPy'],
        image: '/project_coursera.png',
        desc: 'End-to-end service quality study classifying 1,308 Coursera reviews into SERVQUAL dimensions and sentiment.',
        details: [
            'Scraped and analyzed 1,308 Coursera user reviews to evaluate platform service quality.',
            'Used DeepSeek LLM workflows to map qualitative feedback into 5 SERVQUAL dimensions and 3 sentiment classes.',
            'Validated the statistical relationship using Multinomial Logistic Regression.'
        ]
    }
];

const ProjectModal = ({ project, onClose }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const dialogRef = useRef(null);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        const release = trapFocus(dialogRef.current, onClose);
        return () => {
            release();
            document.body.style.overflow = '';
        };
    }, [onClose]);

    const images = project.images || (project.image ? [project.image] : []);

    const nextImage = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                className="modal-panel"
                style={{ maxWidth: '640px' }}
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        marginBottom: '1.25rem',
                    }}
                >
                    <h3
                        id="project-modal-title"
                        style={{ fontSize: 'clamp(1.4rem, 3.5vw, 1.8rem)', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2 }}
                    >
                        {project.title}
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="modal-icon-btn"
                        aria-label="Close project details"
                        style={{ flexShrink: 0 }}
                    >
                        <TbX size={20} aria-hidden="true" />
                    </button>
                </div>

                {images.length > 0 && (
                    <div
                        style={{
                            width: '100%',
                            aspectRatio: '16 / 10',
                            marginBottom: '1.5rem',
                            borderRadius: 'var(--radius-input)',
                            overflow: 'hidden',
                            border: '1px solid var(--border-subtle)',
                            position: 'relative',
                            backgroundColor: 'var(--surface-elevated)',
                        }}
                    >
                        <img
                            src={images[currentImageIndex]}
                            alt={`${project.title} screenshot ${currentImageIndex + 1} of ${images.length}`}
                            width={640}
                            height={400}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />

                        {images.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={prevImage}
                                    aria-label="Previous screenshot"
                                    style={{
                                        position: 'absolute',
                                        left: '10px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'rgba(18, 18, 18, 0.78)',
                                        color: '#f8f7f4',
                                        border: '1px solid rgba(248, 247, 244, 0.35)',
                                        borderRadius: '50%',
                                        width: '44px',
                                        height: '44px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <TbChevronLeft size={22} aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    onClick={nextImage}
                                    aria-label="Next screenshot"
                                    style={{
                                        position: 'absolute',
                                        right: '10px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'rgba(18, 18, 18, 0.78)',
                                        color: '#f8f7f4',
                                        border: '1px solid rgba(248, 247, 244, 0.35)',
                                        borderRadius: '50%',
                                        width: '44px',
                                        height: '44px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <TbChevronRight size={22} aria-hidden="true" />
                                </button>
                                <div
                                    aria-hidden="true"
                                    style={{
                                        position: 'absolute',
                                        bottom: '10px',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        display: 'flex',
                                        gap: '8px',
                                        padding: '4px 10px',
                                        borderRadius: 'var(--radius-pill)',
                                        backgroundColor: 'rgba(18, 18, 18, 0.65)',
                                    }}
                                >
                                    {images.map((_, idx) => (
                                        <span
                                            key={idx}
                                            style={{
                                                width: '8px',
                                                height: '8px',
                                                borderRadius: '50%',
                                                backgroundColor: idx === currentImageIndex ? 'var(--accent-color)' : '#f8f7f4',
                                                opacity: idx === currentImageIndex ? 1 : 0.45,
                                            }}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    {project.tech.map((t) => (
                        <span key={t} className="skill-chip" style={{ fontSize: '0.82rem', padding: '4px 10px' }}>
                            {t}
                        </span>
                    ))}
                </div>

                <p style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '1.05rem', lineHeight: 1.65 }}>
                    {project.desc}
                </p>

                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.85rem', fontSize: '1.1rem', fontWeight: 800 }}>
                        Key highlights
                    </h4>
                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.35rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                        {project.details.map((detail, i) => (
                            <li key={i} style={{ marginBottom: '0.65rem' }}>{detail}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="section-padding" style={{ backgroundColor: 'var(--bg-color)' }}>
            <div style={{ marginBottom: '3.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2 className="text-huge" style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    visual <br /> <span style={{ color: 'var(--accent-text)' }}>portfolio.</span>
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '520px', textAlign: 'center' }}>
                    Selected data pipelines, AI models, and automation systems. Select any project for full details.
                </p>
            </div>

            <div className="projects-grid">
                {projects.map((proj, index) => {
                    const thumbSrc = proj.images ? proj.images[0] : proj.image;
                    const isFeatured = Boolean(proj.featured);
                    return (
                        <div
                            key={proj.title}
                            className={isFeatured ? 'project-card-featured' : undefined}
                        >
                            <RevealOnScroll delay={Math.min((index % 3) * 0.06, 0.12)}>
                                <article style={{ height: '100%' }}>
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(proj)}
                                    className="project-card-btn"
                                    aria-label={`View details for ${proj.title}`}
                                >
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.85rem', marginBottom: '0.9rem' }}>
                                        <span
                                            aria-hidden="true"
                                            className="serif-text"
                                            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text-muted)', lineHeight: 1 }}
                                        >
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <h3 style={{ fontSize: isFeatured ? 'clamp(1.5rem, 3vw, 2rem)' : '1.45rem', fontWeight: 800, lineHeight: 1.15 }}>
                                            {proj.title}
                                        </h3>
                                    </div>

                                    <div
                                        className="artsy-shape-1"
                                        style={{
                                            width: '100%',
                                            aspectRatio: isFeatured ? '16 / 9' : '4 / 3',
                                            marginBottom: '1.25rem',
                                            backgroundColor: 'var(--surface-elevated)',
                                            border: '1px solid var(--border-subtle)',
                                        }}
                                    >
                                        <img
                                            src={thumbSrc}
                                            alt={proj.title}
                                            width={isFeatured ? 800 : 480}
                                            height={isFeatured ? 450 : 360}
                                            loading="lazy"
                                            className="project-thumb"
                                        />
                                    </div>

                                    <p style={{ color: 'var(--text-secondary)', flexGrow: 1, marginBottom: '1.1rem', fontSize: '1rem', lineHeight: 1.6 }}>
                                        {proj.desc}
                                    </p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
                                        {proj.tech.slice(0, 4).map((t) => (
                                            <span key={t} className="skill-chip" style={{ fontSize: '0.78rem', padding: '4px 9px' }}>
                                                {t}
                                            </span>
                                        ))}
                                        {proj.tech.length > 4 && (
                                            <span
                                                style={{
                                                    fontSize: '0.78rem',
                                                    fontWeight: 700,
                                                    color: 'var(--accent-text)',
                                                    padding: '4px 6px',
                                                }}
                                            >
                                                +{proj.tech.length - 4} more
                                            </span>
                                        )}
                                    </div>
                                </button>
                                </article>
                            </RevealOnScroll>
                        </div>
                    );
                })}
            </div>

            {selectedProject && (
                <ProjectModal
                    key={selectedProject.title}
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </section>
    );
};

export default Projects;
