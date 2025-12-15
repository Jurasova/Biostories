import React, { useState } from 'react';
import { useCourses } from '../context/CourseContext';
import CourseCard from './CourseCard';
import RegistrationForm from './RegistrationForm';
import '../styles/CourseList.css';

const CourseList = () => {
  const { courses } = useCourses();
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [notification, setNotification] = useState(null);
  const [filter, setFilter] = useState('all'); // all, available, full

  const handleRegisterClick = (courseId) => {
    setSelectedCourseId(courseId);
  };

  const handleCloseForm = () => {
    setSelectedCourseId(null);
  };

  const handleSuccess = (message) => {
    setNotification({ type: 'success', message });
    setTimeout(() => setNotification(null), 5000);
  };

  const getFilteredCourses = () => {
    switch (filter) {
      case 'available':
        return courses.filter(c => c.registered < c.capacity);
      case 'full':
        return courses.filter(c => c.registered >= c.capacity);
      default:
        return courses;
    }
  };

  const filteredCourses = getFilteredCourses();
  const availableCount = courses.filter(c => c.registered < c.capacity).length;
  const fullCount = courses.filter(c => c.registered >= c.capacity).length;
  const totalRegistered = courses.reduce((sum, c) => sum + c.registered, 0);
  const totalCapacity = courses.reduce((sum, c) => sum + c.capacity, 0);

  return (
    <div className="course-list-container">
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="header">
        <h1>Školení GitHub Copilot</h1>
        <p className="subtitle">Přihlaste se na jeden z dostupných termínů</p>
      </div>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">Celkem přihlášených</span>
          <span className="stat-value">{totalRegistered}/{totalCapacity}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Dostupné termíny</span>
          <span className="stat-value">{availableCount}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Obsazené termíny</span>
          <span className="stat-value">{fullCount}</span>
        </div>
      </div>

      <div className="filter-bar">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Všechny ({courses.length})
        </button>
        <button
          className={`filter-btn ${filter === 'available' ? 'active' : ''}`}
          onClick={() => setFilter('available')}
        >
          Volné ({availableCount})
        </button>
        <button
          className={`filter-btn ${filter === 'full' ? 'active' : ''}`}
          onClick={() => setFilter('full')}
        >
          Obsazené ({fullCount})
        </button>
      </div>

      <div className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              onRegister={handleRegisterClick}
            />
          ))
        ) : (
          <div className="no-courses">
            Žádné kurzy odpovídající filtru
          </div>
        )}
      </div>

      {selectedCourseId && (
        <RegistrationForm
          courseId={selectedCourseId}
          onClose={handleCloseForm}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
};

export default CourseList;
