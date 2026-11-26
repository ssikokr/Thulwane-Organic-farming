import React, { useState } from 'react';
import {
  Sprout,
  User,
  LogOut,
  HelpCircle,
  Menu,
  X,
  Bell,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AppView } from '../../types';

export const Navbar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    currentUser,
    logoutUser,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: AppView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  // Check if we are currently on the Login/Register page
  const isAuthPage = !currentUser && activeView === 'dashboard';

  return (
    <header className="sticky top-0 z-50 bg-green-800 text-white shadow-lg border-b border-green-700">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & App Title */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => handleNavClick('dashboard')}
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white text-green-800 font-bold shadow">
              <Sprout className="w-6 h-6 text-green-700" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base sm:text-lg tracking-tight leading-none">
                  Thulwane Organic Farming
                </span>
              </div>
              <p className="text-xs text-green-200 hidden sm:block">
                Farmer Registration & Hub
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links - HIDDEN ON LOGIN PAGE */}
          <nav className="hidden lg:flex items-center gap-1">
            {!isAuthPage ? (
              // Regular Navigation for logged-in users and public pages
              <>
                <button
                  onClick={() => handleNavClick('dashboard')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    activeView === 'dashboard'
                      ? 'bg-green-700 text-white shadow-sm'
                      : 'text-green-100 hover:bg-green-700/60'
                  }`}
                >
                  <Sprout className="w-4 h-4" />
                  Dashboard
                </button>

                {!currentUser && (
                  <button
                    onClick={() => handleNavClick('register')}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                      activeView === 'register'
                        ? 'bg-green-700 text-white shadow-sm'
                        : 'text-green-100 hover:bg-green-700/60'
                    }`}
                  >
                    <User className="w-4 h-4" />
                    Register / My Farm
                  </button>
                )}

                <button
                  onClick={() => handleNavClick('announcements')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    activeView === 'announcements'
                      ? 'bg-green-700 text-white shadow-sm'
                      : 'text-green-100 hover:bg-green-700/60'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  Notices
                </button>
              </>
            ) : null}

            {/* FAQ & Help - ALWAYS VISIBLE, even on login page */}
            <button
              onClick={() => handleNavClick('faq')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                activeView === 'faq'
                  ? 'bg-green-700 text-white shadow-sm'
                  : 'text-green-100 hover:bg-green-700/60'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              FAQ & Help
            </button>
          </nav>

          {/* Right Action Icons - HIDDEN ON LOGIN PAGE */}
          <div className="flex items-center gap-2">
            {!isAuthPage && (
              <>
                {currentUser ? (
                  // THEME-MATCHING LOGOUT BUTTON (Deep green background, white text, subtle border)
                  <button
                    onClick={logoutUser}
                    className="flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors shadow-sm border border-green-500/20"
                    title="Log out of your account"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleNavClick('dashboard')}
                    className="bg-emerald-500 hover:bg-emerald-400 text-green-950 font-bold px-3 py-1.5 rounded-lg text-xs transition-colors"
                  >
                    Sign in
                  </button>
                )}
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-green-100 hover:bg-green-700"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu - HIDDEN MENU ITEMS ON LOGIN PAGE */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-green-900 border-t border-green-700 px-4 pt-2 pb-4 space-y-2">
          {!isAuthPage ? (
            <>
              <button
                onClick={() => handleNavClick('dashboard')}
                className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium flex items-center gap-3 ${
                  activeView === 'dashboard'
                    ? 'bg-green-700 text-white font-bold'
                    : 'text-green-100 hover:bg-green-800'
                }`}
              >
                <Sprout className="w-5 h-5 text-green-300" />
                Dashboard
              </button>

              {!currentUser && (
                <button
                  onClick={() => handleNavClick('register')}
                  className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium flex items-center gap-3 ${
                    activeView === 'register'
                      ? 'bg-green-700 text-white font-bold'
                      : 'text-green-100 hover:bg-green-800'
                  }`}
                >
                  <User className="w-5 h-5 text-green-300" />
                  Register / My Farm Profile
                </button>
              )}

              <button
                onClick={() => handleNavClick('announcements')}
                className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium flex items-center gap-3 ${
                  activeView === 'announcements'
                    ? 'bg-green-700 text-white font-bold'
                    : 'text-green-100 hover:bg-green-800'
                }`}
              >
                <Bell className="w-5 h-5 text-green-300" />
                Programme Announcements
              </button>
            </>
          ) : null}

          {/* FAQ & Help - ALWAYS VISIBLE IN MOBILE MENU TOO */}
          <button
            onClick={() => handleNavClick('faq')}
            className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium flex items-center gap-3 ${
              activeView === 'faq'
                ? 'bg-green-700 text-white font-bold'
                : 'text-green-100 hover:bg-green-800'
            }`}
          >
            <HelpCircle className="w-5 h-5 text-green-300" />
            Frequently Asked Questions & Support
          </button>
        </div>
      )}
    </header>
  );
};