import { useEffect, useState } from "react";
import MobileMenu from "./MobileMenu";
import React from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  };

  const toggleMenu = () => {
    setMenuOpen(prev => {
      const next = !prev;
      document.body.style.overflow = next ? "hidden" : "";
      return next;
    });
  };

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;

    const handleOutside = (e: MouseEvent) => {
      const menu = document.getElementById("mobile-menu");
      const hamburger = document.getElementById("hamburger");
      if (
        menu &&
        !menu.contains(e.target as Node) &&
        hamburger &&
        !hamburger.contains(e.target as Node)
      ) {
        closeMenu();
      }
    };

    document.addEventListener("click", handleOutside);
    return () => document.removeEventListener("click", handleOutside);
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <a href="#top">
          <div className="logo">
            free4m<span className="logo-part"> academy</span>
          </div>
        </a>

        <nav className="desktop-nav">
          <a href="#top" className="nav-link">
            Home
          </a>
          <a href="#about" className="nav-link">
            About us
          </a>
          <a href="#howitworks" className="nav-link">
            How it works
          </a>
          <a href="#mission" className="nav-link">
            Mission
          </a>
          <a href="#joinus" className="nav-link join">
            Join
          </a>
        </nav>

        <button
          id="hamburger"
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
