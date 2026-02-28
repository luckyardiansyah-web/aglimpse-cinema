"use client";

import { useState } from "react";

export default function Footer() {
  const [language, setLanguage] = useState("English");
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const languages = [
    "English",
    "Bahasa Indonesia",
    "Bahasa Melayu",
    "Deutsch",
    "Espanol",
    "Francais",
    "Italiano",
    "Japanese",
    "Korean",
    "Portuguese",
    "Thai",
    "Chinese",
  ];

  return (
    <footer className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 pt-12 pb-8 mt-8">
      {/* Social Icons */}
      <div className="flex items-center gap-4 mb-8">
        <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="YouTube">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Threads">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017C1.5 8.415 2.35 5.56 3.996 3.51 5.845 1.205 8.6.024 12.181 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.187.408-2.228 1.33-2.929.812-.616 1.9-.942 3.233-1.018.96-.055 1.87-.009 2.723.128-.02-.985-.258-1.736-.713-2.236-.527-.578-1.348-.868-2.44-.868h-.036c-.862.008-1.574.253-2.118.73l-1.337-1.49C9.163 5.276 10.273 4.9 11.62 4.88h.06c1.634 0 2.893.535 3.742 1.588.752.936 1.138 2.226 1.148 3.834.573.254 1.09.574 1.537.965.838.731 1.413 1.696 1.71 2.872.396 1.57.256 3.414-1.076 4.715-1.736 1.695-3.874 2.434-6.924 2.455h-.007v-.311.31zM14.547 12.47c-.78-.108-1.616-.14-2.487-.094-.935.054-1.665.28-2.17.672-.478.372-.69.842-.661 1.394.039.735.413 1.265 1.11 1.575.498.222 1.098.333 1.716.296 1.093-.06 1.92-.45 2.457-1.12.395-.492.638-1.175.74-2.028a7.093 7.093 0 00-.705-.695z" />
          </svg>
        </a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="GitHub">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
        </a>
      </div>

      {/* Footer Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="flex flex-col gap-2">
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Audio Description
          </a>
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Investor Relations
          </a>
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Legal Notices
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Help Center
          </a>
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Jobs
          </a>
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Cookie Preferences
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Gift Cards
          </a>
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Terms of Use
          </a>
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Corporate Information
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Media Center
          </a>
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Privacy
          </a>
          <a href="#" className="text-gray-400 text-xs hover:text-gray-200 transition-colors">
            Contact Us
          </a>
        </div>
      </div>

      {/* Language Selector + Service Code */}
      <div className="flex items-center gap-4 mb-6">
        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            className="flex items-center gap-2 border border-gray-500 text-gray-400 text-xs px-3 py-1.5 rounded hover:text-white hover:border-white transition-colors"
            aria-label="Select language"
          >
            {/* Globe icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
              />
            </svg>
            {language}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className={`w-3 h-3 transition-transform ${showLangDropdown ? "rotate-180" : ""}`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m19.5 8.25-7.5 7.5-7.5-7.5"
              />
            </svg>
          </button>

          {/* Dropdown */}
          {showLangDropdown && (
            <div className="absolute bottom-full left-0 mb-1 w-48 bg-gray-900 border border-gray-700 rounded shadow-lg max-h-60 overflow-y-auto z-50">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    setShowLangDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs hover:bg-gray-800 transition-colors ${
                    language === lang
                      ? "text-white bg-gray-800"
                      : "text-gray-400"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Service Code Button */}
        <button className="border border-gray-500 text-gray-400 text-xs px-3 py-1.5 rounded hover:text-white hover:border-white transition-colors">
          Service Code
        </button>
      </div>

      {/* Copyright */}
      <p className="text-gray-500 text-xs">
        &copy; 1997 - 2024 aglimpse, Inc.
      </p>
    </footer>
  );
}
