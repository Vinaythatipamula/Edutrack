import { createSlice } from '@reduxjs/toolkit';
import { mockStudents } from '../../mock/students';
import { enrichStudentsWithRisk, groupByRisk } from '../../utils/riskEngine';

const enriched = enrichStudentsWithRisk(mockStudents);
const grouped = groupByRisk(enriched);

const initialState = {
  all: enriched,
  grouped,
  activeFilter: 'all', // 'all' | 'High' | 'Medium' | 'Low'
};

const insightsSlice = createSlice({
  name: 'insights',
  initialState,
  reducers: {
    setInsightsFilter(state, action) {
      state.activeFilter = action.payload;
    },
    refreshInsights(state, action) {
      // Called when student data changes
      const students = action.payload;
      const enriched = enrichStudentsWithRisk(students);
      state.all = enriched;
      state.grouped = groupByRisk(enriched);
    },
  },
});

export const { setInsightsFilter, refreshInsights } = insightsSlice.actions;

export const selectInsights = (state) => state.insights;
export const selectGroupedInsights = (state) => state.insights.grouped;

export const selectFilteredInsights = (state) => {
  const { all, activeFilter } = state.insights;
  if (activeFilter === 'all') return all;
  return all.filter((s) => s.riskLevel === activeFilter);
};

export default insightsSlice.reducer;
