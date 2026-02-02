import React from 'react';
import './TournamentSummary.css';

const TournamentSummary = () => {
  const tournamentData = {
    eventDetails: {
      sport: 'Pickleball',
      startDateTime: 'February 28, 2026 9:00 AM',
      endDateTime: 'February 28, 2026 11:00 AM',
      totalDuration: '2h 0m',
      courtCostPerHour: '30$',
      totalCostEstimate: '480.00$'
    },
    participants: {
      totalTeams: 16,
      totalMatches: 24,
      phases: 1
    },
    tournamentPhases: {
      name: 'Round Robin Stage',
      type: 'Round Robin',
      dateTime: 'February 28, 2026 9:00 AM - February 28, 2026 11:00 AM',
      matches: 24,
      courts: 8,
      matchDuration: '0h 30m',
      bufferTime: '0h 5m',
      totalTeams: 16,
      pools: 4
    }
  };

  return (
    <div className="tournament-summary-app">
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

      {/* Main Content */}
      <main className="main-content">
        {/* Success Header */}
        <div className="success-header">
          <h1 className="success-title">All steps completed - your tournament is ready!</h1>
          <button className="btn-back-step">
            <span className="back-icon">←</span>
            Back to Previous Step
          </button>
        </div>

        {/* Summary Card */}
        <div className="summary-card">
          <div className="summary-header">
            <span className="summary-icon">🏆</span>
            <h2 className="summary-title">Tournament Summary</h2>
          </div>

          <div className="summary-content">
            {/* Event Details Section */}
            <div className="info-section">
              <div className="section-header">
                <span className="section-icon calendar-icon">📅</span>
                <h3 className="section-title">Event Details</h3>
              </div>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Sport</span>
                  <span className="info-value">{tournamentData.eventDetails.sport}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Start Date & Time</span>
                  <span className="info-value">{tournamentData.eventDetails.startDateTime}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">End Date & Time</span>
                  <span className="info-value">{tournamentData.eventDetails.endDateTime}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Total Duration</span>
                  <span className="info-value">{tournamentData.eventDetails.totalDuration}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Court Cost per Hour</span>
                  <span className="info-value">{tournamentData.eventDetails.courtCostPerHour}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Total Cost Estimate</span>
                  <span className="info-value cost-highlight">{tournamentData.eventDetails.totalCostEstimate}</span>
                </div>
              </div>
            </div>

            {/* Participants Section */}
            <div className="info-section">
              <div className="section-header">
                <span className="section-icon participants-icon">👥</span>
                <h3 className="section-title">Participants</h3>
              </div>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Total Teams</span>
                  <span className="info-value">{tournamentData.participants.totalTeams}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Total Matches</span>
                  <span className="info-value">{tournamentData.participants.totalMatches}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Phases</span>
                  <span className="info-value">{tournamentData.participants.phases}</span>
                </div>
              </div>
            </div>

            {/* Tournament Phases Section */}
            <div className="info-section">
              <div className="section-header">
                <span className="section-icon clock-icon">🕐</span>
                <h3 className="section-title">Tournament Phases</h3>
              </div>
              <div className="phase-card">
                <div className="phase-title-row">
                  <span className="phase-name">{tournamentData.tournamentPhases.name}</span>
                  <span className="phase-badge">{tournamentData.tournamentPhases.type}</span>
                </div>
                <div className="phase-datetime">
                  <span className="datetime-icon">🕐</span>
                  <span className="datetime-text">{tournamentData.tournamentPhases.dateTime}</span>
                </div>
                <div className="phase-details-grid">
                  <div className="phase-detail">
                    <span className="detail-label">Matches:</span>
                    <span className="detail-value">{tournamentData.tournamentPhases.matches}</span>
                  </div>
                  <div className="phase-detail">
                    <span className="detail-label">Courts:</span>
                    <span className="detail-value">{tournamentData.tournamentPhases.courts}</span>
                  </div>
                  <div className="phase-detail">
                    <span className="detail-label">Match Duration:</span>
                    <span className="detail-value">{tournamentData.tournamentPhases.matchDuration}</span>
                  </div>
                  <div className="phase-detail">
                    <span className="detail-label">Buffer Time:</span>
                    <span className="detail-value">{tournamentData.tournamentPhases.bufferTime}</span>
                  </div>
                  <div className="phase-detail">
                    <span className="detail-label">Total Teams:</span>
                    <span className="detail-value">{tournamentData.tournamentPhases.totalTeams}</span>
                  </div>
                  <div className="phase-detail">
                    <span className="detail-label">Pools:</span>
                    <span className="detail-value">{tournamentData.tournamentPhases.pools}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button className="btn-copy-json">Copy JSON</button>
          <button className="btn-plan-another">Plan Another Tournament</button>
          <button className="btn-save-tournament">Save Tournament</button>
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
        <div className="version">v1.0.0</div>
      </footer>
    </div>
  );
};

export default TournamentSummary;
