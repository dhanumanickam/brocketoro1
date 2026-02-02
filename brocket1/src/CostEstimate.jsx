import React, { useState } from 'react';
import './CostEstimate.css';
import { Link } from 'react-router-dom';

const CostEstimate = () => {
  // Sample data - would come from previous steps in real app
  const [estimateData] = useState({
    totalDuration: '2h 0m',
    totalCost: 480.00,
    phases: [
      {
        name: 'Round Robin Stage',
        type: 'Round Robin',
        matches: 16
      }
    ],
    costBreakdown: {
      courtRental: 480.00,
      equipment: 0,
      other: 0
    }
  });

  // Calculate percentages for cost distribution
  const total = estimateData.costBreakdown.courtRental + 
                estimateData.costBreakdown.equipment + 
                estimateData.costBreakdown.other;
  
  const courtPercentage = total > 0 ? (estimateData.costBreakdown.courtRental / total) * 100 : 0;
  const equipmentPercentage = total > 0 ? (estimateData.costBreakdown.equipment / total) * 100 : 0;

  return (
    <div className="cost-estimate">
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
      <div className="bg-grid"></div>
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>

      <div className="container">
        {/* Page Title */}
        <h1 className="page-title">Tournament Cost Estimation</h1>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="summary-card">
            <div className="card-icon duration-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="card-content">
              <span className="card-label">Total Duration</span>
              <span className="card-value">{estimateData.totalDuration}</span>
            </div>
          </div>

          <div className="summary-card">
            <div className="card-icon cost-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <div className="card-content">
              <span className="card-label">Total Cost</span>
              <span className="card-value">${estimateData.totalCost.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Phase Breakdown */}
        <div className="breakdown-card">
          <div className="breakdown-header">
            <h2 className="breakdown-title">Phase-by-Phase Breakdown</h2>
          </div>
          <div className="breakdown-content">
            <div className="breakdown-table-header">
              <span className="col-phase">Phase</span>
              <span className="col-type">Type</span>
              <span className="col-matches">Matches</span>
            </div>
            {estimateData.phases.map((phase, index) => (
              <div key={index} className="breakdown-row">
                <span className="col-phase">{phase.name}</span>
                <span className="col-type">{phase.type}</span>
                <span className="col-matches">{phase.matches}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cost Distribution */}
        <div className="breakdown-card">
          <div className="breakdown-header">
            <h2 className="breakdown-title">Cost Distribution</h2>
          </div>
          <div className="breakdown-content">
            <div className="cost-items">
              <div className="cost-item">
                <span className="cost-label">Court Rental</span>
                <span className="cost-amount">${estimateData.costBreakdown.courtRental.toFixed(2)}</span>
              </div>
              <div className="cost-item">
                <span className="cost-label">Equipment</span>
                <span className="cost-amount">${estimateData.costBreakdown.equipment.toFixed(2)}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="cost-progress">
              <div 
                className="progress-segment court-segment" 
                style={{ width: `${courtPercentage}%` }}
              ></div>
              <div 
                className="progress-segment equipment-segment" 
                style={{ width: `${equipmentPercentage}%` }}
              ></div>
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
          <Link  to='/PoolFixtures'className="btn btn-next">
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

export default CostEstimate;
