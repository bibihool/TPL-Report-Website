"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/background", label: "1. Background" },
  { href: "/language-elements", label: "2. Basic Elements" },
  { href: "/sample-application", label: "3. Sample App (MCP)" },
  { href: "/short-training", label: "4. Short Training" },
  { href: "/integrity-references", label: "5. Integrity & APA" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="brand" style={{ textDecoration: "none" }}>
          <span className="brand-badge">TPL 6213</span>
          <span>TypeScript + Next.js (MCP)</span>
        </Link>

        <nav className="nav-links" aria-label="Report sections">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? "active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/print" className="nav-link print-btn">
            Compile PDF View
          </Link>
        </nav>
      </div>
    </header>
  );
}
