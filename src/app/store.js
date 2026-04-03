import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import studentsReducer from '../features/students/studentsSlice';
import assignmentsReducer from '../features/assignments/assignmentsSlice';
import attendanceReducer from '../features/attendance/attendanceSlice';
import testsReducer from '../features/tests/testsSlice';
import insightsReducer from '../features/insights/insightsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    students: studentsReducer,
    assignments: assignmentsReducer,
    attendance: attendanceReducer,
    tests: testsReducer,
    insights: insightsReducer,
  },
});

export default store;
