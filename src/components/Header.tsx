import './Header.css';
import { useState } from 'react';
import profileImage from '../assets/profile.jpg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-container">
          <h1 className="nav-logo">Farhana P</h1>
          <button className="nav-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
            <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
          </button>
          <ul className={`nav-menu ${isMenuOpen ? 'nav-menu-active' : ''}`}>
            <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
            <li><a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a></li>
            <li><a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a></li>
            <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
          </ul>
        </div>
      </nav>
      <div className="hero">
        <div className="hero-content">
          <div className="hero-image">
            <img src={profileImage} alt="Farhana P" className="profile-img" />
          </div>
          <div className="hero-text">
            <h1>Hello, I'm Farhana</h1>
            <p>Junior MERN Stack Developer | UAE</p>
            <p>Passionate about building modern, scalable web applications and creating seamless user experiences.</p>
            <a href="#contact" className="btn btn-primary"><span>Get In Touch</span></a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
