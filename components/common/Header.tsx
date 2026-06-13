"use client";

import Link from "next/link";
import "@/styles/header.css";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bb_header">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-center justify-between h-[72px]">

          {/* Logo */}
          <Link href="/">
            <img
              src="/images/eb.png"
              alt="BridgeBeyond"
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-12">
            <Link href="/about-us" className="bb_nav_link">About Us</Link>
            <Link href="/life-in-germany" className="bb_nav_link">Life in Germany</Link>
            <Link href="/programme" className="bb_nav_link">The Programme</Link>
            <Link href="/hire-from-us" className="bb_nav_link">Hire from Us</Link>
            <Link href="/faqs" className="bb_nav_link">FAQs</Link>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="bb_login_btn">Log In</button>
            <button className="bb_apply_btn">Apply Now →</button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-[#033887]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col p-5 gap-5">

            <Link href="/about-us" onClick={() => setMenuOpen(false)}>
              About Us
            </Link>

            <Link href="/life-in-germany" onClick={() => setMenuOpen(false)}>
              Life in Germany
            </Link>

            <Link href="/programme" onClick={() => setMenuOpen(false)}>
              The Programme
            </Link>

            <Link href="/hire-from-us" onClick={() => setMenuOpen(false)}>
              Hire from Us
            </Link>

            <Link href="/faqs" onClick={() => setMenuOpen(false)}>
              FAQs
            </Link>

            <div className="flex flex-col gap-3 pt-4 border-t">
              <button className="bb_login_btn w-full">
                Log In
              </button>

              <button className="bb_apply_btn w-full">
                Apply Now →
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}