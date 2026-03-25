import React, { useState, useRef, useEffect } from 'react';
import { Search, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { products } from '../data/products';

const CATEGORY_LABEL: Record<string, string> = {
  album: 'Álbum',
  sticker: 'Figurinha',
  bundle: 'Kit',
};

export const GlobalSearch = () => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results = query.trim().length >= 2
    ? products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        CATEGORY_LABEL[p.category]?.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  const hasResults = results.length > 0;

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Keyboard shortcut: / or Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.key === '/' || (e.ctrlKey && e.key === 'k')) && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === 'Escape') {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const handleSelect = (id: string) => {
    navigate(`/product/${id}`);
    setQuery('');
    setOpen(false);
  };

  const handleSearchAll = () => {
    navigate(`/products?q=${encodeURIComponent(query)}`);
    setQuery('');
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative hidden md:block">
      {/* Input */}
      <div className={`flex items-center gap-2 px-3 py-2 border-2 transition-all w-48 lg:w-64 ${open ? 'border-yellow-500 bg-white dark:bg-gray-900' : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900'}`}>
        <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Buscar..."
          className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 outline-none font-mono"
        />
        {query ? (
          <button onClick={() => { setQuery(''); inputRef.current?.focus(); }}>
            <X className="w-3.5 h-3.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200" />
          </button>
        ) : (
          <span className="text-[10px] font-mono text-gray-300 dark:text-gray-600 border border-gray-200 dark:border-gray-700 px-1 py-0.5 flex-shrink-0">/</span>
        )}
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {open && query.trim().length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.12 }}
            className="absolute top-full right-0 mt-1.5 w-80 bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.05)] z-50 overflow-hidden"
          >
            {hasResults ? (
              <>
                <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-800">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    {results.length} resultado{results.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div>
                  {results.map(product => (
                    <button
                      key={product.id}
                      onClick={() => handleSelect(product.id)}
                      className="w-full flex items-center gap-3 px-3 py-3 hover:bg-yellow-50 dark:hover:bg-gray-800 transition-colors border-b border-gray-50 dark:border-gray-800 last:border-0 text-left group"
                    >
                      <div className="w-10 h-10 flex-shrink-0 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-gray-900 dark:text-white uppercase line-clamp-1">{product.name}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400 font-mono">{CATEGORY_LABEL[product.category]}</span>
                          <span className="text-xs font-mono font-bold text-gray-900 dark:text-white">
                            R$ {product.price.toFixed(2).replace('.', ',')}
                          </span>
                          {product.isOnSale && (
                            <span className="text-[10px] font-black text-white bg-green-500 px-1">PROMO</span>
                          )}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-yellow-500 flex-shrink-0 transition-colors" />
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleSearchAll}
                  className="w-full flex items-center justify-center gap-2 px-3 py-3 bg-gray-50 dark:bg-gray-800 hover:bg-yellow-50 dark:hover:bg-gray-700 text-sm font-bold text-gray-700 dark:text-gray-300 border-t-2 border-gray-100 dark:border-gray-800 transition-colors"
                >
                  <Search className="w-4 h-4" />
                  Ver todos os resultados para "{query}"
                </button>
              </>
            ) : (
              <div className="px-4 py-8 text-center">
                <ShoppingBag className="w-8 h-8 text-gray-200 dark:text-gray-700 mx-auto mb-2" />
                <p className="text-sm font-bold text-gray-500 dark:text-gray-400">Nenhum produto encontrado</p>
                <p className="text-xs text-gray-400 mt-1">Tente outro termo</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
