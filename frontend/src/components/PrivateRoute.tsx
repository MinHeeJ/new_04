import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/auth-store';
export default function PrivateRoute() { return useAuthStore((s) => s.isAuthenticated) ? <Outlet /> : <Navigate to="/login" replace />; }
