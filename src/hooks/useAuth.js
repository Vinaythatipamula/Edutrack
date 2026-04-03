import { useSelector } from 'react-redux';
import { selectAuth, selectRole, selectIsAuthenticated } from '../features/auth/authSlice';

export function useAuth() {
  const auth = useSelector(selectAuth);
  const role = useSelector(selectRole);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  return {
    user: auth.user,
    token: auth.token,
    role,
    isAuthenticated,
    isTeacher: role === 'teacher',
    isStudent: role === 'student',
    loading: auth.loading,
    error: auth.error,
  };
}
