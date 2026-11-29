"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SteamLogo, CartIcon, SearchIcon } from "./Icons";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Katalog Game", href: "/games" },
    { name: "Tentang", href: "/about" },
    { name: "Bantuan & Refund", href: "/support" },
    { name: "Berita", href: "/news" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#171d25]/95 backdrop-blur-md border-b border-[#26364a] shadow-lg">
      {/* Top micro bar for Steam feel */}
      <div className="bg-[#0b0f15] text-[#8f98a0] text-xs py-1 px-4 border-b border-[#1b2838]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="text-[#66c0f4] font-medium tracking-wide">STEAM STORE</span>
            <span className="hidden sm:inline text-gray-500">|</span>
            <span className="hidden sm:inline text-[#8f98a0]">Praktikum Pemrograman Web 2026</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-400">
              Saldo Wallet: <strong className="text-[#a4d007]">Rp 1.250.000</strong>
            </span>
            <span className="text-gray-500">|</span>
            <span className="text-[#c7d5e0]">Raflitya (243040095)</span>
          </div>
        </div>
      </div>

      {/* Main Steam Navbar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Main Nav */}
          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className="flex items-center space-x-3 text-white font-bold tracking-wider hover:text-[#66c0f4] transition-colors"
            >
              <div
                className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1b2838] to-[#2a475e] p-2 flex items-center justify-center text-[#66c0f4] shadow-md border border-[#3b536b] flex-shrink-0"
                style={{ width: "40px", height: "40px", minWidth: "40px", minHeight: "40px", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <SteamLogo className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl tracking-widest font-black uppercase text-white leading-none">
                  STEAM<span className="text-[#66c0f4]">PLAY</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#8f98a0] mt-0.5 font-semibold leading-none">
                  Store Platform
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-semibold transition-all duration-200 rounded-md ${
                      active
                        ? "text-[#66c0f4] bg-[#212c3d] shadow-sm font-bold border-b-2 border-[#66c0f4]"
                        : "text-[#c7d5e0] hover:text-white hover:bg-[#1f2937]/50"
                    }`}
                  >
                    {link.name}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#66c0f4] rounded-full shadow-[0_0_8px_#66c0f4]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center space-x-4">
            <Link
              href="/games"
              className="flex items-center space-x-2 text-xs bg-[#121c27] hover:bg-[#1a2838] text-[#8f98a0] hover:text-white px-3 py-1.5 rounded-md border border-[#2a3f5a] transition-all"
            >
              <SearchIcon className="w-3.5 h-3.5 text-[#66c0f4]" />
              <span>Cari Game...</span>
            </Link>

            <Link
              href="/games"
              className="flex items-center space-x-2 bg-gradient-to-r from-[#2a475e] to-[#1b2838] hover:from-[#355977] hover:to-[#223347] text-white text-xs font-semibold px-3 py-2 rounded border border-[#446582] shadow-sm transition-all"
            >
              <CartIcon className="w-4 h-4 text-[#a4d007]" />
              <span>Keranjang</span>
              <span className="bg-[#a4d007] text-[#0b0f15] text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                0
              </span>
            </Link>

            <Link
              href="https://github.com/raflitya/PrakWeb2026_C_243040095"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs bg-[#223042] hover:bg-[#2b3c53] text-[#c7d5e0] hover:text-white px-3 py-2 rounded font-medium border border-[#3b506b] transition-all"
            >
              GitHub Repo
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#c7d5e0] hover:text-white p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#66c0f4]"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-3 border-t border-[#26364a] space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    active
                      ? "text-[#66c0f4] bg-[#212c3d] font-bold border-l-4 border-[#66c0f4]"
                      : "text-[#c7d5e0] hover:text-white hover:bg-[#1b2838]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-[#26364a] flex flex-col space-y-2">
              <Link
                href="/games"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-2 text-sm text-[#8f98a0] px-3 py-2 rounded hover:bg-[#1b2838]"
              >
                <SearchIcon className="w-4 h-4 text-[#66c0f4]" />
                <span>Eksplorasi Katalog Game</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
