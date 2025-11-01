"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">FF</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:block">
              FF Tournament
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-300 hover:text-white transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/tournaments"
              className="text-gray-300 hover:text-white transition-colors font-medium"
            >
              Tournaments
            </Link>
            <Link
              href="/tournaments/register"
              className="text-gray-300 hover:text-white transition-colors font-medium"
            >
              Register
            </Link>
            <Link
              href="/rules"
              className="text-gray-300 hover:text-white transition-colors font-medium"
            >
              Rules
            </Link>
            <Link
              href="/tournaments/register"
              className="px-6 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all"
            >
              Join Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              href="/"
              className="block text-gray-300 hover:text-white transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/tournaments"
              className="block text-gray-300 hover:text-white transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Tournaments
            </Link>
            <Link
              href="/tournaments/register"
              className="block text-gray-300 hover:text-white transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Register
            </Link>
            <Link
              href="/rules"
              className="block text-gray-300 hover:text-white transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Rules
            </Link>
            <Link
              href="/tournaments/register"
              className="block px-6 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Join Now
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
