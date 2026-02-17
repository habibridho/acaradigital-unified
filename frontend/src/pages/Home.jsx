import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import './WeddingTemplates.css';

/* ── Get card accent class from template name ── */
const getCardClass = (name) => {
    const n = (name || '').toLowerCase();
    if (n.includes('elegant')) return 'elegant-card';
    if (n.includes('minimalist')) return 'minimalist-card';
    if (n.includes('floral')) return 'floral-card';
    return '';
};

const getTag = (name) => {
    const n = (name || '').toLowerCase();
    if (n.includes('elegant')) return '✨ Luxury';
    if (n.includes('minimalist')) return '◻️ Modern';
    if (n.includes('floral')) return '🌸 Botanical';
    return '📄 Template';
};

const Home = () => {
    const [templates, setTemplates] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/templates')
            .then(res => {
                setTemplates(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', color: '#8a8a8a' }}>
            Loading templates...
        </div>
    );

    return (
        <div className="templates-page">
            <h1>Choose Your Wedding Template</h1>
            <p className="page-subtitle">Each design is crafted to make your special day unforgettable</p>
            <div className="templates-grid">
                {templates.map(template => (
                    <div key={template.id} className={`template-preview-card ${getCardClass(template.name)}`}>
                        <img
                            src={template.preview_image}
                            alt={template.name}
                            className="card-image"
                        />
                        <div className="card-body">
                            <span className="card-tag">{getTag(template.name)}</span>
                            <div className="card-title">{template.name}</div>
                            <div className="card-desc">{template.description}</div>
                            <Link to={`/editor/${template.id}`} className="card-btn">
                                Use This Template →
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
