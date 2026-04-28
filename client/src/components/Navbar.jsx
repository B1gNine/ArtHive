import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaLaptop, FaSun, FaMoon, FaHome, FaThLarge, FaInfoCircle, FaImages, FaEnvelope, FaCog, FaSignInAlt } from 'react-icons/fa';

const Navbar = () => {
  const { currentUser } = useSelector(state => state.user);
  const [darkMode, setDarkMode] = useState('system');
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      JSON.parse(storedUser);
    }
    const savedTheme = localStorage.getItem('theme') || 'system';
    setTheme(savedTheme);
  }, []);

  const toggleThemeMenu = () => {
    setThemeMenuOpen(prev => !prev);
  };

  const setTheme = (mode) => {
    setDarkMode(mode);
    document.documentElement.classList.toggle('dark', mode === 'dark');
    localStorage.setItem('theme', mode);

    if (mode === 'system') {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', systemPrefersDark);
    }

    setThemeMenuOpen(false);
  };

  return (
    <>
      {/* Top Nav - Desktop Only */}
      <nav className="bg-gray-800 sticky top-0 z-50 hidden md:block">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="text-white text-xl font-semibold">ArtHive</Link>
            <div className="ml-10 flex items-center space-x-4">
              {(!currentUser?.isSeller || !currentUser) && (
                <NavLink to="/" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>Home</NavLink>
              )}
              {currentUser?.isSeller && (
                <NavLink to="/dashboard" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>Dashboard</NavLink>
              )}
              <NavLink to="/about" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>About Us</NavLink>
              <NavLink to="/collection" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>Collection</NavLink>
              <NavLink to="/contact" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>Contact</NavLink>
              {currentUser ? (
                <NavLink to="/settings" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>Settings</NavLink>
              ) : (
                <NavLink to="/choose-account" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>Sign Up</NavLink>
              )}

              <div className="relative">
                {/* <button onClick={toggleThemeMenu} className="text-gray-200 text-xl">
                  {darkMode === 'light' ? <FaSun /> : darkMode === 'dark' ? <FaMoon /> : <FaLaptop />}
                </button> */}
                {themeMenuOpen && (
                  <div className="absolute mt-2 w-36 bg-gray-800 dark:bg-gray-900 rounded shadow-lg">
                    <button onClick={() => setTheme('light')} className="flex items-center w-full p-2 text-gray-200 hover:bg-gray-700"><FaSun className="mr-2" /> Light</button>
                    <button onClick={() => setTheme('dark')} className="flex items-center w-full p-2 text-gray-200 hover:bg-gray-700"><FaMoon className="mr-2" /> Dark</button>
                    <button onClick={() => setTheme('system')} className="flex items-center w-full p-2 text-gray-200 hover:bg-gray-700"><FaLaptop className="mr-2" /> System</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Bottom Nav - Mobile Only */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-300 dark:border-gray-700 flex justify-around py-2 md:hidden">
      {(!currentUser?.isSeller || !currentUser) && (
        <NavLink to="/" className="flex flex-col items-center text-sm text-gray-800">
          <FaHome className="text-xl" />
          <span>Home</span>
        </NavLink>
        )}
        {currentUser?.isSeller && (
          <NavLink to="/dashboard" className="flex flex-col font-medium items-center text-sm text-gray-800">
            <FaThLarge className="text-xl" />
            <span>Dashboard</span>
          </NavLink>
        )}
        <NavLink to="/about" className="flex flex-col font-medium items-center text-sm text-gray-800">
          <FaInfoCircle className="text-xl" />
          <span>About</span>
        </NavLink>
        <NavLink to="/collection" className="flex flex-col font-medium items-center text-sm text-gray-800">
          <FaImages className="text-xl" />
          <span>Collection</span>
        </NavLink>
        <NavLink to="/contact" className="flex flex-col font-medium items-center text-sm text-gray-800">
          <FaEnvelope className="text-xl" />
          <span>Contact</span>
        </NavLink>
        {currentUser ? (
        <NavLink to="/settings" className="flex flex-col font-medium items-center text-sm text-gray-800">
          <FaCog className="text-xl" />
          <span>Settings</span>
        </NavLink>
        ) : (
        <NavLink to="/choose-account" className="flex flex-col font-medium items-center text-sm text-gray-800">
          <FaSignInAlt className="text-xl" />
          <span>Sign Up</span>
        </NavLink>
        )}
      </div>
    </>
  );
};

export default Navbar;
