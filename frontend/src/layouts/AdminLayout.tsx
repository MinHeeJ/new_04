import { Outlet } from 'react-router-dom';
import HeaderBar from '../components/HeaderBar';
import Sidebar from '../components/Sidebar';
export default function AdminLayout() { return <div className="layout"><HeaderBar mode="admin" /><div className="layout-body"><Sidebar mode="admin" /><main className="content"><Outlet /></main></div></div>; }
