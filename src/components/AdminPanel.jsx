import React, { useState } from 'react';
import { useCourses } from '../context/CourseContext';
import '../styles/AdminPanel.css';

const AdminPanel = () => {
  const { courses, unregisterFromCourse, resetAllCourses } = useCourses();
  const [expandedCourseId, setExpandedCourseId] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const toggleCourse = (courseId) => {
    setExpandedCourseId(expandedCourseId === courseId ? null : courseId);
  };

  const handleUnregister = (courseId, email) => {
    if (window.confirm('Opravdu chcete odhlásit tohoto účastníka?')) {
      unregisterFromCourse(courseId, email);
    }
  };

  const handleReset = () => {
    resetAllCourses();
    setShowResetConfirm(false);
  };

  const exportToCSV = () => {
    let csv = 'Kurz,Datum,Čas,Místo,Jméno,Příjmení,Email,Telefon,Oddělení,Čas registrace\n';

    courses.forEach(course => {
      course.registrations.forEach(reg => {
        csv += `"${course.name}","${course.date}","${course.time}","${course.location}",`;
        csv += `"${reg.firstName}","${reg.lastName}","${reg.email}","${reg.phone || ''}","${reg.department}","${new Date(reg.registeredAt).toLocaleString('cs-CZ')}"\n`;
      });
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `copilot-registrace-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const totalRegistrations = courses.reduce((sum, c) => sum + c.registered, 0);
  const totalCapacity = courses.reduce((sum, c) => sum + c.capacity, 0);

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>Administrace školení</h2>
        <div className="admin-actions">
          <button className="btn-export" onClick={exportToCSV}>
            📊 Export CSV
          </button>
          <button
            className="btn-reset"
            onClick={() => setShowResetConfirm(true)}
          >
            🔄 Reset dat
          </button>
        </div>
      </div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Celkový přehled</h3>
          <p className="big-number">{totalRegistrations}/{totalCapacity}</p>
          <p className="stat-label">Přihlášeno celkem</p>
        </div>
        <div className="admin-stat-card">
          <h3>Obsazenost</h3>
          <p className="big-number">{Math.round((totalRegistrations / totalCapacity) * 100)}%</p>
          <p className="stat-label">Průměrná obsazenost</p>
        </div>
      </div>

      <div className="courses-admin-list">
        {courses.map(course => (
          <div key={course.id} className="course-admin-card">
            <div
              className="course-admin-header"
              onClick={() => toggleCourse(course.id)}
            >
              <div className="course-admin-info">
                <h3>{course.name}</h3>
                <p className="course-admin-meta">
                  {new Date(course.date).toLocaleDateString('cs-CZ')} • {course.time} • {course.location}
                </p>
              </div>
              <div className="course-admin-stats">
                <span className={`capacity-badge ${course.registered >= course.capacity ? 'full' : ''}`}>
                  {course.registered}/{course.capacity}
                </span>
                <span className="expand-icon">
                  {expandedCourseId === course.id ? '▼' : '▶'}
                </span>
              </div>
            </div>

            {expandedCourseId === course.id && (
              <div className="registrations-list">
                {course.registrations.length > 0 ? (
                  <table className="registrations-table">
                    <thead>
                      <tr>
                        <th>Jméno</th>
                        <th>Email</th>
                        <th>Telefon</th>
                        <th>Oddělení</th>
                        <th>Registrován</th>
                        <th>Akce</th>
                      </tr>
                    </thead>
                    <tbody>
                      {course.registrations.map((reg, idx) => (
                        <tr key={idx}>
                          <td>{reg.firstName} {reg.lastName}</td>
                          <td>{reg.email}</td>
                          <td>{reg.phone || '-'}</td>
                          <td>{reg.department}</td>
                          <td>{new Date(reg.registeredAt).toLocaleString('cs-CZ')}</td>
                          <td>
                            <button
                              className="btn-unregister"
                              onClick={() => handleUnregister(course.id, reg.email)}
                            >
                              Odhlásit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="no-registrations">Zatím žádné registrace</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {showResetConfirm && (
        <div className="modal-overlay" onClick={() => setShowResetConfirm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Potvrzení resetu</h3>
            <p>Opravdu chcete resetovat všechna data? Tato akce je nevratná!</p>
            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={() => setShowResetConfirm(false)}
              >
                Zrušit
              </button>
              <button className="btn-danger" onClick={handleReset}>
                Ano, resetovat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
