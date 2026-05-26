import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null); // 'student' | 'teacher'
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // ── Rehydrate from localStorage ─────────────────────────────────────────────
  useEffect(() => {
    const savedToken = localStorage.getItem('gyanplay_token');
    const savedUser = localStorage.getItem('gyanplay_user');
    const savedRole = localStorage.getItem('gyanplay_role');

    if (savedToken && savedUser && savedRole) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
        setRole(savedRole);
      } catch {
        localStorage.removeItem('gyanplay_token');
        localStorage.removeItem('gyanplay_user');
        localStorage.removeItem('gyanplay_role');
      }
    }
    setIsLoading(false);
  }, []);

  // ── Student Login ────────────────────────────────────────────────────────────
  const studentLogin = useCallback(async (name, pin, classLevel) => {
    const data = await api.post('/auth/student/login', { name, pin, classLevel });
    const { token: newToken, student } = data;
    localStorage.setItem('gyanplay_token', newToken);
    localStorage.setItem('gyanplay_user', JSON.stringify(student));
    localStorage.setItem('gyanplay_role', 'student');
    setToken(newToken);
    setUser(student);
    setRole('student');
    return student;
  }, []);

  // ── Student Register ─────────────────────────────────────────────────────────
  const studentRegister = useCallback(async (name, pin, classLevel, avatar) => {
    const data = await api.post('/auth/student/register', { name, pin, classLevel, avatar });
    const { token: newToken, student } = data;
    localStorage.setItem('gyanplay_token', newToken);
    localStorage.setItem('gyanplay_user', JSON.stringify(student));
    localStorage.setItem('gyanplay_role', 'student');
    setToken(newToken);
    setUser(student);
    setRole('student');
    return student;
  }, []);

  // ── Teacher Login ────────────────────────────────────────────────────────────
  const teacherLogin = useCallback(async (email, password) => {
    const data = await api.post('/auth/teacher/login', { email, password });
    const { token: newToken, teacher } = data;
    localStorage.setItem('gyanplay_token', newToken);
    localStorage.setItem('gyanplay_user', JSON.stringify(teacher));
    localStorage.setItem('gyanplay_role', 'teacher');
    setToken(newToken);
    setUser(teacher);
    setRole('teacher');
    return teacher;
  }, []);

  // ── Logout ───────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    localStorage.removeItem('gyanplay_token');
    localStorage.removeItem('gyanplay_user');
    localStorage.removeItem('gyanplay_role');
    setToken(null);
    setUser(null);
    setRole(null);
  }, []);

  // ── Update user data (after XP/badge changes) ────────────────────────────────
  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      localStorage.setItem('gyanplay_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isAuthenticated = !!token && !!user;
  const isStudent = role === 'student';
  const isTeacher = role === 'teacher';

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        token,
        isLoading,
        isAuthenticated,
        isStudent,
        isTeacher,
        studentLogin,
        studentRegister,
        teacherLogin,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
