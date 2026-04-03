import { createSlice } from '@reduxjs/toolkit';
import { mockAssignments } from '../../mock/assignments';

const initialState = {
  assignments: mockAssignments,
  loading: false,
  error: null,
};

const assignmentsSlice = createSlice({
  name: 'assignments',
  initialState,
  reducers: {
    addAssignment(state, action) {
      state.assignments.unshift({
        ...action.payload,
        id: `a${Date.now()}`,
        createdAt: new Date().toISOString().split('T')[0],
        status: 'active',
      });
    },
    deleteAssignment(state, action) {
      state.assignments = state.assignments.filter((a) => a.id !== action.payload);
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const { addAssignment, deleteAssignment, setLoading } = assignmentsSlice.actions;

export const selectAllAssignments = (state) => state.assignments.assignments;
export const selectActiveAssignments = (state) =>
  state.assignments.assignments.filter((a) => a.status === 'active');

export default assignmentsSlice.reducer;
