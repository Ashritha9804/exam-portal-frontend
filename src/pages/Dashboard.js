import React, { useState } from "react";
import { Link } from "react-router-dom";


import "../styles/Dashboard.css";

import {
  FaHome,
  FaFileAlt,
  FaChartBar,
  FaArrowLeft
} from "react-icons/fa";

function Dashboard() {
const [showProfile, setShowProfile] = useState(false);
  return (

    <div className="dashboard-container">

      {/* SIDEBAR */}

      <div className="sidebar">

        <div className="logo">
          <h2>ExamPortal</h2>
        </div>

        <ul className="menu">

  <Link to="/dashboard" className="nav-link">
    <li>
      <FaHome className="icon" />
      Dashboard
    </li>
  </Link>

  <Link to="/exams" className="nav-link">
    <li>
      <FaFileAlt className="icon" />
      Exams
    </li>
  </Link>

  <Link to="/results" className="nav-link">
    <li>
      <FaChartBar className="icon" />
      Results
    </li>
  </Link>

</ul>

      </div>

      {/* MAIN CONTENT */}

      <div className="main-content">

        {/* TOPBAR */}

        <div className="topbar">

          <button className="back-btn">
            <FaArrowLeft />
          </button>

          <div className="profile-wrapper">

  <div
    className="profile-box"
    onClick={() => setShowProfile(!showProfile)}
  >

    <img
      src="https://i.pravatar.cc/100?img=12"
      alt="profile"
    />

    <div>

      <h4>Ashritha</h4>

      <p>Student Dashboard</p>

    </div>

  </div>

  {showProfile && (

    <div className="profile-dropdown">

      <div className="profile-top">

        <img
          src="https://i.pravatar.cc/150?img=12"
          alt="profile"
        />

        <div>

          <h3>Ashritha Usirika</h3>

          <p>B.Tech CSE-AI Student</p>

        </div>

      </div>

      <div className="profile-stats">

        <div>
          <h2>12</h2>
          <p>Tests</p>
        </div>

        <div>
          <h2>89%</h2>
          <p>Score</p>
        </div>

      </div>

      <ul className="profile-menu">

        <li>My Profile</li>

        <li>Settings</li>

        <li>Help & Support</li>

        <li className="logout-item">
          Logout
        </li>

      </ul>

    </div>

  )}

</div>

        </div>

        {/* WELCOME */}

        <div className="welcome-section">

          <h1>Welcome Back</h1>

          <p>
            Attend assessments, coding rounds and monitor your performance.
          </p>

        </div>

        {/* CARDS */}

        <div className="cards-container">

          <div className="card">

            <h3>Java Assessment</h3>

            <p>MCQ + Coding Round</p>

            <button>Start Test</button>

          </div>

          <div className="card">

            <h3>React Evaluation</h3>

            <p>Frontend Development Test</p>

            <button>Start Test</button>

          </div>

          <div className="card">

            <h3>SQL Assessment</h3>

            <p>Database Query Challenge</p>

            <button>Start Test</button>

          </div>

          <div className="card">

            <h3>DSA Challenge</h3>

            <p>Problem Solving Round</p>

            <button>Start Test</button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;