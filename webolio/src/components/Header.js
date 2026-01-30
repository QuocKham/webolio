import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Dùng react-router-dom

export default function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header id="main-header" className={!isVisible ? 'header-hidden' : ''}>
      <nav>
        {/* Trong React Router, dùng to="..." thay vì href="..." */}
        <Link href="/" className="logo">Lalarn</Link>
        <ul>
          <li><a href="/#home">Home</a></li>
          <li><a href="/#projects">Projects</a></li>
          <li><Link to="/project-website">API Demo</Link></li>
          <li><a href="/#about">About</a></li>
        </ul>
      </nav>
    </header>
  );
}