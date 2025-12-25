import React, { useState } from 'react';
import { appContent } from '../data/content';
import { AppConstants } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = () => {
    if (isOpen) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Navbar Toggle Button */}
      <button
        onClick={toggleNavbar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-neutral-800 text-amber-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
        aria-controls="mobile-menu"
        aria-expanded={isOpen}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            />
          )}
        </svg>
      </button>

      {/* Sidebar / Mobile Menu */}
      <nav
        className={`fixed inset-y-0 left-0 w-64 bg-neutral-900 text-stone-200 p-6 shadow-lg z-40 transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:block`}
        aria-label="Main Navigation"
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-extrabold text-amber-600">
            {AppConstants.APP_TITLE.split(' ')[0]}
          </h2>
          <button
            onClick={toggleNavbar}
            className="lg:hidden text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <ul className="space-y-4">
          {appContent.map((moduleItem) => (
            <li key={moduleItem.id}>
              <a
                href={`#${moduleItem.id}`}
                onClick={handleLinkClick}
                className="block text-lg font-semibold text-stone-200 hover:text-amber-500 transition-colors py-1"
              >
                {moduleItem.title}
              </a>
              <ul className="ml-4 mt-2 space-y-2">
                {moduleItem.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={handleLinkClick}
                      className="block text-sm text-stone-300 hover:text-amber-400 transition-colors"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li>
            <a
              href="#works-cited"
              onClick={handleLinkClick}
              className="block text-lg font-semibold text-stone-200 hover:text-amber-500 transition-colors py-1"
            >
              Works Cited
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;