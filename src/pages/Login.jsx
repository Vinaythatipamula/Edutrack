import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { login } from '../features/auth/authSlice';
import { useAuth } from '../hooks/useAuth';
import Spinner from '../components/common/Spinner';
import { useEffect } from 'react';
import clsx from 'clsx';
import { MdSchool, MdVisibility, MdVisibilityOff, MdError, MdBolt } from 'react-icons/md';
import { HiAcademicCap } from 'react-icons/hi2';
import { FaUniversity } from 'react-icons/fa';

const DEMO_CREDENTIALS = {
  teacher: { email: 'teacher@edutrack.edu', password: 'teacher123' },
  student: { email: 'student@edutrack.edu', password: 'student123' },
};

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, role, loading, error } = useAuth();
  const [selectedRole, setSelectedRole] = useState('teacher');
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard', { replace: true });
    }
  }, [isAuthenticated, role, navigate]);

  function fillDemo() {
    const creds = DEMO_CREDENTIALS[selectedRole];
    setValue('email', creds.email);
    setValue('password', creds.password);
  }

  function onSubmit(data) {
    dispatch(login(data.email, data.password, selectedRole));
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        {/* <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" /> */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo / Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-xl mb-4">
            <span className="text-2xl font-black"><FaUniversity /></span>
          </div>
          <h1 className="text-3xl font-black text-primary-600 tracking-tight">EduTrack</h1>
          <p className="text-primary-500 mt-1 text-sm">School Management System</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-7">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Welcome back</h2>
          <p className="text-sm text-gray-500 mb-6">Sign in to continue to your dashboard</p>

          {/* Role Selector */}
          <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-xl">
            {['teacher', 'student'].map((r) => (
              <button
                key={r}
                type="button"
                id={`role-${r}`}
                onClick={() => setSelectedRole(r)}
                className={clsx(
                  'flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200',
                  selectedRole === r
                    ? 'bg-white text-primary-700 shadow-card'
                    : 'text-gray-500 hover:text-gray-700'
                )}
              >
                {r === 'teacher'
                  ? <MdSchool className="w-4 h-4" />
                  : <HiAcademicCap className="w-4 h-4" />}
                <span className="capitalize">{r}</span>
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {/* Email */}
            <div>
              <label className="label">Email Address</label>
              <input
                id="login-email"
                type="email"
                placeholder={`${selectedRole}@edutrack.edu`}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email format' },
                })}
                className={clsx('input-field', errors.email && 'border-danger-400 ring-1 ring-danger-300')}
              />
              {errors.email && (
                <p className="text-xs text-danger-600 mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' },
                  })}
                  className={clsx('input-field pr-10', errors.password && 'border-danger-400 ring-1 ring-danger-300')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword
                    ? <MdVisibilityOff className="w-5 h-5" />
                    : <MdVisibility className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-danger-600 mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-danger-50 border border-danger-200 rounded-xl text-sm text-danger-600 animate-slide-up flex items-center gap-2">
                <MdError className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              id="login-submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Spinner size="sm" />
                  <span>Signing in...</span>
                </>
              ) : (
                `Sign in as ${selectedRole === 'teacher' ? 'Teacher' : 'Student'}`
              )}
            </button>
          </form>

          {/* Demo Fill */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-center text-gray-400 mb-3">Quick access with demo credentials</p>
            <button
              type="button"
              id="demo-fill-btn"
              onClick={fillDemo}
              className="w-full btn-secondary text-sm flex items-center justify-center gap-2"
            >
              <MdBolt className="w-4 h-4 text-warning-500" />
              Auto-fill {selectedRole === 'teacher' ? 'Teacher' : 'Student'} Demo
            </button>
          </div>
        </div>

        {/* Credits */}
        <p className="text-center text-primary-500 text-xs mt-6">
          EduTrack School Management System v1.0
        </p>
      </div>
    </div>
  );
}
