import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  FaHome,
  FaThLarge,
  FaInfoCircle,
  FaImages,
  FaEnvelope,
  FaCog,
  FaSignInAlt,
} from 'react-icons/fa';

const Navbar = () => {
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'system';
    if (savedTheme === 'system') {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', systemPrefersDark);
    } else {
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  const navLinkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive
        ? 'text-stone-900 after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:bg-amber-800 after:rounded-full'
        : 'text-stone-600 hover:text-stone-900'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 text-xs font-medium transition-colors ${
      isActive ? 'text-amber-800' : 'text-stone-500 hover:text-stone-900'
    }`;

  return (
    <>
      {/* Top Nav - Desktop Only */}
      <nav className="sticky top-0 z-50 hidden md:block bg-[#faf8f5]/85 backdrop-blur-md border-b border-stone-200/80">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-18 items-center justify-between">
            <Link
              to="/"
              className="font-serif-display text-2xl font-bold tracking-tight text-stone-900 flex items-center gap-1.5"
            >
              <span>ArtHive</span>
              <span className="h-1.5 w-1.5 rounded-full bg-amber-700 inline-block mt-1" />
            </Link>

            <div className="flex items-center space-x-6">
              {(!currentUser?.isSeller || !currentUser) && (
                <NavLink to="/" className={navLinkClass}>
                  Home
                </NavLink>
              )}
              {currentUser?.isSeller && (
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
              )}
              <NavLink to="/collection" className={navLinkClass}>
                Collection
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About Us
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </div>

            <div className="flex items-center gap-3">
              {currentUser ? (
                <NavLink
                  to="/settings"
                  className="px-4 py-2 rounded-full text-sm font-medium bg-stone-900 text-stone-50 hover:bg-amber-900 transition-colors"
                >
                  Settings
                </NavLink>
              ) : (
                <>
                  <NavLink
                    to="/sign-in"
                    className="px-4 py-2 text-sm font-medium text-stone-700 hover:text-stone-900 transition-colors"
                  >
                    Sign In
                  </NavLink>
                  <NavLink
                    to="/choose-account"
                    className="px-5 py-2 rounded-full text-sm font-medium bg-stone-900 text-stone-50 hover:bg-amber-900 transition-colors shadow-sm"
                  >
                    Join ArtHive
                  </NavLink>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Bottom Nav - Mobile Only */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#faf8f5]/95 backdrop-blur-md border-t border-stone-200 flex justify-around py-2.5 md:hidden">
        {(!currentUser?.isSeller || !currentUser) && (
          <NavLink to="/" className={mobileLinkClass}>
            <FaHome className="text-lg" />
            <span>Home</span>
          </NavLink>
        )}
        {currentUser?.isSeller && (
          <NavLink to="/dashboard" className={mobileLinkClass}>
            <FaThLarge className="text-lg" />
            <span>Dashboard</span>
          </NavLink>
        )}
        <NavLink to="/collection" className={mobileLinkClass}>
          <FaImages className="text-lg" />
          <span>Collection</span>
        </NavLink>
        <NavLink to="/about" className={mobileLinkClass}>
          <FaInfoCircle className="text-lg" />
          <span>About</span>
        </NavLink>
        <NavLink to="/contact" className={mobileLinkClass}>
          <FaEnvelope className="text-lg" />
          <span>Contact</span>
        </NavLink>
        {currentUser ? (
          <NavLink to="/settings" className={mobileLinkClass}>
            <FaCog className="text-lg" />
            <span>Settings</span>
          </NavLink>
        ) : (
          <NavLink to="/choose-account" className={mobileLinkClass}>
            <FaSignInAlt className="text-lg" />
            <span>Join</span>
          </NavLink>
        )}
      </div>
    </>
  );
};

export default Navbar;
