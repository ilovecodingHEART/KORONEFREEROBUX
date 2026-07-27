import { useState } from 'react';

function LoginModal({ isOpen, onClose, onFormSubmit }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    onFormSubmit({ username, password, totpCode }, 'login');
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="login-card">
        <button className="login-card-close" onClick={onClose} aria-label="Close">
          &times;
        </button>
        <h3 className="login-card-title">Log In</h3>

        <a href="/auth/discord-login" className="discord-btn">
          <i className="bi bi-discord"></i>
          Login with Discord
        </a>

        <div className="signup-divider">
          <span>or</span>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="form-input"
              autoComplete="username"
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="form-input"
              autoComplete="current-password"
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value)}
              placeholder="2FA Code (Optional)"
              className="form-input"
              autoComplete="one-time-code"
            />
          </div>
          <button type="submit" className="btn-brand">
            Log In
          </button>
        </form>

        <div className="form-links">
          <a href="/auth/password-reset" className="form-link">
            Forgot Password?
          </a>
        </div>
      </div>
    </div>
  );
}

export default LoginModal;
