import { createSlice } from '@reduxjs/toolkit';

// Mock users for login
const MOCK_USERS = {
  teacher: {
    id: 'teacher-001',
    name: 'Ms. Sarah Johnson',
    email: 'teacher@edutrack.edu',
    role: 'teacher',
    avatar: 'SJ',
    subject: 'Mathematics',
    department: 'Science & Math',
  },
  student: {
    id: 's1',
    name: 'Aarav Sharma',
    email: 'student@edutrack.edu',
    role: 'student',
    avatar: 'AS',
    class: '10-A',
    rollNo: 'CS101',
  },
};

function generateMockToken(role) {
  return `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ role, exp: Date.now() + 86400000 }))}.mock-signature-${role}`;
}

function getStoredAuth() {
  try {
    const token = localStorage.getItem('edutrack_token');
    const user = JSON.parse(localStorage.getItem('edutrack_user') || 'null');
    if (token && user) return { token, user, isAuthenticated: true };
  } catch {
    // ignore
  }
  return { token: null, user: null, isAuthenticated: false };
}

const stored = getStoredAuth();

const initialState = {
  user: stored.user,
  token: stored.token,
  isAuthenticated: stored.isAuthenticated,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action) {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      localStorage.setItem('edutrack_token', token);
      localStorage.setItem('edutrack_user', JSON.stringify(user));
    },
    loginFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('edutrack_token');
      localStorage.removeItem('edutrack_user');
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;

// Thunk: simulate async login
export function login(email, password, role) {
  return (dispatch) => {
    dispatch(loginStart());
    setTimeout(() => {
      // Mock validation
      const validCredentials = {
        teacher: { email: 'teacher@edutrack.edu', password: 'teacher123' },
        student: { email: 'student@edutrack.edu', password: 'student123' },
      };
      const creds = validCredentials[role];
      if (creds && email === creds.email && password === creds.password) {
        const user = MOCK_USERS[role];
        const token = generateMockToken(role);
        dispatch(loginSuccess({ user, token }));
      } else {
        dispatch(loginFailure('Invalid email or password. Please try again.'));
      }
    }, 800);
  };
}

export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectRole = (state) => state.auth.user?.role;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;

export default authSlice.reducer;
