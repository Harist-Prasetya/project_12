"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const scrollingDown = currentY > lastScrollY.current;
        const pastThreshold = currentY > 80;

        setIsScrolled(currentY > 60);

        if (pastThreshold && scrollingDown) {
          setIsHidden(true);
        } else {
          setIsHidden(false);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`navbar ${isScrolled ? "navbar-scrolled" : ""} ${isHidden ? "navbar-hidden" : ""}`}
      id="main-nav"
    >
      <div className="navbar-brand">
        <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>COSMOS</Link>
      </div>
      <ul className="navbar-links">
        <li>
          <Link href="/collection" id="nav-collection">
            Collection
          </Link>
        </li>
        <li>
          <Link href="/about" id="nav-about">
            About
          </Link>
        </li>
        <li>
          <Link href="/contact" id="nav-contact">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
