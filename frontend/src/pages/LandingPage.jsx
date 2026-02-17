import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="landing">
            {/* ── Navbar ── */}
            <nav className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
                <Link to="/" className="nav-logo">
                    Acara<span>Digital</span>
                </Link>
                <ul className="nav-links">
                    <li><a href="#how-it-works">How It Works</a></li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                    <li>
                        <Link to="/templates" className="nav-cta">
                            Get Started
                        </Link>
                    </li>
                </ul>
            </nav>

            {/* ── Hero ── */}
            <section className="landing-hero">
                <div className="hero-content">
                    <span className="hero-badge">✨ No sign-up required</span>
                    <h1>
                        Your Event, <br />
                        <span className="highlight">Online in Minutes</span>
                    </h1>
                    <p>
                        Create a stunning digital event page — weddings, birthdays, gatherings
                        — in just a few clicks. Pick a template, customise, and share.
                    </p>
                    <div className="hero-actions">
                        <Link to="/templates" className="btn-primary">
                            Create Your Page →
                        </Link>
                        <a href="#how-it-works" className="btn-secondary">
                            See How It Works
                        </a>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-number">500+</span>
                            <span className="stat-label">Pages Created</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">3 min</span>
                            <span className="stat-label">Avg. Setup Time</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">100%</span>
                            <span className="stat-label">Free to Start</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── How It Works ── */}
            <section className="landing-section how-it-works" id="how-it-works">
                <div className="section-header">
                    <h2>Ready in Three Steps</h2>
                    <p>No registration, no learning curve. Just pick, customise, and share.</p>
                </div>
                <div className="steps-grid">
                    <div className="step-card">
                        <div className="step-number">1</div>
                        <div className="step-icon">🎨</div>
                        <h3>Pick a Template</h3>
                        <p>Browse our curated collection of beautiful, mobile-friendly event templates.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <div className="step-icon">✏️</div>
                        <h3>Customise Details</h3>
                        <p>Add your names, date, venue, story — see changes live as you type.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <div className="step-icon">🚀</div>
                        <h3>Publish & Share</h3>
                        <p>Get an instant shareable link. Send it via WhatsApp, email, or social media.</p>
                    </div>
                </div>
            </section>

            {/* ── Features ── */}
            <section className="landing-section" id="features">
                <div className="section-header">
                    <h2>Everything You Need</h2>
                    <p>Powerful features wrapped in the simplest experience.</p>
                </div>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h3>Instant Preview</h3>
                        <p>See your changes in real-time as you edit. What you see is what guests get.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📱</div>
                        <h3>Mobile Ready</h3>
                        <p>Every template looks perfect on phones, tablets, and desktops automatically.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🔗</div>
                        <h3>Shareable Link</h3>
                        <p>Get a clean, custom URL you can share anywhere — no app downloads needed.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🎯</div>
                        <h3>No Account Needed</h3>
                        <p>Start creating immediately. Sign up later only if you want premium features.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🎨</div>
                        <h3>Beautiful Templates</h3>
                        <p>Professionally designed templates for weddings, birthdays, and more.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🛡️</div>
                        <h3>Always Online</h3>
                        <p>Your page stays live and accessible 24/7 — no maintenance required.</p>
                    </div>
                </div>
            </section>

            {/* ── Pricing ── */}
            <section className="landing-section pricing-section" id="pricing">
                <div className="section-header">
                    <h2>Simple, Transparent Pricing</h2>
                    <p>Start free. Upgrade when you need more.</p>
                </div>
                <div className="pricing-grid">
                    {/* Free */}
                    <div className="pricing-card">
                        <div className="pricing-name">Free</div>
                        <div className="pricing-desc">Perfect to get started</div>
                        <div className="pricing-price">
                            <span className="amount">Rp 0</span>
                            <span className="period"> / event</span>
                        </div>
                        <ul className="pricing-features">
                            <li>1 event page</li>
                            <li>All basic templates</li>
                            <li>Shareable link</li>
                            <li>Mobile-friendly design</li>
                            <li>Live preview editor</li>
                        </ul>
                        <Link to="/templates" className="pricing-btn outline">
                            Get Started Free
                        </Link>
                    </div>

                    {/* Premium */}
                    <div className="pricing-card popular">
                        <span className="popular-badge">Most Popular</span>
                        <div className="pricing-name">Premium</div>
                        <div className="pricing-desc">For the perfect event</div>
                        <div className="pricing-price">
                            <span className="amount">Rp 99k</span>
                            <span className="period"> / event</span>
                        </div>
                        <ul className="pricing-features">
                            <li>Everything in Free</li>
                            <li>Premium templates</li>
                            <li>Custom domain slug</li>
                            <li>RSVP &amp; guest tracking</li>
                            <li>Photo gallery section</li>
                            <li>Background music</li>
                        </ul>
                        <Link to="/templates" className="pricing-btn primary">
                            Choose Premium
                        </Link>
                    </div>

                    {/* Business */}
                    <div className="pricing-card">
                        <div className="pricing-name">Business</div>
                        <div className="pricing-desc">For event organisers</div>
                        <div className="pricing-price">
                            <span className="amount">Rp 299k</span>
                            <span className="period"> / month</span>
                        </div>
                        <ul className="pricing-features">
                            <li>Everything in Premium</li>
                            <li>Unlimited events</li>
                            <li>Custom branding</li>
                            <li>Analytics dashboard</li>
                            <li>Priority support</li>
                            <li>API access</li>
                        </ul>
                        <Link to="/templates" className="pricing-btn outline">
                            Contact Sales
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className="cta-banner">
                <h2>Ready to Create Your Event Page?</h2>
                <p>Join hundreds of people who chose the easiest way to share their events online.</p>
                <Link to="/templates" className="btn-primary">
                    Start Building — It's Free →
                </Link>
            </section>

            {/* ── Footer ── */}
            <footer className="landing-footer">
                <div className="footer-content">
                    <span>© {new Date().getFullYear()} AcaraDigital. All rights reserved.</span>
                    <div className="footer-links">
                        <a href="#how-it-works">How It Works</a>
                        <a href="#features">Features</a>
                        <a href="#pricing">Pricing</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
