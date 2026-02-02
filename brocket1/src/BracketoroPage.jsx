import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './BracketoroPage.css';

/* ─── SVG Icons ─── */
const BackArrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const ArrowRight = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const PlusNavIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const BracketoroPage = () => {
  const [phases] = useState([
    { 
      id: 1, 
      phase: 'Round Robin Stage',
      type: 'Round Robin',
      teams: 16,
      courts: 8,
      duration: '2h 0m',
      startTime: '09:00',
      endTime: '11:00',
      cost: 480.00
    }
  ]);

  const [activeNav, setActiveNav] = useState("Tournaments");
  const navItems = ["Tournaments", "Dashboard", "Profile"];

  const totalCost = phases.reduce((sum, phase) => sum + phase.cost, 0);
  const totalDuration = '2h 0m';

  return (
    <div className="bracketoro-app">
      {/* Background Elements */}
      <div className="bg-grid" />
      <div className="bg-orb bg-orb-top" />
      <div className="bg-orb bg-orb-bottom" />

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo">
            <div className="logo-icon"></div>
            <span className="logo-text">Bracketoro</span>
          </div>
        </div>
        <div className="nav-right">
          <a href="#" className="nav-link">Tournaments</a>
          <a href="#" className="nav-link">Dashboard</a>
          <a href="#" className="nav-link">Profile</a>
          <button className="sign-out-btn">
            <span className="sign-out-icon">↗</span>
            Sign out
          </button>
          <button className="theme-toggle">🌙</button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title">Tournament Cost Estimation</h1>
          <p className="page-subtitle">Review the estimated costs and duration for your tournament</p>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="summary-card">
            <div className="card-icon">🕐</div>
            <div className="card-content">
              <div className="card-label">Total Duration</div>
              <div className="card-value">{totalDuration}</div>
            </div>
          </div>
          <div className="summary-card">
            <div className="card-icon">💰</div>
            <div className="card-content">
              <div className="card-label">Total Cost</div>
              <div className="card-value">${totalCost.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* Phase Breakdown Table */}
        <div className="breakdown-section">
          <h2 className="section-title">
            <span className="section-dot"></span>
            Phase-by-Phase Breakdown
          </h2>
          <div className="table-container">
            <div className="table-wrapper">
              <table className="phase-table">
                <thead>
                  <tr>
                    <th>Phase</th>
                    <th>Type</th>
                    <th>Teams</th>
                    <th>Courts</th>
                    <th>Duration</th>
                    <th>Start Time</th>
                    <th>End Time</th>
                    <th>Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {phases.map((phase) => (
                    <tr key={phase.id}>
                      <td className="td-phase">{phase.phase}</td>
                      <td>{phase.type}</td>
                      <td>{phase.teams}</td>
                      <td>{phase.courts}</td>
                      <td>{phase.duration}</td>
                      <td>{phase.startTime}</td>
                      <td>{phase.endTime}</td>
                      <td className="td-cost">${phase.cost.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              <span className="footer-label">Total Cost:</span>
              <span className="footer-value">${totalCost.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Cost Distribution */}
        <div className="cost-distribution">
          <h2 className="section-title">
            <span className="section-dot section-dot-purple"></span>
            Cost Distribution
          </h2>
          <div className="distribution-card">
            <div className="distribution-header">
              <span className="distribution-phase">Round Robin Stage</span>
              <span className="distribution-cost">${phases[0].cost.toFixed(2)} (100.0%)</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <Link to="/Roundconfig" className="btn-back-nav">
            <BackArrow /> Back
          </Link>
          <Link to="/TournamentSetup" className="btn-next-nav">
            Next <ArrowRight />
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="copyright">© 2026 Bracketoro. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
        <span className="version">v1.0.0</span>
      </footer>
    </div>
  );
};

export default BracketoroPage;
