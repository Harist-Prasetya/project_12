import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>COSMOS</h3>
          <p>
            Where stone meets starlight. An immersive journey through
            classical sculpture and celestial portals — exploring the divine
            intersection of art, light, and the infinite.
          </p>
        </div>
        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li>
              <Link href="/collection">Collection</Link>
            </li>
            <li>
              <Link href="/about">The Gallery</Link>
            </li>
            <li>
              <Link href="/about">Artists</Link>
            </li>
            <li>
              <Link href="/about">Exhibitions</Link>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Studio</h4>
          <ul>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/about">Process</Link>
            </li>
            <li>
              <Link href="/about">Press</Link>
            </li>
            <li>
              <Link href="/contact">Careers</Link>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Connect</h4>
          <ul>
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter / X
              </a>
            </li>
            <li>
              <a
                href="https://behance.net"
                target="_blank"
                rel="noopener noreferrer"
              >
                Behance
              </a>
            </li>
            <li>
              <a href="mailto:hello@cosmos.studio">Email</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 COSMOS STUDIO. All rights reserved.</p>
        <p>Crafted with precision.</p>
      </div>
    </footer>
  );
}
