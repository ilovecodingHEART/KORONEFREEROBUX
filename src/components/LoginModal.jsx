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
    <div 
      className="modal-overlay" 
      onClick={handleOverlayClick}
    >
      <div className="login-modal-card">
        <button 
          className="modal-close-btn" 
          onClick={onClose}
        >
          &times;
        </button>
        <h5 className="fw-bold text-center mb-3">Log In</h5>
        
        <a 
          href="/auth/discord-login" 
          className="btn btn-primary w-100 mb-3 fw-bold discord-btn"
        >
          <i className="bi bi-discord"></i> Login with Discord
        </a>

        <form onSubmit={handleLogin}>
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username" 
            className="form-control mb-2" 
          />
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password" 
            className="form-control mb-2" 
          />
          <input 
            type="text" 
            value={totpCode}
            onChange={(e) => setTotpCode(e.target.value)}
            placeholder="2FA Code (Optional)" 
            className="form-control mb-3" 
          />
          <button 
            type="submit" 
            className="btn w-100 fw-bold custom-btn-primary"
          >
            Log In
          </button>
        </form>
        
        <div className="mt-2 text-center" style={{fontSize: '12px'}}>
          <a href="/auth/password-reset" className="text-muted">
            Forgot Password?
          </a>
        </div>
      </div>
    </div>
  );
}

export default LoginModal;
