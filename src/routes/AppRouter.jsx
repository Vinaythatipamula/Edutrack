import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';
import Login from '../pages/Login';

// Teacher Pages
import TeacherDashboard from '../pages/teacher/Dashboard';
import TeacherStudents from '../pages/teacher/Students';
import TeacherAssignments from '../pages/teacher/Assignments';
import TeacherSlipTests from '../pages/teacher/SlipTests';
import TeacherAttendance from '../pages/teacher/Attendance';
import TeacherTimetable from '../pages/teacher/Timetable';

// Student Pages
import StudentDashboard from '../pages/student/Dashboard';
import StudentAssignments from '../pages/student/Assignments';
import StudentAttendance from '../pages/student/Attendance';
import StudentSlipTests from '../pages/student/SlipTests';
import StudentTimetable from '../pages/student/Timetable';

function RootRedirect() {
  const { isAuthenticated, role } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role === 'teacher') return <Navigate to="/teacher/dashboard" replace />;
  return <Navigate to="/student/dashboard" replace />;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<RootRedirect />} />

        {/* Teacher Routes */}
        <Route
          path="/teacher"
          element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="students" element={<TeacherStudents />} />
          <Route path="assignments" element={<TeacherAssignments />} />
          <Route path="slip-tests" element={<TeacherSlipTests />} />
          <Route path="attendance" element={<TeacherAttendance />} />
          <Route path="timetable" element={<TeacherTimetable />} />
        </Route>

        {/* Student Routes */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="assignments" element={<StudentAssignments />} />
          <Route path="attendance" element={<StudentAttendance />} />
          <Route path="slip-tests" element={<StudentSlipTests />} />
          <Route path="timetable" element={<StudentTimetable />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
