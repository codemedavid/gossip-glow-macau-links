import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, LogOut, Loader2 } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newLink, setNewLink] = useState({ text: '', href: '', icon: '', variant: 'primary' });
  const [isAdding, setIsAdding] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = sessionStorage.getItem('isAdmin');
    if (isAdmin !== 'true') {
      navigate('/login');
    } else {
      fetchLinks();
    }
  }, [navigate]);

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
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('isAdmin');
    navigate('/login');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this link?')) return;
    try {
      const { error } = await supabase.from('links').delete().eq('id', id);
      if (error) throw error;
      setLinks(links.filter(link => link.id !== id));
    } catch (error) {
      alert('Error deleting link. Ensure database policies allow public writes.');
    }
  };

  const handleAddLink = async (e) => {
    e.preventDefault();
    try {
      const maxOrder = links.length > 0 ? Math.max(...links.map(l => l.order || 0)) : -1;
      const { data, error } = await supabase
        .from('links')
        .insert([{ ...newLink, order: maxOrder + 1 }])
        .select();

      if (error) throw error;
      setLinks([...links, data[0]]);
      setNewLink({ text: '', href: '', icon: '', variant: 'primary' });
      setIsAdding(false);
    } catch (error) {
      alert('Error adding link: ' + error.message);
    }
  };

  if (loading) return (
    <div className="loading-container">
      <Loader2 className="animate-spin" style={{ color: 'var(--color-pink)' }} />
    </div>
  );

  return (
    <div className="admin-container">
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      <header className="admin-header animate-fade-in">
        <h1 className="admin-title">Gossip Glow Admin</h1>
        <button onClick={handleLogout} className="logout-button" title="Logout">
          <LogOut size={20} />
        </button>
      </header>

      <div className="admin-links-list">
        {links.map((link) => (
          <div key={link.id} className="admin-link-card">
            <div className="link-info">
              <span className="link-icon">{link.icon}</span>
              <div className="link-details">
                <p className="link-text">{link.text}</p>
                <p className="link-url">{link.href}</p>
                <span className="link-variant-badge">{link.variant}</span>
              </div>
            </div>
            <button
              onClick={() => handleDelete(link.id)}
              className="delete-button"
              title="Delete Link"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        {links.length === 0 && !isAdding && (
          <div className="empty-state">
            No links yet. Add one to get started.
          </div>
        )}
      </div>

      {isAdding ? (
        <form onSubmit={handleAddLink} className="add-link-form">
          <h3 className="form-title">Add New Link</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Button Text (e.g. WhatsApp — Chat)"
              className="admin-input"
              value={newLink.text}
              onChange={(e) => setNewLink({ ...newLink, text: e.target.value })}
              required
              autoFocus
            />
            <input
              type="url"
              placeholder="URL (https://...)"
              className="admin-input"
              value={newLink.href}
              onChange={(e) => setNewLink({ ...newLink, href: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Icon Emoji (optional)"
              className="admin-input"
              value={newLink.icon}
              onChange={(e) => setNewLink({ ...newLink, icon: e.target.value })}
            />
            <select
              className="admin-input"
              value={newLink.variant}
              onChange={(e) => setNewLink({ ...newLink, variant: e.target.value })}
            >
              <option value="primary">Primary (Gradient)</option>
              <option value="social">Social (White Card)</option>
              <option value="contact">Contact (Subtle)</option>
            </select>
            <div className="form-actions">
              <button type="submit" className="save-button">Save Link</button>
              <button type="button" onClick={() => setIsAdding(false)} className="cancel-button">Cancel</button>
            </div>
          </div>
        </form>
      ) : (
        <button onClick={() => setIsAdding(true)} className="add-button-trigger">
          <Plus size={20} /> Add New Link
        </button>
      )}
    </div>
  );
};

export default AdminDashboard;
