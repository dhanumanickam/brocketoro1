import "./Dash.css";
import { Link } from "react-router-dom";
export default function Dashboard() {
  return (
    <div className="page">
      <nav className="navbar">
        <div className="logo">
          <span>Bracketoro</span>
        </div>

        <div className="nav-links">
          <Link to="/" className="link1">Tournaments</Link>
          <Link className="active">Dashboard</Link>
          <Link className="link1">Profile</Link>
          <Link className="link1">Sign out 🎳</Link>
          
        </div>
      </nav>

      <div className="content">
        <h1 className="fall-text">🏆 Live Match Dashboard</h1>

        <div className="section">
          <h2>Created Tournaments 🎾</h2>
          <p>No created tournaments found.</p>
        </div>

        <div className="section">
          <h2>Participated Tournaments 🎾</h2>
          <p>No participated tournaments found.</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Bracketoro. All rights reserved.</p>
        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Us</a>
        </div>
        <span>v1.0.0</span>
      </footer>
    </div>
  );
}
