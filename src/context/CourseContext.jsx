import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialCourses } from '../data/coursesData';

const CourseContext = createContext();

export const useCourses = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses musí být použit uvnitř CourseProvider');
  }
  return context;
};

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState(() => {
    // Načtení dat z localStorage při inicializaci
    const savedCourses = localStorage.getItem('copilot-courses');
    return savedCourses ? JSON.parse(savedCourses) : initialCourses;
  });

  // Uložení do localStorage při změně
  useEffect(() => {
    localStorage.setItem('copilot-courses', JSON.stringify(courses));
  }, [courses]);

  const registerForCourse = (courseId, participantData) => {
    const course = courses.find(c => c.id === courseId);

    if (!course) {
      return { success: false, error: 'Kurz nebyl nalezen' };
    }

    if (course.registered >= course.capacity) {
      return { success: false, error: 'Kurz je již plně obsazen' };
    }

    // Kontrola, zda se účastník již nepřihlásil
    const alreadyRegistered = courses.some(c =>
      c.registrations.some(r => r.email === participantData.email)
    );

    if (alreadyRegistered) {
      return { success: false, error: 'Již jste přihlášen/a na jiný termín' };
    }

    setCourses(prevCourses =>
      prevCourses.map(c => {
        if (c.id === courseId) {
          return {
            ...c,
            registered: c.registered + 1,
            registrations: [...c.registrations, {
              ...participantData,
              registeredAt: new Date().toISOString()
            }]
          };
        }
        return c;
      })
    );

    return { success: true, message: 'Registrace proběhla úspěšně' };
  };

  const unregisterFromCourse = (courseId, email) => {
    setCourses(prevCourses =>
      prevCourses.map(c => {
        if (c.id === courseId) {
          const filteredRegistrations = c.registrations.filter(r => r.email !== email);
          return {
            ...c,
            registered: filteredRegistrations.length,
            registrations: filteredRegistrations
          };
        }
        return c;
      })
    );

    return { success: true, message: 'Odhlášení proběhlo úspěšně' };
  };

  const resetAllCourses = () => {
    setCourses(initialCourses);
    localStorage.removeItem('copilot-courses');
  };

  const value = {
    courses,
    registerForCourse,
    unregisterFromCourse,
    resetAllCourses
  };

  return (
    <CourseContext.Provider value={value}>
      {children}
    </CourseContext.Provider>
  );
};
