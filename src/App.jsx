import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';

import Home from "./Home";
import Projects from "./Projects";
import Skills from "./Skills";
import Reflection from "./Reflection";

function App() {
  return (
    <BrowserRouter>
      <Layout />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/reflection" element={<Reflection />} />
      </Routes>
    </BrowserRouter>
  );
}

function Layout() {
  const links = [
    { to: '/', label: 'Home' },
    { to: '/skills', label: 'Skills' },
    { to: '/projects', label: 'Projects' },
    { to: '/reflection', label: 'Reflection' },
  ];

  return (
    <>
      <nav className="bg-slate-900/90 shadow-2xl sticky top-0 z-50 border-b border-blue-500/20 animate-fade-in">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="nav-logo text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent animate-pulse-slow">
              MY PORTFOLIO
            </div>
            <div className="hidden md:flex space-x-8">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    isActive
                      ? 'text-blue-400 font-bold border-b-2 border-blue-400 pb-1'
                      : 'text-gray-300 font-medium hover:text-blue-400 transition-all'
                  }
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <MobileNav links={links} />
          </div>
        </div>
      </nav>
      <Outlet />
    </>
  );
}

function MobileNav({ links }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="md:hidden text-gray-300 hover:text-blue-400 transition-colors"
        onClick={() => setOpen((val) => !val)}
        aria-label="Toggle navigation"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {open && (
        <div className="md:hidden pb-4 mobile-menu">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `block py-2 px-4 rounded ${
                  isActive
                    ? 'text-blue-400 font-semibold bg-blue-900/30'
                    : 'text-gray-300 hover:text-blue-400 hover:bg-blue-900/30'
                }`
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

export default App;


