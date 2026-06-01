import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/auth-store';
export default function HeaderBar({ mode = 'portal' }: { mode?: 'portal' | 'admin' }) {
  const { username, isAuthenticated, logout } = useAuthStore();
  return <div className="header-bar"><Link className="header-brand" to={mode === 'admin' ? '/admin' : '/portal'}>Glacier CMS</Link><div className="header-actions"><span>{mode === 'admin' ? 'Admin' : 'Portal'}</span>{isAuthenticated ? <><span>{username}</span><button className="btn btn-secondary" onClick={logout}>Logout</button></> : <Link to="/login">Login</Link>}</div></div>;
}
