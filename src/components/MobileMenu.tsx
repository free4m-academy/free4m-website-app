import React from "react";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <nav id="mobile-menu" className={`mobile-menu${open ? "" : " hidden"}`}>
      <a href="#top" onClick={onClose}>
        Home
      </a>
      <a href="#about" onClick={onClose}>
        About Us
      </a>
      <a href="#howitworks" onClick={onClose}>
        How It Works
      </a>
      <a href="#mission" onClick={onClose}>
        Mission
      </a>
      <a href="#joinus" onClick={onClose}>
        Join Us
      </a>
    </nav>
  );
}
