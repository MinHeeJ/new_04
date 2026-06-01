import { Outlet } from 'react-router-dom';
import HeaderBar from '../components/HeaderBar';
import Sidebar from '../components/Sidebar';
export default function PortalLayout() { return <div className="layout"><HeaderBar mode="portal" /><div className="layout-body"><Sidebar mode="portal" /><main className="content"><Outlet /></main></div></div>; }
