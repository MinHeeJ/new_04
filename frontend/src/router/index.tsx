import { createBrowserRouter, Navigate } from 'react-router-dom';
import PrivateRoute from '../components/PrivateRoute';
import AdminLayout from '../layouts/AdminLayout';
import PortalLayout from '../layouts/PortalLayout';
import LoginPage from '../pages/LoginPage';
import AdminHomePage from '../pages/admin/AdminHomePage';
import AdminFolderPage from '../pages/admin/AdminFolderPage';
import ArticleEditPage from '../pages/admin/ArticleEditPage';
import PortalHomePage from '../pages/portal/PortalHomePage';
import FolderPage from '../pages/portal/FolderPage';
import ArticleReadPage from '../pages/portal/ArticleReadPage';

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/portal" replace /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/portal', element: <PortalLayout />, children: [
    { index: true, element: <PortalHomePage /> },
    { path: 'folder/:folderCode', element: <FolderPage /> },
    { path: 'article/:articleCode', element: <ArticleReadPage /> }
  ]},
  { path: '/admin', element: <PrivateRoute />, children: [
    { element: <AdminLayout />, children: [
      { index: true, element: <AdminHomePage /> },
      { path: 'folder/:folderCode', element: <AdminFolderPage /> },
      { path: 'article/new', element: <ArticleEditPage /> },
      { path: 'article/:articleCode', element: <ArticleEditPage /> }
    ]}
  ]}
]);
