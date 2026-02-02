// import React, { useState } from "react";
// import "./PhaseView.css";

// export default function PhaseView() {
//   const [openPool, setOpenPool] = useState(null);

//   const togglePool = (pool) => {
//     setOpenPool(openPool === pool ? null : pool);
//   };

//   return (
//     <div className="phase-container">
//       <h2>Phase View</h2>

//       <div className="phase-box">
//         <p className="label">Select Phase:</p>
//         <button className="phase-btn">Round Robin Stage</button>

//         <div className="tabs">
//           <span className="active">Pool Fixtures</span>
//           <span>Pool Standings</span>
//           <span>Team Scores</span>
//         </div>

//         <div className="date-box">
//           <h4>Sunday, February 1, 2026</h4>
//           <p>24 matches scheduled</p>
//         </div>

//         {["Pool A", "Pool B", "Pool C", "Pool D"].map((pool, i) => (
//           <div key={i} className="pool-card">
//             <div className="pool-header" onClick={() => togglePool(pool)}>
//               <span>{pool}</span>
//               <span>{openPool === pool ? "▲" : "▼"}</span>
//             </div>

//             {openPool === pool && (
//               <div className="pool-body">
//                 <p>No matches yet</p>
//               </div>
//             )}
//           </div>
//         ))}

//         <button className="regen-btn">⟳ Regenerate Simulation</button>
//       </div>

//       <div className="nav-buttons">
//         <button className="back-btn">← Back</button>
//         <button className="next-btn">Next →</button>
//       </div>
//     </div>
//   );
// }


import React, { useState } from 'react';
import './PhaseView.css';
import { Link } from 'react-router-dom';

const PoolFixtures = () => {
  const [activeTab, setActiveTab] = useState('phase-view');
  const [activeSubTab, setActiveSubTab] = useState('pool-fixtures');
  const [expandedPools, setExpandedPools] = useState({});

  const pools = [
    { id: 'A', name: 'Pool A' },
    { id: 'B', name: 'Pool B' },
    { id: 'C', name: 'Pool C' },
    { id: 'D', name: 'Pool D' }
  ];

  const togglePool = (poolId) => {
    setExpandedPools(prev => ({
      ...prev,
      [poolId]: !prev[poolId]
    }));
  };

  return (
    <div className="pool-fixtures-app">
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
        {/* Primary Tabs */}
        <div className="primary-tabs">
          <button 
            className={`primary-tab ${activeTab === 'phase-view' ? 'active' : ''}`}
            onClick={() => setActiveTab('phase-view')}
          >
            Phase View
          </button>
          <button 
            className={`primary-tab ${activeTab === 'court-bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('court-bookings')}
          >
            Court Bookings
          </button>
        </div>

        {/* Phase Selection */}
        <div className="phase-selection">
          <label className="phase-label">Select Phase:</label>
          <button className="phase-selector">
            Round Robin Stage
          </button>
        </div>

        {/* Secondary Tabs */}
        <div className="secondary-tabs">
          <button 
            className={`secondary-tab ${activeSubTab === 'pool-fixtures' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('pool-fixtures')}
          >
            Pool Fixtures
          </button>
          <button 
            className={`secondary-tab ${activeSubTab === 'pool-standings' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('pool-standings')}
          >
            Pool Standings
          </button>
          <button 
            className={`secondary-tab ${activeSubTab === 'team-schedule' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('team-schedule')}
          >
            Team Schedule
          </button>
          <button 
            className={`secondary-tab ${activeSubTab === 'court-schedule' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('court-schedule')}
          >
            Court Schedule
          </button>
        </div>

        {/* Date Banner */}
        <div className="date-banner">
          <div className="date-info">
            <h2 className="date-title">Monday, February 2, 2026</h2>
            <p className="matches-count">24 matches scheduled</p>
          </div>
        </div>

        {/* Pool Sections */}
        <div className="pools-container">
          {pools.map((pool) => (
            <div key={pool.id} className="pool-section">
              <button 
                className="pool-header"
                onClick={() => togglePool(pool.id)}
              >
                <span className="pool-name">{pool.name}</span>
                <span className={`pool-chevron ${expandedPools[pool.id] ? 'expanded' : ''}`}>
                  ▼
                </span>
              </button>
              {expandedPools[pool.id] && (
                <div className="pool-content">
                  <p className="empty-message">No fixtures to display</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Regenerate Button */}
        <div className="regenerate-section">
          <button className="btn-regenerate">
            <span className="regenerate-icon">🔄</span>
            Regenerate Simulation
          </button>
        </div>

        {/* Navigation Buttons */}
        <div className="nav-buttons">
          <button className="btn-back">
            <span className="back-arrow">←</span>
            Back
          </button>
          <Link to='/TournamentSummary' className="btn-next">
            Next
            <span className="next-arrow">→</span>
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
      </footer>
    </div>
  );
};

export default PoolFixtures;
