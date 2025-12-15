import React from 'react';
import '../styles/CourseCard.css';

const CourseCard = ({ course, onRegister }) => {
  const isFull = course.registered >= course.capacity;
  const availableSpots = course.capacity - course.registered;
  const fillPercentage = (course.registered / course.capacity) * 100;

  return (
    <div className={`course-card ${isFull ? 'full' : ''}`}>
      <div className="course-header">
        <h3>{course.name}</h3>
        <span className={`status-badge ${isFull ? 'full' : 'available'}`}>
          {isFull ? 'Obsazeno' : 'Volné místa'}
        </span>
      </div>

      <div className="course-details">
        <div className="detail-item">
          <span className="icon">📅</span>
          <span>{new Date(course.date).toLocaleDateString('cs-CZ')}</span>
        </div>
        <div className="detail-item">
          <span className="icon">🕐</span>
          <span>{course.time}</span>
        </div>
        <div className="detail-item">
          <span className="icon">📍</span>
          <span>{course.location}</span>
        </div>
      </div>

      <div className="capacity-section">
        <div className="capacity-header">
          <span className="capacity-text">Obsazenost</span>
          <span className={`capacity-numbers ${isFull ? 'full-text' : ''}`}>
            {course.registered}/{course.capacity}
          </span>
        </div>

        <div className="capacity-bar">
          <div
            className={`capacity-fill ${isFull ? 'full-fill' : ''}`}
            style={{ width: `${fillPercentage}%` }}
          />
        </div>

        {!isFull && (
          <p className="spots-remaining">
            Zbývá {availableSpots} {availableSpots === 1 ? 'místo' : availableSpots < 5 ? 'místa' : 'míst'}
          </p>
        )}
      </div>

      <button
        className={`register-btn ${isFull ? 'disabled' : ''}`}
        onClick={() => onRegister(course.id)}
        disabled={isFull}
      >
        {isFull ? 'Kurz je plný' : 'Přihlásit se'}
      </button>
    </div>
  );
};

export default CourseCard;
