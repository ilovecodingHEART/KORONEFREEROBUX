import koroneIcon from '/img/korone-icon-square.png';

function Navbar({ onLoginClick }) {
  return (
    <nav className="landing-navbar">
      <a href="/" className="navbar-logo-link">
        <img src={koroneIcon} height="30" alt="Logo" />
      </a>
      <a 
        href="https://discord.gg/korone" 
        target="_blank" 
        rel="noopener noreferrer"
        className="btn btn-sm btn-outline-light navbar-support-btn"
      >
        Support
      </a>
      <button 
        className="btn btn-sm custom-btn-primary fw-bold ms-auto"
        onClick={onLoginClick}
      >
        Log In
      </button>
    </nav>
  );
}

export default Navbar;
