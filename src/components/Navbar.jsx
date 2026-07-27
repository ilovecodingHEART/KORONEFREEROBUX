import koroneIcon from '/img/korone-icon-square.png';

function Navbar({ onLoginClick }) {
  return (
    <nav className="site-navbar">
      <div className="navbar-inner">
        <a href="/" className="navbar-logo">
          <img src={koroneIcon} alt="Korone" />
          <span className="navbar-logo-text">Korone</span>
        </a>
        <div className="navbar-actions">
          <a
            href="https://discord.gg/korone"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-link"
          >
            Support
          </a>
          <button
            className="navbar-login-btn"
            onClick={onLoginClick}
          >
            Log In
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
