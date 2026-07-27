import { useState } from 'react';

function SignupPanel({ onAlreadyHaveAccount, onFormSubmit }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = (e) => {
    e.preventDefault();
    onFormSubmit({ username, password, confirmPassword }, 'signup');
  };

  return (
    <div className="signup-card">
      <h2 className="signup-card-title">Sign Up</h2>

      <a
        href="/api/discordapplicationcallback"
        className="discord-btn"
      >
        <i className="bi bi-discord"></i>
        Verify with Discord
      </a>

      <div className="signup-divider">
        <span>or</span>
      </div>

      <form onSubmit={handleSignup}>
        <div className="form-group">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="form-input"
            placeholder="Username"
            required
            autoComplete="username"
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-input"
            placeholder="Password"
            required
            autoComplete="new-password"
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="form-input"
            placeholder="Confirm Password"
            required
            autoComplete="new-password"
          />
        </div>
        <button type="submit" className="btn-brand">
          Create Account
        </button>
      </form>

      <div className="form-links">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onAlreadyHaveAccount();
          }}
          className="form-link"
        >
          Already have an account?
        </a>
        <a href="/auth/password-reset" className="form-link">
          Forgot password?
        </a>
      </div>
    </div>
  );
}

export default SignupPanel;
