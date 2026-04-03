import { useAuth } from '../../hooks/useAuth';
import { useLocation } from 'react-router-dom';
import { MdSchool } from 'react-icons/md';
import { HiAcademicCap } from 'react-icons/hi2';

const PAGE_TITLES = {
  '/teacher/dashboard': 'Dashboard',
  '/teacher/students': 'Students',
  '/teacher/assignments': 'Assignments',
  '/teacher/slip-tests': 'Slip Tests',
  '/teacher/attendance': 'Attendance',
  '/teacher/timetable': 'Timetable',
  '/student/dashboard': 'Dashboard',
  '/student/assignments': 'Assignments',
  '/student/attendance': 'Attendance',
  '/student/slip-tests': 'Slip Tests',
  '/student/timetable': 'Timetable',
};

export default function Navbar({ onMenuClick }) {
  const { user, isTeacher } = useAuth();
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || 'EduTrack';

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <header className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3.5 flex items-center justify-between flex-shrink-0">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors"
          id="nav-menu-btn"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div>
          <h1 className="text-lg font-bold text-gray-900 leading-none">{title}</h1>
          <p className="text-xs text-gray-400 mt-0.5 hidden sm:block">{today}</p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Role badge */}
        <span className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
          ${isTeacher ? 'bg-primary-100 text-primary-700' : 'bg-accent-100 text-accent-700'}`}>
          {isTeacher
            ? <MdSchool className="w-3.5 h-3.5" />
            : <HiAcademicCap className="w-3.5 h-3.5" />}
          {isTeacher ? 'Teacher' : 'Student'}
        </span>

        {/* Notification bell */}
        <button className="relative p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors" id="notif-btn">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full ring-2 ring-white"></span>
        </button>

        {/* User avatar */}
        <div className="w-8 h-8 rounded-xl bg-primary-600 flex items-center justify-center text-white font-semibold text-xs shadow-sm cursor-pointer">
          {user?.avatar || '?'}
        </div>
      </div>
    </header>
  );
}
