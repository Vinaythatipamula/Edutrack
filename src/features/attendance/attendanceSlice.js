import { createSlice } from '@reduxjs/toolkit';
import { mockAttendanceRecords } from '../../mock/attendance';

const initialState = {
  records: mockAttendanceRecords,
  loading: false,
  selectedDate: new Date().toISOString().split('T')[0],
  error: null,
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    markAttendance(state, action) {
      const { date, studentId, status } = action.payload;
      if (!state.records[date]) state.records[date] = {};
      state.records[date][studentId] = status;
    },
    setAttendanceBulk(state, action) {
      const { date, records } = action.payload;
      state.records[date] = records;
    },
    setSelectedDate(state, action) {
      state.selectedDate = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const { markAttendance, setAttendanceBulk, setSelectedDate, setLoading } =
  attendanceSlice.actions;

export const selectAttendanceRecords = (state) => state.attendance.records;
export const selectSelectedDate = (state) => state.attendance.selectedDate;
export const selectAttendanceForDate = (date) => (state) =>
  state.attendance.records[date] || {};

export default attendanceSlice.reducer;
