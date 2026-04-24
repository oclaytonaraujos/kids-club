import { Navigate, useLocation } from 'react-router-dom';
import { useAuth, UserRole } from '../../lib/AuthContext';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

const rolePath: Record<UserRole, string> = {
  student: '/dashboard/aluno',
  teacher: '/dashboard/professor',
  admin: '/dashboard/admin',
};

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { appUser, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF1B8D]" />
      </div>
    );
  }

  if (!appUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(appUser.role)) {
    return <Navigate to={rolePath[appUser.role]} replace />;
  }

  return <>{children}</>;
}
