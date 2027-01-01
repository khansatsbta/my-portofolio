import React from 'react';
import {
    TbStack2,
    TbBrain,
    TbDatabase,
    TbCloud,
    TbServer,
    TbChartBar,
    TbUsers,
    TbWorld,
    TbTerminal,
} from 'react-icons/tb';
import RevealOnScroll from './RevealOnScroll';

const skillsData = [
    {
        category: 'Core competencies',
        featured: true,
        icon: TbStack2,
        items: [
            'Data Pipeline Architecture & ETL',
            'Artificial Intelligence & Machine Learning',
            'Large Language Models (LLMs) & RAG',
            'Web Scraping & Data Ingestion',
            'Vector & Relational Databases',
            'Cloud Platforms',
            'Cross-functional Collaboration',
        ],
    },
    {
        category: 'AI & machine learning',
        icon: TbBrain,
        items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'LangChain', 'Agno', 'Transformers', 'Unsloth', 'vLLM', 'MCP', 'RAG', 'OCR'],
    },
    {
        category: 'Data engineering',
        icon: TbServer,
        items: ['Pandas', 'NumPy', 'Spark', 'Hadoop', 'Apache Airflow', 'Apache Kafka', 'RabbitMQ', 'Beanstalkd', 'Scrapy', 'Selenium', 'Requests', 'BeautifulSoup'],
    },
    {
        category: 'Cloud & DevOps',
        icon: TbCloud,
        items: ['AWS (EC2, S3)', 'GCP', 'Docker', 'Kubernetes', 'Git/GitHub', 'Jenkins'],
    },
    {
        category: 'Backend development',
        icon: TbTerminal,
        items: ['Python', 'Node.js', 'SQL', 'PHP', 'Flask', 'Django', 'FastAPI', 'FastMCP'],
    },
    {
        category: 'Databases',
        icon: TbDatabase,
        items: ['Qdrant', 'FAISS', 'Pinecone', 'ChromaDB', 'MySQL', 'PostgreSQL', 'Elasticsearch', 'MongoDB', 'Clickhouse', 'BigQuery'],
    },
    {
        category: 'Visualization',
        icon: TbChartBar,
        items: ['Tableau', 'Power BI', 'Streamlit'],
    },
    {
        category: 'Soft skills',
        icon: TbUsers,
        items: ['Problem-solving', 'Analytical Thinking', 'Team Collaboration', 'Communication', 'Fast Learner'],
    },
    {
        category: 'Languages',
        icon: TbWorld,
        items: ['Bahasa Indonesia (Native)', 'English (Advanced)'],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="section-padding">
            <h2 className="text-huge" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                tech <br /> <span className="serif-text" style={{ color: 'var(--accent-text)' }}>arsenal.</span>
            </h2>

            <div className="skills-grid">
                {skillsData.map(({ category, featured, icon, items }, index) => (
                    <div key={category} className={featured ? 'skills-featured' : undefined}>
                        <RevealOnScroll delay={Math.min((index % 3) * 0.05, 0.1)}>
                            <div
                                style={{
                                    borderTop: featured ? '3px solid var(--accent-text)' : '2px solid var(--border-strong)',
                                    paddingTop: '1.5rem',
                                    height: '100%',
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.5rem' }}>
                                    {React.createElement(icon, {
                                        size: 22,
                                        color: featured ? 'var(--accent-text)' : 'var(--text-primary)',
                                        'aria-hidden': 'true',
                                        style: { flexShrink: 0 },
                                    })}
                                    <h3 style={{ fontSize: featured ? '1.5rem' : '1.3rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                                        {category}
                                    </h3>
                                </div>

                                <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                                    {items.map((skill) => (
                                        <li
                                            key={skill}
                                            className="skill-chip"
                                            style={
                                                featured
                                                    ? {
                                                          backgroundColor: 'var(--surface-elevated)',
                                                          borderColor: 'var(--border-strong)',
                                                          fontWeight: 700,
                                                      }
                                                    : undefined
                                            }
                                        >
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </RevealOnScroll>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
