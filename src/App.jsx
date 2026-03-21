import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './i18n/index';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import LearnPage from './pages/LearnPage';
import { useAuth } from './hooks/useAuth';
import { useProgress } from './hooks/useProgress';
import useStore from './store/useStore';
import './App.css';

function ProtectedRoute({ children }) {
  const { user, authReady } = useStore();
  if (!authReady) return <div className="page-loading">Загрузка...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function AppContent() {
  useAuth();
  useProgress();

  return (
    <div className="app">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
          <Route path="/learn/:topic" element={
            <ProtectedRoute><LearnPage /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
