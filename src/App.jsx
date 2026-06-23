import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import Dashboard from './pages/Dashboard';
import Reading from './pages/Reading';
import Practice from './pages/Practice';
import Vocab from './pages/Vocab';
import Profile from './pages/Profile';
import { Home, BookOpen, ListChecks, Notebook, User } from 'lucide-react';
import './App.css';

const NAV_ITEMS = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/vocab', icon: Notebook, label: 'Vocab' },
  { path: '/profile', icon: User, label: 'Profile' },
];

function BottomNav() {
  const location = useLocation();
  if (location.pathname.startsWith('/reading/') || location.pathname.startsWith('/practice/')) return null;
  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map(item => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          end={item.path === '/'}
        >
          <item.icon size={20} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

function BackgroundOrbs() {
  return (
    <div className="bg-orbs">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
    </div>
  );
}

function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <BackgroundOrbs />
        <div className="app-shell">
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/reading/:id" element={<Reading />} />
              <Route path="/practice/:id" element={<Practice />} />
              <Route path="/vocab" element={<Vocab />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          <BottomNav />
        </div>
      </BrowserRouter>
    </GameProvider>
  );
}

export default App;
