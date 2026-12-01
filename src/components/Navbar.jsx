import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  Search, Menu, X, BookOpen, Upload, GitBranch, LayoutDashboard, Layers
} from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const navigate = useNavigate();

  const links = [
    { to: '/explore', label: 'Explore', icon: <BookOpen size={15} /> },
    { to: '/submit', label: 'Submit', icon: <Upload size={15} /> },
    { to: '/taxonomy', label: 'Taxonomy', icon: <Layers size={15} /> },
    { to: '/analyze', label: 'Analyze Repo', icon: <GitBranch size={15} /> },
    { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={15} /> },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/explore?q=${encodeURIComponent(searchVal.trim())}`);
    setMobileOpen(false);
  };

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-inner container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" aria-label="HackAtlas home">
          <span className="navbar-logo-mark" aria-hidden>⬡</span>
          <span className="navbar-wordmark">HackAtlas</span>
        </Link>

        {/* Desktop links */}
        <div className="navbar-links hide-mobile">
          {links.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
            >
              {icon}
              {label}
            </NavLink>
          ))}
        </div>

        {/* Desktop search */}
        <form className="navbar-search hide-mobile" onSubmit={handleSearch} role="search">
          <Search size={14} className="navbar-search-icon" aria-hidden />
          <input
            type="search"
            placeholder="Search projects…"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="navbar-search-input"
            aria-label="Search projects"
          />
        </form>

        {/* Mobile toggle */}
        <button
          className="navbar-mobile-toggle show-mobile-only btn btn-ghost btn-icon"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="navbar-mobile-menu show-mobile-only animate-fade-in">
          <div className="navbar-mobile-inner container">
            <form className="navbar-mobile-search" onSubmit={handleSearch} role="search">
              <Search size={14} aria-hidden />
              <input
                type="search"
                placeholder="Search projects…"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                aria-label="Search projects"
              />
            </form>
            <div className="navbar-mobile-links">
              {links.map(({ to, label, icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) => `navbar-mobile-link${isActive ? ' active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {icon}
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
