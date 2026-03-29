import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (password === 'GGMlinks@Admin!123') {
      sessionStorage.setItem('isAdmin', 'true');
      navigate('/admin');
    } else {
      setLoading(false);
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      <div className="login-card animate-fade-in">
        <div className="login-brand">GOSSIP GLOW</div>
        <h1 className="login-title">Admin Login</h1>

        {error && (
          <div className="login-error">{error}</div>
        )}

        <form onSubmit={handleLogin} className="login-form">
          <input
            type="password"
            placeholder="Enter Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
            required
            autoFocus
          />
          <button
            type="submit"
            disabled={loading}
            className="login-button"
          >
            {loading ? 'Verifying...' : 'Access Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
