import "./Navbar.css";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import Logo from "../../common/Logo";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <header className="navbar">

      <div className="navbar-container">

        {/* Logo */}

        <div className="navbar-logo">

          <Logo size="small" />

        </div>

        {/* Desktop Navigation */}

        <nav className="navbar-links">

          <a href="#home">Home</a>

          <a href="#features">Features</a>

          <a href="#ai-tools">AI Tools</a>

          <a href="#about">About</a>

          <a href="#contact">Contact</a>

        </nav>

        {/* Desktop Buttons */}

        <div className="navbar-buttons">

          <button className="login-button">

            Log in

          </button>

          <button className="signup-button">

            Sign up for free

          </button>

        </div>

        {/* Mobile Menu Button */}

        <div
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

      </div>

      {/* Mobile Drawer */}

      {menuOpen && (

        <div className="mobile-menu">

          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>

          <a href="#ai-tools" onClick={() => setMenuOpen(false)}>
            AI Tools
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

          <button
            className="mobile-login"
            onClick={() => setMenuOpen(false)}
          >
            Log in
          </button>

          <button
            className="mobile-signup"
            onClick={() => setMenuOpen(false)}
          >
            Sign up for free
          </button>

        </div>

      )}

    </header>

  );
}

export default Navbar;