import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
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

/* ── Countdown Component ── */
const CountdownLive = ({ eventDate, title }) => {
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

const PreviewPage = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        api.get(`/events/${slug}/preview`)
            .then(res => {
                setEvent(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                if (err.response && err.response.status === 401) {
                    navigate('/');
                    return;
                }
                setError("Event not found or access denied");
                setLoading(false);
            });
    }, [slug, navigate]);

    const handlePublish = () => {
        alert('Fitur publish akan tersedia setelah pembayaran. Segera hadir!');
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', color: '#8a8a8a' }}>
            Loading preview...
        </div>
    );
    if (error) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', color: '#8a8a8a' }}>
            {error}
        </div>
    );
    if (!event) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', color: '#8a8a8a' }}>
            Event not found
        </div>
    );

    const sections = event.content?.sections || [];
    const themeClass = getThemeClass(event.title || '');

    const renderSection = (section, index) => {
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
                    <CountdownLive key={index} eventDate={section.eventDate} title={section.title} />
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
                        <p><strong>When:</strong> {section.date}</p>
                        <p><strong>Where:</strong> {section.location}</p>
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
                return null;
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: '#f5f5f0' }}>
            {/* Preview Banner */}
            <div style={{
                background: 'linear-gradient(135deg, #2d1b2e, #4a2c4d)',
                color: '#fff',
                padding: '1rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'sticky',
                top: 0,
                zIndex: 100,
                boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
            }}>
                <div>
                    <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem' }}>
                        👁️ Preview Mode
                    </span>
                    <span style={{ marginLeft: '1rem', fontSize: '0.85rem', color: '#d4af37', opacity: 0.9 }}>
                        Halaman ini hanya terlihat oleh Anda
                    </span>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <button
                        onClick={() => navigate(`/edit/${slug}`)}
                        style={{
                            padding: '0.5rem 1.25rem',
                            borderRadius: '50px',
                            border: '1px solid rgba(255,255,255,0.3)',
                            background: 'transparent',
                            color: '#fff',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontFamily: 'Inter, sans-serif',
                        }}
                    >
                        ← Edit
                    </button>
                    <button
                        onClick={handlePublish}
                        style={{
                            padding: '0.5rem 1.5rem',
                            borderRadius: '50px',
                            border: 'none',
                            background: 'linear-gradient(135deg, #d4af37, #f0d060)',
                            color: '#2d1b2e',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: '700',
                            fontFamily: 'Inter, sans-serif',
                            letterSpacing: '0.5px',
                        }}
                    >
                        ✨ Publish
                    </button>
                    <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)', margin: '0 0.25rem' }}></div>
                    <button
                        onClick={handleLogout}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '50px',
                            border: '1px solid rgba(255,255,255,0.2)',
                            background: 'transparent',
                            color: 'rgba(255,255,255,0.7)',
                            cursor: 'pointer',
                            fontSize: '0.8rem',
                            fontFamily: 'Inter, sans-serif',
                        }}
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Event Preview */}
            <div style={{ maxWidth: '800px', margin: '2rem auto', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
                <div className={`wedding-template ${themeClass}`}>
                    {sections.map((section, index) => renderSection(section, index))}
                </div>
            </div>
        </div>
    );
};

export default PreviewPage;
