// Základní data pro školení GitHub Copilot
export const initialCourses = [
  {
    id: 1,
    name: "GitHub Copilot - Základy",
    date: "2024-01-15",
    time: "9:00 - 12:00",
    location: "Místnost A1",
    capacity: 20,
    registered: 0,
    registrations: []
  },
  {
    id: 2,
    name: "GitHub Copilot - Základy",
    date: "2024-01-18",
    time: "13:00 - 16:00",
    location: "Místnost A2",
    capacity: 20,
    registered: 0,
    registrations: []
  },
  {
    id: 3,
    name: "GitHub Copilot - Základy",
    date: "2024-01-22",
    time: "9:00 - 12:00",
    location: "Místnost B1",
    capacity: 20,
    registered: 0,
    registrations: []
  },
  {
    id: 4,
    name: "GitHub Copilot - Základy",
    date: "2024-01-25",
    time: "13:00 - 16:00",
    location: "Místnost B2",
    capacity: 20,
    registered: 0,
    registrations: []
  },
  {
    id: 5,
    name: "GitHub Copilot - Základy",
    date: "2024-01-29",
    time: "9:00 - 12:00",
    location: "Místnost C1",
    capacity: 20,
    registered: 0,
    registrations: []
  }
];

// Pomocné funkce pro práci s daty
export const getAvailableCourses = (courses) => {
  return courses.filter(course => course.registered < course.capacity);
};

export const getFullCourses = (courses) => {
  return courses.filter(course => course.registered >= course.capacity);
};

export const isCourseFull = (course) => {
  return course.registered >= course.capacity;
};

export const getAvailableSpots = (course) => {
  return course.capacity - course.registered;
};
