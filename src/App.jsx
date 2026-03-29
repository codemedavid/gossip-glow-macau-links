import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { supabase } from './lib/supabase';
import LinkButton from './components/LinkButton';
import Footer from './components/Footer';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

const FALLBACK_LINKS = [
  { text: 'WhatsApp — 09777061225', href: 'https://wa.me/639777061225', icon: null, iconType: 'whatsapp', variant: 'primary', order: 1 },
  { text: 'WhatsApp Community: GOSSIP GLOW MACAU', href: 'https://chat.whatsapp.com/CnCS55lP6vGGHM2m7UMtI0', icon: null, iconType: 'whatsapp', variant: 'primary', order: 2 },
  { text: 'TikTok — Gossip Glow Macau', href: 'https://tiktok.com/@yourglowbooster', icon: null, iconType: 'tiktok', variant: 'social', order: 3 },
  { text: 'TikTok — Gossip Glow Macau', href: 'https://tiktok.com/@skin.glow.booster', icon: null, iconType: 'tiktok', variant: 'social', order: 4 },
  { text: 'TikTok — Gossip Glow Macau3', href: 'https://www.tiktok.com/@glow.booster2', icon: null, iconType: 'tiktok', variant: 'social', order: 5 },
  { text: 'Email — glowskinbooster@hotmail.com', href: 'mailto:glowskinbooster@hotmail.com', icon: null, iconType: 'email', variant: 'contact', order: 6 },
];

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const PhoneSmallIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const WhatsAppSmallIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const EmailSmallIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const Home = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const { data, error } = await supabase
        .from('links')
        .select('*')
        .order('order', { ascending: true });

      if (error) throw error;
      setLinks(data || []);
    } catch (error) {
      console.error('Error fetching links:', error);
      setLinks(FALLBACK_LINKS);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  // Determine iconType from link data
  const getIconType = (link) => {
    if (link.iconType) return link.iconType;
    const href = (link.href || '').toLowerCase();
    const text = (link.text || '').toLowerCase();
    if (href.includes('wa.me') || href.includes('whatsapp') || text.includes('whatsapp')) return 'whatsapp';
    if (href.includes('tiktok') || text.includes('tiktok')) return 'tiktok';
    if (href.includes('mailto:') || text.includes('email')) return 'email';
    if (text.includes('phone') || text.includes('call')) return 'phone';
    return null;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      {/* Background Glow Orbs */}
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>
      <div className="bg-glow bg-glow-3"></div>

      {/* Sparkle Decorations */}
      <div className="sparkle sparkle-1"></div>
      <div className="sparkle sparkle-2"></div>
      <div className="sparkle sparkle-3"></div>
      <div className="sparkle sparkle-4"></div>
      <div className="sparkle sparkle-5"></div>
      <div className="sparkle sparkle-6"></div>

      {/* Main Content Card */}
      <div className="card-container">
        {/* Logo */}
        <div className="logo-section">
          <div className="logo-wrapper">
            <img
              src="/logo.jpg"
              alt="Gossip Glow Macau Logo"
              className="logo-img"
            />
            <div className="logo-glow-ring"></div>
          </div>
        </div>

        {/* Brand Info */}
        <h1 className="brand-name sr-only">GOSSIP GLOW MACAU</h1>
        <p className="brand-tagline">Glow. Nourish. Repeat.</p>
        <p className="brand-intro">Your fit glow recipe</p>

        {/* Divider */}
        <div className="divider"></div>

        {/* Links */}
        <div className="links-section">
          {links.map((link, index) => {
            if (link.variant === 'header') {
              return (
                <h2
                  key={link.id || index}
                  className="link-section-header animate-fade-in"
                  style={{ animationDelay: `${0.6 + index * 0.08}s` }}
                >
                  {link.text}
                </h2>
              );
            }
            return (
              <LinkButton
                key={link.id || index}
                text={link.text}
                href={link.href}
                icon={link.icon}
                iconType={getIconType(link)}
                delay={0.6 + index * 0.08}
                variant={link.variant}
              />
            );
          })}
        </div>

        {/* Contact Details Section */}
        <div className="contact-section">
          <h3 className="contact-title">Contact Us</h3>
          <div className="contact-list">
            {/* Phone */}
            <div className="contact-item">
              <div className="contact-icon">
                <PhoneSmallIcon />
              </div>
              <div className="contact-info">
                <div className="contact-label">Phone</div>
                <div className="contact-value">0977 706 1225</div>
              </div>
              <button
                className={`copy-btn ${copiedField === 'phone' ? 'copied' : ''}`}
                onClick={() => handleCopy('09777061225', 'phone')}
                title="Copy phone number"
              >
                {copiedField === 'phone' ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>

            {/* WhatsApp */}
            <div className="contact-item">
              <div className="contact-icon" style={{ background: '#dcfce7', color: '#25D366' }}>
                <WhatsAppSmallIcon />
              </div>
              <div className="contact-info">
                <div className="contact-label">WhatsApp</div>
                <div className="contact-value">0977 706 1225</div>
              </div>
              <button
                className={`copy-btn ${copiedField === 'whatsapp' ? 'copied' : ''}`}
                onClick={() => handleCopy('09777061225', 'whatsapp')}
                title="Copy WhatsApp number"
              >
                {copiedField === 'whatsapp' ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>

            {/* Email */}
            <div className="contact-item">
              <div className="contact-icon">
                <EmailSmallIcon />
              </div>
              <div className="contact-info">
                <div className="contact-label">Email</div>
                <div className="contact-value">glowskinbooster@hotmail.com</div>
              </div>
              <button
                className={`copy-btn ${copiedField === 'email' ? 'copied' : ''}`}
                onClick={() => handleCopy('glowskinbooster@hotmail.com', 'email')}
                title="Copy email address"
              >
                {copiedField === 'email' ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
