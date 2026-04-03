const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

export const mockTimetable = {
  Monday: [
    { period: 1, subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 12', time: '8:00 - 8:45', color: 'primary' },
    { period: 2, subject: 'Physics', teacher: 'Ms. Patel', room: 'Lab 2', time: '8:50 - 9:35', color: 'accent' },
    { period: 3, subject: 'English', teacher: 'Mrs. Nair', room: 'Room 8', time: '9:40 - 10:25', color: 'warning' },
    { period: 4, subject: 'Break', teacher: '', room: '', time: '10:25 - 10:45', color: 'gray' },
    { period: 5, subject: 'Chemistry', teacher: 'Mr. Mehta', room: 'Lab 3', time: '10:45 - 11:30', color: 'danger' },
    { period: 6, subject: 'History', teacher: 'Ms. Reddy', room: 'Room 5', time: '11:35 - 12:20', color: 'primary' },
    { period: 7, subject: 'Physical Education', teacher: 'Mr. Kumar', room: 'Ground', time: '1:00 - 1:45', color: 'accent' },
  ],
  Tuesday: [
    { period: 1, subject: 'Biology', teacher: 'Ms. Joshi', room: 'Lab 1', time: '8:00 - 8:45', color: 'accent' },
    { period: 2, subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 12', time: '8:50 - 9:35', color: 'primary' },
    { period: 3, subject: 'English', teacher: 'Mrs. Nair', room: 'Room 8', time: '9:40 - 10:25', color: 'warning' },
    { period: 4, subject: 'Break', teacher: '', room: '', time: '10:25 - 10:45', color: 'gray' },
    { period: 5, subject: 'Physics', teacher: 'Ms. Patel', room: 'Lab 2', time: '10:45 - 11:30', color: 'accent' },
    { period: 6, subject: 'Computer Science', teacher: 'Mr. Verma', room: 'Computer Lab', time: '11:35 - 12:20', color: 'primary' },
  ],
  Wednesday: [
    { period: 1, subject: 'Chemistry', teacher: 'Mr. Mehta', room: 'Lab 3', time: '8:00 - 8:45', color: 'danger' },
    { period: 2, subject: 'History', teacher: 'Ms. Reddy', room: 'Room 5', time: '8:50 - 9:35', color: 'primary' },
    { period: 3, subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 12', time: '9:40 - 10:25', color: 'primary' },
    { period: 4, subject: 'Break', teacher: '', room: '', time: '10:25 - 10:45', color: 'gray' },
    { period: 5, subject: 'English', teacher: 'Mrs. Nair', room: 'Room 8', time: '10:45 - 11:30', color: 'warning' },
    { period: 6, subject: 'Biology', teacher: 'Ms. Joshi', room: 'Lab 1', time: '11:35 - 12:20', color: 'accent' },
  ],
  Thursday: [
    { period: 1, subject: 'Computer Science', teacher: 'Mr. Verma', room: 'Computer Lab', time: '8:00 - 8:45', color: 'primary' },
    { period: 2, subject: 'Physics', teacher: 'Ms. Patel', room: 'Lab 2', time: '8:50 - 9:35', color: 'accent' },
    { period: 3, subject: 'History', teacher: 'Ms. Reddy', room: 'Room 5', time: '9:40 - 10:25', color: 'primary' },
    { period: 4, subject: 'Break', teacher: '', room: '', time: '10:25 - 10:45', color: 'gray' },
    { period: 5, subject: 'Chemistry', teacher: 'Mr. Mehta', room: 'Lab 3', time: '10:45 - 11:30', color: 'danger' },
    { period: 6, subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 12', time: '11:35 - 12:20', color: 'primary' },
  ],
  Friday: [
    { period: 1, subject: 'English', teacher: 'Mrs. Nair', room: 'Room 8', time: '8:00 - 8:45', color: 'warning' },
    { period: 2, subject: 'Biology', teacher: 'Ms. Joshi', room: 'Lab 1', time: '8:50 - 9:35', color: 'accent' },
    { period: 3, subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 12', time: '9:40 - 10:25', color: 'primary' },
    { period: 4, subject: 'Break', teacher: '', room: '', time: '10:25 - 10:45', color: 'gray' },
    { period: 5, subject: 'Computer Science', teacher: 'Mr. Verma', room: 'Computer Lab', time: '10:45 - 11:30', color: 'primary' },
    { period: 6, subject: 'Physical Education', teacher: 'Mr. Kumar', room: 'Ground', time: '11:35 - 12:20', color: 'accent' },
  ],
  Saturday: [
    { period: 1, subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 12', time: '8:00 - 8:45', color: 'primary' },
    { period: 2, subject: 'Chemistry', teacher: 'Mr. Mehta', room: 'Lab 3', time: '8:50 - 9:35', color: 'danger' },
    { period: 3, subject: 'English', teacher: 'Mrs. Nair', room: 'Room 8', time: '9:40 - 10:25', color: 'warning' },
  ],
  Sunday: [],
};

export const getTodaySchedule = () => {
  return mockTimetable[today] || mockTimetable['Monday'];
};

export const todayDay = today;
