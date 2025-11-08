import React, { useState, useEffect } from "react";
import "./triage.css";
import logo from "../assets/logo.png"; // import the logo

const TriageDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date) => {
    const options = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    };
    return new Intl.DateTimeFormat("en-US", options).format(date);
  };

  return (
    <div>
      {/* === HEADER === */}
      <header className="topbar">
        <div className="logo">
          <img src={logo} alt="ALISTO Logo" style={{ height: "40px" }} />
        </div>
        <div className="topbar-center">
          <span className="date-time">{formatDateTime(currentTime)}</span>
        </div>
        <div className="topbar-right">
          <span>Logged-in User |</span>
          <span className="user-name">Dr. Smith</span>
          <button className="logout-btn">Logout</button>
        </div>
      </header>
      

      {/* === MAIN DASHBOARD === */}
      <main className="dashboard">
        {/* LEFT MAIN SECTION */}
        <section className="main-content">
          <h2 className="section-title">TRIAGE DASHBOARD</h2>

          {/* TRIAGE STATUS CARDS */}
          <div className="status-cards">
            <div className="status-card nonurgent">Non-Urgent (9)</div>
            <div className="status-card lowrisk">Low Risk (9)</div>
            <div className="status-card moderate">Moderate (12)</div>
            <div className="status-card emergent">Emergent (2)</div>
            <div className="status-card critical">Critical (10)</div>
          </div>

          {/* ACTIVE PATIENTS TABLE */}
          <h2 className="section-title">ACTIVE PATIENTS</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Time Last Updated</th>
                  <th>Patient ID</th>
                  <th>Name</th>
                  <th>Chief Complaint</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2025-11-03 15:42:10</td>
                  <td>KAL-2025-0001</td>
                  <td>Maria Dela Cruz</td>
                  <td>Difficulty breathing and chest pain</td>
                  <td className="critical">CRITICAL</td>
                </tr>
                <tr>
                  <td>2025-11-03 15:45:28</td>
                  <td>KAL-2025-0007</td>
                  <td>Sofia Bautista</td>
                  <td>Sore throat and mild fever</td>
                  <td className="lowrisk">LOW RISK</td>
                </tr>
                <tr>
                  <td>2025-11-03 15:47:55</td>
                  <td>TMP-2025-0109</td>
                  <td>Female, approx. 35s</td>
                  <td>Requesting tetanus booster</td>
                  <td className="nonurgent">NON-URGENT</td>
                </tr>
                <tr>
                  <td>2025-11-03 15:55:42</td>
                  <td>TMP-2025-0105</td>
                  <td>Male, approx. 60s</td>
                  <td>Abdominal pain and vomiting</td>
                  <td className="moderate">MODERATE</td>
                </tr>
                <tr>
                  <td>2025-11-03 15:51:36</td>
                  <td>KAL-2025-0004</td>
                  <td>Carlo Mendoza</td>
                  <td>Persistent vomiting and dehydration</td>
                  <td className="emergent">EMERGENT</td>
                </tr>
                <tr>
                  <td>2025-11-03 16:02:47</td>
                  <td>KAL-2025-0010</td>
                  <td>Patrick Reyes</td>
                  <td>Mild headache and fatigue</td>
                  <td className="nonurgent">NON-URGENT</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* TRIAGE LEVEL TABLE */}
          <h2 className="section-title">TRIAGE LEVEL</h2>
          <div className="table-container small">
            <table>
              <thead>
                <tr>
                  <th>Time Last Updated</th>
                  <th>Heart Rate</th>
                  <th>Body Temperature</th>
                  <th>Oxygen Saturation</th>
                  <th>Status</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2025-11-03 15:42:10</td>
                  <td>122 bpm</td>
                  <td>37°C</td>
                  <td>82%</td>
                  <td className="critical">Critical</td>
                  <td>Patient restless</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* RIGHT SIDE - PATIENT DETAILS */}
        <aside className="patient-details">
          <h3>Patient Details</h3>
          <p>
            <strong>Maria Dela Cruz</strong>{" "}
            <span className="critical-tag">CRITICAL</span>
          </p>
          <p className="patient-id">[KAL-2025-0001]</p>
          <p>
            <strong>Age:</strong> 35
          </p>
          <p>
            <strong>Sex:</strong> F
          </p>

          <div className="divider"></div>
          <h4>REAL-TIME VITALS</h4>
          <p>
            Heart Rate: <span className="highlight high">122 bpm</span> 🔺
          </p>
          <p>Body Temperature: <span>37°C</span></p>
          <p>
            Oxygen Saturation: <span className="highlight low">82%</span> 🔻
          </p>

          <div className="divider"></div>
          <h4>OTHER CONSIDERATIONS</h4>
          <p>Level of Consciousness (AVPU)</p>
          <p>PAIN</p>
          <p>
            Comorbidity Score (CCI): <strong>9</strong>
          </p>

          <div className="notes">
            <p>
              <strong>Notes:</strong> Patient restless
            </p>
            <button className="add-note-btn">Add Note</button>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default TriageDashboard;
