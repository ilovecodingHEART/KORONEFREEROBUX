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
    <div className="signup-panel">
      <h2 className="fs-5 fw-bold text-center mb-3 text-dark">SIGN UP NOW</h2>

      <a 
        href="/api/discordapplicationcallback" 
        className="btn btn-primary w-100 mb-3 fw-bold discord-btn"
      >
        <i className="bi bi-discord"></i> Verify with Discord
      </a>

      <form onSubmit={handleSignup}>
        <input 
          type="text" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="form-control mb-2" 
          placeholder="Username" 
          required 
        />
        <input 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="form-control mb-2" 
          placeholder="Password" 
          required 
        />
        <input 
          type="password" 
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="form-control mb-3" 
          placeholder="Confirm Password" 
          required 
        />

        <button 
          type="submit" 
          className="btn w-100 fw-bold custom-btn-primary"
        >
          Sign Up
        </button>
      </form>

      <div className="mt-2 d-flex justify-content-between" style={{fontSize: '12px'}}>
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            onAlreadyHaveAccount();
          }}
          className="text-muted"
        >
          Already have an account? Login!
        </a>
        <a href="/auth/password-reset" className="text-muted">
          Forgot password?
        </a>
      </div>
    </div>
  );
}

export default SignupPanel;
