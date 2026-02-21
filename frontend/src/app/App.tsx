import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { RootLayout } from './components/RootLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Browse from './pages/Browse';
import ItemDetail from './pages/ItemDetail';
import Upload from './pages/Upload';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';

const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
    <div className="text-8xl mb-4">🌿</div>
    <h1 className="text-stone-900 mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>
      Page not found
    </h1>
    <p className="text-stone-500 mb-6">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <a
      href="/"
      className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-semibold transition-colors"
    >
      Go Home
    </a>
  </div>
);

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Landing },
      { path: 'login', Component: Login },
      { path: 'register', Component: Register },
      { path: 'browse', Component: Browse },
      { path: 'item/:id', Component: ItemDetail },
      {
        // Protected routes
        Component: ProtectedRoute,
        children: [
          { path: 'dashboard', Component: Dashboard },
          { path: 'upload', Component: Upload },
          { path: 'profile', Component: Profile },
          { path: 'admin', Component: AdminDashboard },
        ],
      },
      { path: '*', Component: NotFound },
    ],
  },
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
