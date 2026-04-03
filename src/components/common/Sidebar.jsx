import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useAuth } from '../../hooks/useAuth';
import { logout } from '../../features/auth/authSlice';
import clsx from 'clsx';
import {
  MdDashboard, MdAssignment, MdFactCheck, MdEventNote, MdQuiz, MdLogout, MdClose,
} from 'react-icons/md';
import { HiUsers } from 'react-icons/hi2';
import { FaUniversity } from 'react-icons/fa';

const teacherNavItems = [
  { path: '/teacher/dashboard', label: 'Dashboard', Icon: MdDashboard },
  { path: '/teacher/students', label: 'Students', Icon: HiUsers },
  { path: '/teacher/assignments', label: 'Assignments', Icon: MdAssignment },
  { path: '/teacher/slip-tests', label: 'Slip Tests', Icon: MdQuiz },
  { path: '/teacher/attendance', label: 'Attendance', Icon: MdFactCheck },
  { path: '/teacher/timetable', label: 'Timetable', Icon: MdEventNote },
];

const studentNavItems = [
  { path: '/student/dashboard', label: 'Dashboard', Icon: MdDashboard },
  { path: '/student/assignments', label: 'Assignments', Icon: MdAssignment },
  { path: '/student/attendance', label: 'Attendance', Icon: MdFactCheck },
  { path: '/student/slip-tests', label: 'Slip Tests', Icon: MdQuiz },
  { path: '/student/timetable', label: 'Timetable', Icon: MdEventNote },
];

export default function Sidebar({ onClose }) {
  const { user, isTeacher } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const navItems = isTeacher ? teacherNavItems : studentNavItems;

  function handleLogout() {
    dispatch(logout());
    navigate('/login');
  }

  return (
    <div className="h-full bg-white border-r border-gray-100 flex flex-col shadow-soft">
      {/* Logo */}
      <div className="flex items-center justify-between p-5 border-b border-gray-100">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-sm"><FaUniversity /></span>
          </div>
          <div>
            <p className="font-bold text-gray-900 text-sm leading-none">EduTrack</p>
            <p className="text-xs text-gray-400 mt-0.5">School Management</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50"
        >
          <MdClose className="w-5 h-5" />
        </button>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-primary-50">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0 shadow-sm">
            {user?.avatar || '?'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
            <p className="text-xs text-primary-600 capitalize font-medium">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2 mt-1">
          Menu
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              clsx(isActive ? 'sidebar-link-active' : 'sidebar-link')
            }
          >
            <item.Icon className="w-5 h-5 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors duration-200"
        >
          <MdLogout className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
