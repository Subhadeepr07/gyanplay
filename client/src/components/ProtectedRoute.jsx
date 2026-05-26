import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requireTeacher = false }) => {
  const { isAuthenticated, isLoading, isTeacher, isStudent } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0e17]">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce-slow">📚</div>
          <div className="text-white text-xl font-bold animate-pulse">GyanPlay लोड हो रहा है...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (requireTeacher && !isTeacher) {
    return <Navigate to="/dashboard" replace />;
  }

  if (!requireTeacher && isTeacher) {
    return <Navigate to="/teacher" replace />;
  }

  return children;
};

export default ProtectedRoute;
