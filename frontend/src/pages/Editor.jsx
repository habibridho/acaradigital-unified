import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthModal from '../components/AuthModal';
import api from '../api';
import './WeddingTemplates.css';

/* ── Helper: get theme class from template name ── */
const getThemeClass = (name) => {
    const n = (name || '').toLowerCase();
    if (n.includes('elegant')) return 'theme-elegant';
    if (n.includes('minimalist')) return 'theme-minimalist';
    if (n.includes('floral')) return 'theme-floral';
    return '';
};

/* ── Countdown Hook ── */
const useCountdown = (targetDate) => {
    const calculate = useCallback(() => {
        const diff = new Date(targetDate) - new Date();
        if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        return {
            days: Math.floor(diff / (1000 * 60 * 60 * 24)),
            hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((diff / (1000 * 60)) % 60),
            seconds: Math.floor((diff / 1000) % 60),
        };
    }, [targetDate]);

    const [time, setTime] = useState(calculate);

    useEffect(() => {
        const id = setInterval(() => setTime(calculate()), 1000);
        return () => clearInterval(id);
    }, [calculate]);

    return time;
};

/* ── Countdown Preview Component ── */
const CountdownPreview = ({ eventDate, title }) => {
    const { days, hours, minutes, seconds } = useCountdown(eventDate);
    return (
        <div className="countdown-section">
            <h2>{title || 'Counting Down'}</h2>
            <div className="countdown-grid">
                <div className="countdown-item">
                    <span className="number">{days}</span>
                    <span className="label">Days</span>
                </div>
                <div className="countdown-item">
                    <span className="number">{hours}</span>
                    <span className="label">Hours</span>
                </div>
                <div className="countdown-item">
                    <span className="number">{minutes}</span>
                    <span className="label">Minutes</span>
                </div>
                <div className="countdown-item">
                    <span className="number">{seconds}</span>
                    <span className="label">Seconds</span>
                </div>
            </div>
        </div>
    );
};

const Editor = () => {
    const { templateId, slug: eventSlug } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated, logout, user } = useAuth();
    const [template, setTemplate] = useState(null);
    const [sections, setSections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [existingEvent, setExistingEvent] = useState(null); // For edit mode

    useEffect(() => {
        if (eventSlug) {
            // Edit mode: load saved event data
            api.get(`/events/${eventSlug}/preview`)
                .then(res => {
                    const event = res.data;
                    setExistingEvent(event);
                    if (event.content && event.content.sections) {
                        setSections(JSON.parse(JSON.stringify(event.content.sections)));
                    }
                    // Also load template info for preview styling
                    return api.get('/templates').then(tRes => {
                        const found = tRes.data.find(t => t.id === event.template_id);
                        if (found) setTemplate(found);
                        setLoading(false);
                    });
                })
                .catch(err => {
                    console.error(err);
                    if (err.response && err.response.status === 401) {
                        navigate('/');
                        return;
                    }
                    setLoading(false);
                });
        } else {
            // New mode: load template defaults
            api.get('/templates')
                .then(res => {
                    const found = res.data.find(t => t.id === templateId);
                    if (found) {
                        setTemplate(found);
                        if (found.structure && found.structure.sections) {
                            setSections(JSON.parse(JSON.stringify(found.structure.sections)));
                        }
                    }
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [templateId, eventSlug, navigate]);

    const handleInputChange = (sectionIndex, field, value) => {
        const updatedSections = [...sections];
        updatedSections[sectionIndex] = { ...updatedSections[sectionIndex], [field]: value };
        setSections(updatedSections);
    };

    const saveEvent = () => {
        if (!template) return;

        if (existingEvent) {
            // Update existing event
            api.put(`/events/${existingEvent.id}`, {
                content: { sections },
            })
                .then(() => {
                    navigate(`/preview/${existingEvent.slug}`);
                })
                .catch(err => {
                    console.error("Failed to update event:", err);
                    alert("Gagal menyimpan. Silakan coba lagi.");
                });
        } else {
            // Create new event
            const eventData = {
                title: `My ${template.name}`,
                template_id: template.id,
                slug: `event-${Date.now()}`,
                content: { sections },
                is_published: false
            };

            api.post('/events', eventData)
                .then(res => {
                    const newSlug = res.data.slug || eventData.slug;
                    navigate(`/preview/${newSlug}`);
                })
                .catch(err => {
                    console.error("Failed to save event:", err);
                    alert("Gagal menyimpan. Silakan coba lagi.");
                });
        }
    };

    const handleSave = () => {
        if (isAuthenticated()) {
            saveEvent();
        } else {
            setShowAuthModal(true);
        }
    };

    const handleAuthSuccess = () => {
        setShowAuthModal(false);
        saveEvent();
    };

    /* ── Label formatting ── */
    const formatLabel = (key) => {
        return key
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, s => s.toUpperCase());
    };

    /* ── Render a single section preview ── */
    const renderSectionPreview = (section, index) => {
        switch (section.type) {
            case 'hero':
                return (
                    <div key={index} className="hero-section">
                        <h1>{section.title}</h1>
                        {section.subtitle && <p className="hero-subtitle">{section.subtitle}</p>}
                        <div className="hero-ornament"></div>
                    </div>
                );
            case 'hero_minimal':
                return (
                    <div key={index} className="hero-section">
                        <h1>{section.title}</h1>
                        {section.subtitle && <p className="hero-subtitle">{section.subtitle}</p>}
                        <div className="hero-ornament"></div>
                    </div>
                );
            case 'couple_profile':
                return (
                    <div key={index} className="couple-profile-section">
                        <h2>The Happy Couple</h2>
                        <p className="couple-subtitle">Two souls, one journey</p>
                        <div className="couple-profile-cards">
                            <div className="couple-card">
                                <div className="photo-frame">
                                    {section.groomPhoto ? (
                                        <img src={section.groomPhoto} alt={section.groom} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                    ) : '🤵'}
                                </div>
                                <div className="name">{section.groom}</div>
                                <div className="desc">{section.groomDesc}</div>
                                {(section.groomFather || section.groomMother) && (
                                    <div className="parents">
                                        {section.groomFather && <div>Son of {section.groomFather}</div>}
                                        {section.groomMother && <div>& {section.groomMother}</div>}
                                    </div>
                                )}
                            </div>
                            <div className="couple-ampersand">&</div>
                            <div className="couple-card">
                                <div className="photo-frame">
                                    {section.bridePhoto ? (
                                        <img src={section.bridePhoto} alt={section.bride} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                    ) : '👰'}
                                </div>
                                <div className="name">{section.bride}</div>
                                <div className="desc">{section.brideDesc}</div>
                                {(section.brideFather || section.brideMother) && (
                                    <div className="parents">
                                        {section.brideFather && <div>Daughter of {section.brideFather}</div>}
                                        {section.brideMother && <div>& {section.brideMother}</div>}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            case 'countdown':
                return (
                    <CountdownPreview key={index} eventDate={section.eventDate} title={section.title} />
                );
            case 'venue':
                return (
                    <div key={index} className="venue-section">
                        <h2>Wedding Venue</h2>
                        <p className="venue-subtitle">Where we'll celebrate our love</p>
                        <div className="venue-content">
                            <div className="venue-icon">📍</div>
                            <div className="venue-name">{section.venueName}</div>
                            <div className="venue-address">{section.venueAddress}</div>
                            {section.venueMapUrl && (
                                <a href={section.venueMapUrl} target="_blank" rel="noopener noreferrer" className="venue-map-link">
                                    📍 Open in Maps
                                </a>
                            )}
                        </div>
                    </div>
                );
            case 'details':
                return (
                    <div key={index} className="details-section">
                        <p><strong>Date:</strong> {section.date}</p>
                        <p><strong>Location:</strong> {section.location}</p>
                    </div>
                );
            case 'story':
                return (
                    <div key={index} className="story-section">
                        <div className="story-divider"></div>
                        <h3>Our Story</h3>
                        <p>{section.content}</p>
                    </div>
                );
            case 'couple':
                return (
                    <div key={index} className="couple-profile-section">
                        <div className="couple-profile-cards">
                            <div className="couple-card">
                                <div className="name">{section.groom}</div>
                            </div>
                            <div className="couple-ampersand">&</div>
                            <div className="couple-card">
                                <div className="name">{section.bride}</div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return <div key={index} style={{ padding: '2rem', textAlign: 'center', color: '#999' }}>Unknown Section: {section.type}</div>;
        }
    };

    if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', color: '#8a8a8a' }}>Loading template...</div>;
    if (!template) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', color: '#8a8a8a' }}>Template not found</div>;

    const themeClass = getThemeClass(template.name);

    /* Fields to hide from the edit form (they're structural) */
    const hiddenFields = new Set(['type']);

    return (
        <div className="editor-container">
            {/* Sidebar for Inputs */}
            <div className="editor-sidebar">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <h3 style={{ fontFamily: 'Playfair Display,serif', margin: 0 }}>✏️ Customize Your Page</h3>
                    {isAuthenticated() && (
                        <button
                            onClick={() => { logout(); navigate('/'); }}
                            style={{
                                padding: '0.35rem 0.75rem',
                                borderRadius: '50px',
                                border: '1px solid #ddd',
                                background: 'transparent',
                                color: '#888',
                                cursor: 'pointer',
                                fontSize: '0.75rem',
                                fontFamily: 'Inter, sans-serif',
                            }}
                        >
                            Logout
                        </button>
                    )}
                </div>
                <p style={{ fontSize: '0.85rem', color: '#8a8a8a', marginTop: 0, marginBottom: '1.5rem' }}>Edit the fields below to personalise your wedding page</p>
                {sections.map((section, index) => (
                    <div key={index} className="section-editor" style={{ marginBottom: '1.5rem', padding: '1rem', background: '#fff', borderRadius: '12px', border: '1px solid #eee' }}>
                        <h4 style={{ fontFamily: 'Playfair Display,serif', color: '#2d1b2e', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
                            {section.type.replace(/_/g, ' ')}
                        </h4>
                        {Object.keys(section).map(key => {
                            if (hiddenFields.has(key)) return null;
                            const value = section[key];
                            if (typeof value !== 'string') return null;
                            return (
                                <div key={key} className="form-group">
                                    <label style={{ fontSize: '0.8rem', color: '#555', letterSpacing: '0.5px' }}>{formatLabel(key)}</label>
                                    {value.length > 60 ? (
                                        <textarea
                                            value={value}
                                            onChange={(e) => handleInputChange(index, key, e.target.value)}
                                            rows={3}
                                            style={{ width: '100%', padding: '0.6rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.9rem', fontFamily: 'inherit', resize: 'vertical' }}
                                        />
                                    ) : (
                                        <input
                                            type={key.toLowerCase().includes('date') ? 'datetime-local' : 'text'}
                                            value={value}
                                            onChange={(e) => handleInputChange(index, key, e.target.value)}
                                            style={{ width: '100%', padding: '0.6rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.9rem' }}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
                <button
                    className="btn"
                    onClick={handleSave}
                    style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '50px',
                        background: 'linear-gradient(135deg, #2d1b2e, #4a2c4d)',
                        color: '#d4af37',
                        border: 'none',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontFamily: 'Playfair Display, serif',
                        letterSpacing: '1px',
                        transition: 'all 0.3s ease',
                    }}
                >
                    💾 Save
                </button>
            </div>

            {/* Main Preview Area */}
            <div className="editor-main" style={{ background: '#f5f5f0' }}>
                <div style={{ textAlign: 'center', padding: '1rem 0 0.5rem', fontSize: '0.85rem', color: '#8a8a8a', fontFamily: 'Inter,sans-serif', letterSpacing: '1px', textTransform: 'uppercase' }}>
                    Live Preview — {template.name}
                </div>
                <div className={`wedding-template ${themeClass}`} style={{ maxWidth: '800px', margin: '0 auto', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
                    {sections.map((section, index) => renderSectionPreview(section, index))}
                </div>
            </div>

            {/* Auth Modal — triggers on save when not logged in */}
            <AuthModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
                onSuccess={handleAuthSuccess}
            />
        </div>
    );
};

export default Editor;
