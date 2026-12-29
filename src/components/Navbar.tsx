"use client";

import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <nav id="navbar" className={scrolled ? "scrolled" : ""}>
        <a href="#" className="logo">Series<span>X</span>Event</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#team">Our Team</a></li>
          <li><a href="#events">Events</a></li>
          <li><a href="#contact" className="nav-cta">Let&apos;s Talk</a></li>
        </ul>
        <button className="hamburger" onClick={() => setOpen(true)} aria-label="Menu" aria-expanded={open}>
          <span></span><span></span><span></span>
        </button>
      </nav>

      <div className={`mobile-menu${open ? " open" : ""}`}>
        <button className="mobile-close" onClick={close} aria-label="Close menu">✕</button>
        <a href="#about" onClick={close}>About</a>
        <a href="#services" onClick={close}>Services</a>
        <a href="#events" onClick={close}>Events</a>
        <a href="#team" onClick={close}>Our Team</a>
        <a href="#contact" onClick={close}>Contact</a>
      </div>
    </>
  );
}
