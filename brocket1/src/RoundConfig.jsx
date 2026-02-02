import { useState } from "react";
import "./RoundConfig.css";
import { Link } from "react-router-dom";

/* ─── SVG Icons ─── */
const PlusNavIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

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

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const SettingsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const UsersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const CourtIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="3" y1="15" x2="21" y2="15" />
    <line x1="9" y1="3" x2="9" y2="21" />
    <line x1="15" y1="3" x2="15" y2="21" />
  </svg>
);

/* ─── Counter Component ─── */
function Counter({ value, onChange, min = 1, max = 64, step = 1 }) {
  return (
    <div className="counter">
      <button
        className="counter-btn counter-btn-minus"
        onClick={() => onChange(Math.max(min, value - step))}
      >
        −
      </button>
      <div className="counter-value">{value}</div>
      <button
        className="counter-btn counter-btn-plus"
        onClick={() => onChange(Math.min(max, value + step))}
      >
        +
      </button>
    </div>
  );
}

/* ─── Section Card Component ─── */
function SectionCard({ icon, title, accent = "#6366f1", badge, children }) {
  return (
    <div className="section-card">
      <div className="section-card-glow" style={{ background: `radial-gradient(circle, ${accent}12 0%, transparent 70%)` }} />
      <div className="section-card-header">
        <div className="section-card-title-wrapper">
          <div className="section-card-icon" style={{ background: `${accent}18`, borderColor: `${accent}30`, color: accent }}>
            {icon}
          </div>
          <span className="section-card-title">{title}</span>
        </div>
        {badge && (
          <span className="section-card-badge" style={{ color: accent, background: `${accent}15`, borderColor: `${accent}25` }}>
            {badge}
          </span>
        )}
      </div>
      <div className="section-card-content">{children}</div>
    </div>
  );
}

/* ─── Main App Component ─── */
export default function RoundConfig() {
  const [phaseName, setPhaseName] = useState("Round Robin Stage");
  const [phaseType, setPhaseType] = useState("Round Robin");
  const [teams, setTeams] = useState(16);
  const [pools, setPools] = useState(4);
  const [courts, setCourts] = useState(8);
  const [activeNav, setActiveNav] = useState("Tournaments");

  const navItems = ["Tournaments", "Dashboard", "Profile"];
  const teamsPerPool = pools > 0 ? Math.floor(teams / pools) : 0;
  const estMatches = pools * ((teamsPerPool * (teamsPerPool - 1)) / 2);

  return (
    <div className="round-config-container">
      {/* Background Elements */}
      <div className="bg-grid" />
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
      {/* ─── MAIN CONTENT ─── */}
      <div className="main-content">
        {/* Back Button */}
        <button className="btn-back">
          <BackArrow /> Back
        </button>

        {/* Header */}
        <div className="page-header">
          
          <h1 className="page-title"> <SettingsIcon /> Round Configuration</h1>
          <p className="page-subtitle">Configure phases, pools, and court assignments</p>
        </div>

        {/* ─── STEPPER ─── */}
        {/* <div className="stepper">
          {[
            { label: "Details", s: "done" },
            { label: "Round Config", s: "active" },
            { label: "Review", s: "pending" },
          ].map((step, i) => (
            <div key={i} className="stepper-item">
              <div className="stepper-step">
                <div className={`step-circle step-${step.s}`}>
                  {step.s === "done" ? <CheckIcon /> : i + 1}
                </div>
                <span className={`step-label step-label-${step.s}`}>{step.label}</span>
              </div>
              {i < 2 && <div className={`step-connector ${i === 0 ? "step-connector-active" : ""}`} />}
            </div>
          ))}
        </div> */}

        {/* ─── ROUND CONFIG CARD ─── */}
        <SectionCard icon={<SettingsIcon />} title="Round Configuration" accent="#6366f1" badge="Phase 1">
          <label className="form-label">Phase Name</label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Round Robin Stage"
            value={phaseName}
            onChange={(e) => setPhaseName(e.target.value)}
          />

          <label className="form-label form-label-spaced">Phase Type</label>
          <select className="form-select" value={phaseType} onChange={(e) => setPhaseType(e.target.value)}>
            {["Round Robin", "Single Elimination", "Double Elimination", "Swiss System"].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <label className="form-label form-label-spaced">Number of Teams</label>
          <Counter value={teams} onChange={setTeams} min={2} max={64} step={2} />
        </SectionCard>

        {/* ─── POOL CONFIG CARD ─── */}
        <SectionCard icon={<UsersIcon />} title="Pool Configuration" accent="#10b981" badge={`${teamsPerPool} teams / pool`}>
          <label className="form-label">Number of Pools</label>
          <Counter value={pools} onChange={setPools} min={1} max={teams} step={1} />

          <div className="pool-summary">
            <div className="pool-summary-badge">
              <span className="pool-summary-dot" />
              <span className="pool-summary-text">
                {teamsPerPool} teams × {pools} pools = {teams} total
              </span>
            </div>
          </div>
        </SectionCard>

        {/* ─── MATCHES & COURTS CARD ─── */}
        <SectionCard icon={<CourtIcon />} title="Matches & Courts" accent="#ec4899">
          <label className="form-label">Courts</label>
          <Counter value={courts} onChange={setCourts} min={1} max={20} step={1} />

          <div className="stats-grid">
            {[
              { label: "Est. Matches", value: estMatches, color: "#ec4899" },
              { label: "Courts Used", value: courts, color: "#a78bfa" },
              { label: "Total Teams", value: teams, color: "#10b981" },
            ].map((item) => (
              <div key={item.label} className="stat-card" style={{ background: `${item.color}10`, borderColor: `${item.color}20` }}>
                <div className="stat-label" style={{ color: item.color }}>
                  {item.label}
                </div>
                <div className="stat-value">{item.value}</div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* ─── CONTINUE BUTTON ─── */}
        <Link  to='/TournamentPhases'className="btn-continue">
          Continue <ArrowRight />
        </Link>
      </div>

      {/* ─── FOOTER ─── */}
      <div className="footer">© 2026 Bracketoro. All rights reserved.</div>
    </div>
  );
}