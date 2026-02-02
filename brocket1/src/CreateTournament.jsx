import { useState } from "react";
import { Link } from "react-router-dom";
import "./CreateTournament.css";

const PlusIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ArrowLeft = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function CreateTournament() {
  const [name, setName] = useState("");
  const [type, setType] = useState("Single Day Tournament");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [players, setPlayers] = useState(16);
  const [sport, setSport] = useState("Pickleball");
  const [timezone, setTimezone] = useState("America/New_York");
  const [cost, setCost] = useState("");
  

  

  const adjustPlayers = (dir) => {
    setPlayers((p) => {
      const n = p + dir * 2;
      return n >= 2 && n <= 64 ? n : p;
    });
  };

  return (
    <div className="create-tournament-container">
      {/* Background Grid */}
      <div className="bg-grid" />
      
      {/* Background Orbs */}
      <div className="bg-orb bg-orb-top" />
      <div className="bg-orb bg-orb-bottom" />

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

      {/* ─── MAIN ─── */}
      <div className="main-content">
        {/* Back Button */}
        <button className="btn-back">
          <ArrowLeft /> Back to Tournaments
        </button>

        {/* Header */}
        <div className="page-header">
          <div className="page-icon">🏆</div>
          <h1 className="page-title">Create New Tournament</h1>
          <p className="page-subtitle">Fill in the details below to set up your bracket</p>
        </div>

        {/* ─── STEPPER ─── */}
        {/* <div className="stepper">
          {[
            { label: "Details", status: "active" },
            { label: "Players", status: "pending" },
            { label: "Review", status: "pending" },
          ].map((step, i) => (
            <div key={i} className="stepper-item">
              <div className="stepper-step">
                <div className={`step-circle ${step.status === "active" ? "step-circle-active" : ""}`}>
                  {i + 1}
                </div>
                <span className={`step-label ${step.status === "active" ? "step-label-active" : ""}`}>
                  {step.label}
                </span>
              </div>
              {i < 2 && (
                <div className={`step-connector ${i === 0 ? "step-connector-active" : ""}`} />
              )}
            </div>
          ))}
        </div> */}

        {/* ─── FORM CARD ─── */}
        <div className="form-card">
          {/* Glow Effect */}
          <div className="card-glow" />

          {/* Section: Tournament Details */}
          <div className="section-header">
            <div className="section-dot section-dot-primary" />
            <span className="section-title">Tournament Details</span>
          </div>

          {/* Row 1: Name + Type */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Tournament Name</label>
              <input
                className="form-input"
                type="text"
                placeholder="e.g. Summer Classic 2026"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Tournament Type</label>
              <select
                className="form-select"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Single Day Tournament">Single Day Tournament</option>
                <option value="Multi Day Tournament">Multi Day Tournament</option>
                <option value="League Format">League Format</option>
              </select>
            </div>
          </div>

          {/* Row 2: Date + Time */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                className="form-input form-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Start Time</label>
              <input
                className="form-input form-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          {/* Row 3: Players + Sport */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Number of Players</label>
              <div className="player-counter">
                <button
                  className="counter-btn counter-btn-minus"
                  onClick={() => adjustPlayers(-1)}
                >
                  −
                </button>
                <div className="counter-value">{players}</div>
                <button
                  className="counter-btn counter-btn-plus"
                  onClick={() => adjustPlayers(1)}
                >
                  +
                </button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Sport</label>
              <select
                className="form-select"
                value={sport}
                onChange={(e) => setSport(e.target.value)}
              >
                {["Pickleball", "Tennis", "Badminton", "Table Tennis", "Basketball", "Soccer"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Divider */}
          <div className="form-divider" />

          {/* Section: Location & Pricing */}
          <div className="section-header">
            <div className="section-dot section-dot-success" />
            <span className="section-title">Location & Pricing</span>
          </div>

          {/* Row 4: Timezone + Cost */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Timezone</label>
              <select
                className="form-select"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
              >
                {[
                  ["America/New_York", "America / New York"],
                  ["America/Chicago", "America / Chicago"],
                  ["America/Denver", "America / Denver"],
                  ["America/Los_Angeles", "America / Los Angeles"],
                  ["Asia/Kolkata", "Asia / Kolkata"],
                  ["Europe/London", "Europe / London"],
                  ["Asia/Tokyo", "Asia / Tokyo"],
                ].map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Court Cost / Hour</label>
              <div className="input-wrapper">
                <span className="input-prefix">$ </span>
                <input
                  className="form-input input-with-prefix"
                  type="number"
                  placeholder="0.00"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <Link to="/Roundconfig" className="btn-continue">
            Continue <ArrowRight />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        © 2026 Bracketoro. All rights reserved.
      </div>
    </div>
  );
}
