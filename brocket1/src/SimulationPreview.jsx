import React, { useState } from 'react';
import './SimulationPreview.css';

const TournamentSetup = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [teams] = useState(
    Array.from({ length: 16 }, (_, i) => ({
      id: i + 1,
      name: `Team ${i + 1}`,
      participants: 0,
      skillLevel: null
    }))
  );
  const [courts, setCourts] = useState(
    Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
      name: `Court ${i + 1}a`
    }))
  );

  const tournamentData = {
    phases: [{
      name: 'Round Robin Stage',
      teams: 16,
      matches: 24,
      poolConfig: {
        numberOfPools: 4,
        teamsPerPool: 4
      },
      matchConfig: {
        matchDuration: '30 minutes',
        bufferTime: '5 minutes',
        estimatedDuration: '2 hrs',
        numberOfCourts: '8 courts',
        totalCost: '$480.00'
      }
    }]
  };

  return (
    <div className="tournament-app">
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
        {currentStep === 1 && (
          <>
            <h1 className="page-title">Tournament Simulation Preview</h1>
            <p className="page-subtitle">
              Review all tournament phases and configurations before starting the simulation. 
              Ensure all details are correct as shown below.
            </p>

            {/* Tournament Phases */}
            <div className="section-header">
              <div className="section-title-wrapper">
                <span className="section-icon">⚙️</span>
                <h2 className="section-title">Tournament Phases</h2>
              </div>
              <span className="phase-badge">1 Phase</span>
            </div>

            {/* Phase Card */}
            <div className="phase-card">
              <div className="phase-header">
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: '#ffffff',
                  margin: 0
                }}>
                  Round Robin Stage
                </h3>
                <div className="phase-stats">
                  <span className="stat-badge">
                    <span className="stat-icon">👥</span>
                    {tournamentData.phases[0].teams} Teams
                  </span>
                  <span className="stat-badge">
                    <span className="stat-icon">⚔️</span>
                    {tournamentData.phases[0].matches} Matches
                  </span>
                </div>
              </div>

              <div className="phase-content">
                <div className="config-section">
                  <h4 className="config-title">Pool Configuration</h4>
                  <div className="config-grid">
                    <div className="config-item">
                      <span className="config-label">Number of Pools</span>
                      <span className="config-value">{tournamentData.phases[0].poolConfig.numberOfPools}</span>
                    </div>
                    <div className="config-item">
                      <span className="config-label">Teams per Pool</span>
                      <span className="config-value">{tournamentData.phases[0].poolConfig.teamsPerPool}</span>
                    </div>
                  </div>
                </div>

                <div className="config-section">
                  <h4 className="config-title">Match Configuration</h4>
                  <div className="config-grid-wide">
                    <div className="config-item">
                      <span className="config-label">Match Duration</span>
                      <span className="config-value">{tournamentData.phases[0].matchConfig.matchDuration}</span>
                    </div>
                    <div className="config-item">
                      <span className="config-label">Buffer Time</span>
                      <span className="config-value">{tournamentData.phases[0].matchConfig.bufferTime}</span>
                    </div>
                    <div className="config-item">
                      <span className="config-label">Estimated Duration</span>
                      <span className="config-value">{tournamentData.phases[0].matchConfig.estimatedDuration}</span>
                    </div>
                    <div className="config-item">
                      <span className="config-label">Number of Courts</span>
                      <span className="config-value">{tournamentData.phases[0].matchConfig.numberOfCourts}</span>
                    </div>
                    <div className="config-item">
                      <span className="config-label">💲 Total Cost</span>
                      <span className="config-value cost-value">{tournamentData.phases[0].matchConfig.totalCost}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-buttons">
              <button className="btn-secondary" onClick={() => setCurrentStep(2)}>
                Next: Team Management →
              </button>
            </div>
          </>
        )}

        {currentStep === 2 && (
          <>
            <h1 className="page-title">Team Management</h1>

            <div className="import-section">
              <button className="btn-outline">Import from ActivePass</button>
              <button className="btn-primary">Manual Entry</button>
            </div>

            <p className="import-subtitle">Manually enter team names and participant details</p>

            <div className="manual-entry-section">
              <div className="entry-header">
                <h2 className="entry-title">Manual Team Entry</h2>
                <span className="teams-count">{teams.length} teams configured</span>
              </div>

              <div className="info-box">
                <span className="info-icon">ℹ️</span>
                <div className="info-text">
                  The number of teams is fixed based on your tournament configuration. Click the edit icon on any team card to edit team name, phone number, and add participants. 
                  CSV import is available in manual mode only. Save your Excel file as CSV (UTF-8) with headers: team_name, team_phonenumber, participant_name, email_id, phonenumber, skill_level.
                </div>
              </div>

              <button className="btn-import-csv">
                <span className="csv-icon">📄</span>
                Import CSV
              </button>

              <div className="teams-grid">
                {teams.map((team) => (
                  <div key={team.id} className="team-card">
                    <div className="team-avatar">T{team.id}</div>
                    <div className="team-info">
                      <div className="team-header">
                        <h3 className="team-name">{team.name}</h3>
                        <div className="team-actions">
                          <button className="icon-btn">👁️</button>
                          <button className="icon-btn">✏️</button>
                        </div>
                      </div>
                      <div className="team-details">
                        <span className="participants-count">
                          <span className="detail-icon">👥</span>
                          {team.participants} participants
                        </span>
                      </div>
                      <div className="team-status">
                        <p className="status-text">No participants added</p>
                        <p className="status-text">No skill levels defined</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="nav-buttons">
              <button className="btn-secondary" onClick={() => setCurrentStep(1)}>
                ← Back
              </button>
              <button className="btn-primary" onClick={() => setCurrentStep(3)}>
                Next: Court Setup →
              </button>
            </div>
          </>
        )}

        {currentStep === 3 && (
          <>
            <h1 className="page-title">Court Names</h1>
            <p className="page-subtitle">Customize court names for each phase</p>

            <div className="court-section">
              <h2 className="court-section-title">Round Robin Stage</h2>
              <div className="courts-grid">
                {courts.map((court, index) => (
                  <div key={court.id} className="court-input-wrapper">
                    <label className="court-label">Court {court.id}</label>
                    <input
                      type="text"
                      className="court-input"
                      value={court.name}
                      onChange={(e) => {
                        const newCourts = [...courts];
                        newCourts[index].name = e.target.value;
                        setCourts(newCourts);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="nav-buttons final-nav">
              <button className="btn-secondary" onClick={() => setCurrentStep(2)}>
                ← Back
              </button>
              <button className="btn-start">
                Start Simulation →
              </button>
            </div>
          </>
        )}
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
        <div className="activate-windows">
          <div>Activate Windows</div>
          <div className="activate-subtext">Go to Settings to activate Windows.</div>
        </div>
      </footer>
    </div>
  );
};

export default TournamentSetup;