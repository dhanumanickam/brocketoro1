import React, { useState } from 'react';
import './TournamentPhases.css';
import { Link } from 'react-router-dom';

const TournamentPhases = () => {
  const [activeTab, setActiveTab] = useState('phases');

  // Sample phase data
  const phase = {
    name: 'Round Robin Stage',
    type: 'ROUND ROBIN',
    teams: 16,
    matches: 24,
    courts: 8,
    cost: 480.00,
    pools: 4,
    teamsPerPool: 4,
    startDate: 'Feb 1, 2026 9:00 AM',
    endDate: 'Feb 1, 2026 11:00 AM'
  };

  return (
    <div className="tournament-phases">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo">
            {/* <div className="logo-icon"></div> */}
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
      {/* Background Effects */}
      <div className="bg-gradient"></div>
      <div className="bg-orb orb-left"></div>
      <div className="bg-orb orb-right"></div>

      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1 className="page-title">Tournament Phases</h1>
          <div className="header-tabs">
            <button 
              className={`tab ${activeTab === 'actions' ? 'active' : ''}`}
              onClick={() => setActiveTab('actions')}
            >
              Actions
            </button>
            <button 
              className={`tab ${activeTab === 'flowchart' ? 'active' : ''}`}
              onClick={() => setActiveTab('flowchart')}
            >
              Flowchart
            </button>
          </div>
        </div>

        {/* Phase Card */}
        <div className="phase-card">
          <div className="phase-header">
            <div className="phase-title-section">
              <h2 className="phase-name" style={{ color: '#ffffff' }}>{phase.name}</h2>
              <span className="phase-type-badge" style={{ color: '#ffffff' }}>{phase.type}</span>
            </div>
            <button className="btn-add-phase" aria-label="Add phase">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>

          <div className="phase-details">
            <div className="detail-grid">
              {/* Left Column */}
              <div className="detail-item">
                <div className="detail-icon teams-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <span className="detail-text">{phase.teams} Teams</span>
              </div>

              <div className="detail-item">
                <div className="detail-icon courts-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <line x1="3" y1="9" x2="21" y2="9"/>
                    <line x1="3" y1="15" x2="21" y2="15"/>
                    <line x1="9" y1="3" x2="9" y2="21"/>
                    <line x1="15" y1="3" x2="15" y2="21"/>
                  </svg>
                </div>
                <span className="detail-text">{phase.courts} courts</span>
              </div>

              <div className="detail-item">
                <div className="detail-icon pools-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/>
                    <circle cx="19" cy="11" r="2"/>
                    <path d="M15 21v-1a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v1"/>
                  </svg>
                </div>
                <span className="detail-text">{phase.pools} pools</span>
              </div>

              {/* Right Column */}
              <div className="detail-item">
                <div className="detail-icon matches-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                </div>
                <span className="detail-text">{phase.matches} matches</span>
              </div>

              <div className="detail-item">
                <div className="detail-icon cost-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23"/>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                </div>
                <span className="detail-text">${phase.cost.toFixed(2)}</span>
              </div>

              <div className="detail-item">
                <div className="detail-icon distribution-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M3 12h4m10 0h4M12 3v4m0 10v4"/>
                  </svg>
                </div>
                <span className="detail-text">{phase.teamsPerPool} teams/pool</span>
              </div>
            </div>

            {/* Time Slots */}
            <div className="time-slots">
              <div className="time-slot">
                <div className="time-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                </div>
                <span className="time-text">{phase.startDate}</span>
              </div>
              <div className="time-slot">
                <div className="time-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                </div>
                <span className="time-text">{phase.endDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button className="btn btn-back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
            Back
          </button>
          <Link to='/CostEstimate'  className="btn btn-next">
            Next
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TournamentPhases;