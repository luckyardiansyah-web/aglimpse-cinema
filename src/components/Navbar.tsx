import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-3 bg-linear-to-b from-black/80 to-transparent">
      {/* Left: Logo + Nav Links */}
      <div className="flex items-center gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex gap-0.5">
            <div className="w-1.5 h-5 bg-red-600 rounded-sm" />
            <div className="w-1.5 h-5 bg-red-600 rounded-sm" />
            <div className="w-1.5 h-5 bg-red-600 rounded-sm" />
          </div>
          <span className="text-white text-xl font-bold tracking-tight">
            aglimpse
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className="text-white text-sm font-medium hover:text-gray-300 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/tv"
            className="text-gray-300 text-sm hover:text-white transition-colors"
          >
            TV Shows
          </Link>
          <Link
            href="#"
            className="text-gray-300 text-sm hover:text-white transition-colors"
          >
            Movies
          </Link>
          <Link
            href="#"
            className="text-gray-300 text-sm hover:text-white transition-colors"
          >
            New & Popular
          </Link>
          <Link
            href="#"
            className="text-gray-300 text-sm hover:text-white transition-colors"
          >
            My List
          </Link>
        </div>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <button className="text-white hover:text-gray-300 transition-colors" aria-label="Search" title="Search">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </button>

        {/* Bell / Notifications */}
        <button className="text-white hover:text-gray-300 transition-colors" aria-label="Notifications" title="Notifications">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
            />
          </svg>
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-1 cursor-pointer">
          <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 text-white"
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
            strokeWidth={2}
            stroke="currentColor"
            className="w-4 h-4 text-white"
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
