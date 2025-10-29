import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import SubmitFeedback from './pages/SubmitFeedback';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <div className="App d-flex flex-column min-vh-100">
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container">
            <span className="navbar-brand">Student Feedback App</span>
            <div className="navbar-nav">
              <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
              <NavLink to="/submit" className="nav-link">Submit Feedback</NavLink>
              <NavLink to="/reports" className="nav-link">View Reports</NavLink>
            </div>
          </div>
        </nav>

        <div className="container mt-4 flex-grow-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/submit" element={<SubmitFeedback />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="bg-dark text-white text-center py-3 mt-5">
          <div className="container">
            <p className="mb-0">© Student Feedback App Created By Majara Ts'ita</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;