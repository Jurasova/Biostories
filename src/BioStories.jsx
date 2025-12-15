import React, { useState } from 'react';
import { CourseProvider } from './context/CourseContext';
import CourseList from './components/CourseList';
import AdminPanel from './components/AdminPanel';
import './styles/App.css';

const BioStories = () => {
  const [activeTab, setActiveTab] = useState('courses'); // courses, admin

  return (
    <CourseProvider>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-brand">
              <h1>GitHub Copilot Training</h1>
            </div>
            <div className="nav-tabs">
              <button
                className={`nav-tab ${activeTab === 'courses' ? 'active' : ''}`}
                onClick={() => setActiveTab('courses')}
              >
                📚 Registrace
              </button>
              <button
                className={`nav-tab ${activeTab === 'admin' ? 'active' : ''}`}
                onClick={() => setActiveTab('admin')}
              >
                ⚙️ Administrace
              </button>
            </div>
          </div>
        </nav>

        <main className="main-content">
          {activeTab === 'courses' ? <CourseList /> : <AdminPanel />}
        </main>

        <footer className="footer">
          <p>© 2024 GitHub Copilot Training System</p>
        </footer>
      </div>
    </CourseProvider>
  );
};

export default BioStories;
