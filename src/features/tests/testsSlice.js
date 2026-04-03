import { createSlice } from '@reduxjs/toolkit';
import { mockTests } from '../../mock/tests';

const initialState = {
  tests: mockTests,
  loading: false,
  error: null,
};

const testsSlice = createSlice({
  name: 'tests',
  initialState,
  reducers: {
    addTest(state, action) {
      state.tests.unshift({
        ...action.payload,
        id: `t${Date.now()}`,
        results: {},
      });
    },
    addResult(state, action) {
      const { testId, studentId, marks } = action.payload;
      const test = state.tests.find((t) => t.id === testId);
      if (test) {
        if (!test.results) test.results = {};
        test.results[studentId] = marks;
      }
    },
    deleteTest(state, action) {
      state.tests = state.tests.filter((t) => t.id !== action.payload);
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const { addTest, addResult, deleteTest, setLoading } = testsSlice.actions;

export const selectAllTests = (state) => state.tests.tests;

export default testsSlice.reducer;
