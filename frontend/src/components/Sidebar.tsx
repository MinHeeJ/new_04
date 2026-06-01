import { NavLink } from 'react-router-dom';
export default function Sidebar({ mode = 'portal' }: { mode?: 'portal' | 'admin' }) {
  return <aside className="sidebar"><nav>{mode === 'admin' ? <><NavLink to="/admin" end>대시보드</NavLink><NavLink to="/admin/folder/root">폴더 관리</NavLink><NavLink to="/admin/article/new">새 게시글</NavLink></> : <><NavLink to="/portal" end>포털 홈</NavLink><NavLink to="/portal/folder/root">폴더 탐색</NavLink></>}</nav></aside>;
}
