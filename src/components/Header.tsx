import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Menu, X, User as UserIcon, LogOut, Sun, Moon, ChevronDown } from 'lucide-react';
import { useCartStore } from '../store/cart';
import { useAuthStore } from '../store/auth';
import { useThemeStore } from '../store/theme';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';
import { GlobalSearch } from './GlobalSearch';

export const Header = () => {
  const { items, toggleCart } = useCartStore();
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Início' },
    { to: '/products', label: 'Produtos' },
    { to: '/build-kit', label: 'Monte seu Kit' },
    { to: '/about', label: 'Sobre' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-gray-950/95 backdrop-blur-md border-b-2 border-gray-900 dark:border-gray-800 transition-colors duration-300">
      <div className="w-full px-6 md:px-10">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <Logo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-4 py-2 font-bold text-sm uppercase tracking-wider transition-colors relative group ${
                  isActive(to)
                    ? 'text-gray-900 dark:text-white'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {label}
                {isActive(to) && (
                  <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-4 right-4 h-0.5 bg-yellow-500" />
                )}
              </Link>
            ))}
          </nav>

          {/* Global Search */}
          <GlobalSearch />

          {/* Actions */}
          <div className="flex items-center gap-1">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* User */}
            {user ? (
              <div className="hidden md:block relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-bold text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  <div className="w-7 h-7 bg-yellow-500 border-2 border-gray-900 flex items-center justify-center text-gray-900 font-black text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden lg:block">{user.name.split(' ')[0]}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] overflow-hidden"
                    >
                      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-b-2 border-gray-100 dark:border-gray-700">
                        <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate font-mono">{user.email}</p>
                      </div>
                      
                      <div className="py-1">
                        <Link to="/profile" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-yellow-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors gap-2.5">
                          <UserIcon className="w-4 h-4" /> Meu Perfil
                        </Link>
                        <Link to="/profile" onClick={() => setIsUserMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-yellow-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors gap-2.5">
                          <ShoppingBag className="w-4 h-4" /> Minhas Compras
                        </Link>
                      </div>

                      <div className="border-t-2 border-gray-100 dark:border-gray-700 py-1">
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors gap-2.5"
                        >
                          <LogOut className="w-4 h-4" /> Sair
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white border-2 border-gray-200 dark:border-gray-700 hover:border-gray-900 dark:hover:border-white transition-all"
              >
                <UserIcon className="w-4 h-4" />
                Entrar
              </Link>
            )}

            {/* Cart */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              aria-label="Carrinho"
            >
              <ShoppingBag className="w-6 h-6" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-black leading-none text-gray-900 bg-yellow-500 border border-gray-900"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-950 border-t-2 border-gray-900 dark:border-gray-800 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`block px-3 py-3 font-bold uppercase tracking-wider text-sm border-b border-gray-100 dark:border-gray-800 last:border-0 transition-colors ${
                    isActive(to)
                      ? 'text-yellow-600 dark:text-yellow-500'
                      : 'text-gray-700 dark:text-gray-200 hover:text-yellow-600 dark:hover:text-yellow-500'
                  }`}
                >
                  {label}
                </Link>
              ))}
              
              <div className="pt-3">
                {user ? (
                  <>
                    <div className="px-3 py-2 text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                      {user.name}
                    </div>
                    <Link to="/profile" className="block px-3 py-2.5 font-bold text-sm text-gray-700 dark:text-gray-200 hover:text-yellow-600 dark:hover:text-yellow-500">
                      Minha Conta
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-3 py-2.5 font-bold text-sm text-red-600"
                    >
                      Sair
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="block px-3 py-2.5 font-bold text-sm text-yellow-600 dark:text-yellow-500"
                  >
                    Entrar / Cadastrar
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
