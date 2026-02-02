import { useState } from "react";
import { Link } from "react-router-dom";
import './tourpage.css';

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

export default function Bracketoro() {
  const [activeNav, setActiveNav] = useState("Tournaments");
  const navItems = ["Tournaments", "Dashboard", "Profile"];

  return (
    <>
      <div className="bg-grid" />
      <div className="bg-orb orb1" />
      <div className="bg-orb orb2" />
      <div className="bg-orb orb3" />

      <nav className="navbar">
        <div className="logo">Bracketoro</div>
        <div className="nav-links">
          {navItems.map(item => (
            <button key={item} className={`nav-link ${activeNav === item ? "active" : ""}`} onClick={() => setActiveNav(item)}>{item}</button>
          ))}
        </div>
        <div className="nav-right">
          <button className="btn-create-nav"><PlusIcon /> Create Tournament</button>
          <button className="signout">Sign out</button>
          <button className="theme-toggle">🌙</button>
        </div>
      </nav>

      <main className="main">
        <header className="page-header">
          <h1>My Tournaments <span className="icon">🏓</span></h1>
          <p>Manage, track, and compete in your bracket tournaments</p>
        </header>

        <div className="stats-bar">
          {[["0","Tournaments"],["0","Matches"],["—","Win Rate"]].map(([val, label]) => (
            <div className="stat-card" key={label}>
              <div className="stat-val">{val}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>

        <div className="empty-card">
          <div className="empty-icon-wrap">🏆</div>
          <h2>No Tournaments Yet</h2>
          <p>You haven't created any tournaments yet. Set up your first bracket and invite players to compete!</p>
          <Link to='/Tournament' className="btn-create-main"><PlusIcon /> Create Your First Tournament</Link>
          <div className="tip-row">
            <span className="line" /> 💡 Tip: Tournaments support single &amp; double elimination brackets <span className="line" />
          </div>
        </div>
      </main>

      <footer className="footer">© 2026 Bracketoro. All rights reserved.</footer>
    </>
  );
}