import React from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const loc = useLocation();

  const navLinkClass = (path) =>
    `px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${
      loc.pathname === path
        ? 'bg-ocean-accent text-white shadow'
        : 'text-ocean-dark hover:bg-ocean-accent/80 hover:text-white'
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-30 bg-ocean-primary/90 backdrop-blur shadow-nav-light dark:shadow-nav-dark transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-ocean-accent font-bold text-lg flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-shadow">
            I
          </div>
          <span className="text-lg font-bold text-ocean-dark hidden sm:inline-block">IWK</span>
        </Link>
        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          <Link to="/" className={navLinkClass("/")}>Home</Link>
          <Link to="/learning" className={navLinkClass("/learning")}>Learning</Link>
          <Link to="/about" className={navLinkClass("/about")}>About</Link>
        </nav>
        {/* Theme Toggle */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
