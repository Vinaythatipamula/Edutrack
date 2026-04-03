import { createSlice } from '@reduxjs/toolkit';
import { mockStudents } from '../../mock/students';

const initialState = {
  students: mockStudents,
  loading: false,
  error: null,
  searchQuery: '',
  selectedClass: 'all',
};

const studentsSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
    },
    addStudent(state, action) {
      state.students.push({
        ...action.payload,
        id: `s${Date.now()}`,
        attendance: 100,
        marks: 0,
        pendingAssignments: 0,
        latestTestScore: 0,
        avatar: action.payload.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2),
      });
    },
    updateStudent(state, action) {
      const idx = state.students.findIndex((s) => s.id === action.payload.id);
      if (idx !== -1) Object.assign(state.students[idx], action.payload);
    },
    deleteStudent(state, action) {
      state.students = state.students.filter((s) => s.id !== action.payload);
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedClass(state, action) {
      state.selectedClass = action.payload;
    },
  },
});

export const {
  setLoading,
  addStudent,
  updateStudent,
  deleteStudent,
  setSearchQuery,
  setSelectedClass,
} = studentsSlice.actions;

export const selectAllStudents = (state) => state.students.students;

export const selectFilteredStudents = (state) => {
  const { students, searchQuery, selectedClass } = state.students;
  return students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchClass = selectedClass === 'all' || s.class === selectedClass;
    return matchSearch && matchClass;
  });
};

export default studentsSlice.reducer;
