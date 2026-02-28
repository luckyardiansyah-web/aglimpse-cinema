"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "TV Shows", href: "/tv" },
    { name: "Movies", href: "/movies" },
    { name: "New & Popular", href: "/new" },
    { name: "My List", href: "/my-list" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-4 bg-linear-to-b from-black/80 to-transparent">
      {/* Left: Logo + Nav Links */}
      <div className="flex items-center gap-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex gap-0.5 transform group-hover:scale-110 transition-transform duration-300">
            <div className="w-1.5 h-6 bg-red-600 rounded-sm" />
            <div className="w-1.5 h-6 bg-red-600 rounded-sm" />
            <div className="w-1.5 h-6 bg-red-600 rounded-sm" />
          </div>
          <span className="text-white text-2xl font-bold tracking-tight">
            aglimpse
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-2 bg-white/5 backdrop-blur-md px-2 py-1.5 rounded-full border border-white/10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 rounded-full text-base font-medium transition-all duration-300 hover:scale-105 ${isActive
                    ? "text-white bg-white/20 shadow-sm"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <button
          className="text-white hover:text-gray-300 transition-transform duration-300 hover:scale-110"
          aria-label="Search"
          title="Search"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </button>

        {/* Bell / Notifications */}
        <button
          className="text-white hover:text-gray-300 transition-transform duration-300 hover:scale-110"
          aria-label="Notifications"
          title="Notifications"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
            />
          </svg>
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-1.5 cursor-pointer group">
          <div className="w-10 h-10 rounded-full bg-linear-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-all duration-300 border border-white/20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6 text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-4 h-4 text-white transform group-hover:translate-y-0.5 transition-transform duration-300"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m19.5 8.25-7.5 7.5-7.5-7.5"
            />
          </svg>
        </div>
      </div>
    </nav>
  );
}
