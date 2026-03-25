import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Filter, Search, X } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/ProductCardSkeleton';
import { useSearchParams } from 'react-router-dom';

export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState<'all' | 'album' | 'sticker' | 'bundle' | 'sale'>('all');
  const [priceRange, setPriceRange] = useState<'all' | '0-50' | '50-100' | '100+'>('all');
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [loading, setLoading] = useState(true);
  const searchRef = useRef<HTMLInputElement>(null);

  // Sync URL param ?q= into search field
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setSearch(q);
      searchRef.current?.focus();
    }
  }, [searchParams]);

  // Simulate loading state (skeleton)
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [filter, priceRange]);

  const filteredProducts = products.filter(product => {
    const matchesCategory = filter === 'sale'
      ? !!product.isOnSale
      : filter === 'all' || product.category === filter;

    const matchesSearch = !search.trim() ||
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase());

    let matchesPrice = true;
    if (priceRange === '0-50') matchesPrice = product.price <= 50;
    else if (priceRange === '50-100') matchesPrice = product.price > 50 && product.price <= 100;
    else if (priceRange === '100+') matchesPrice = product.price > 100;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  const handleSearch = (value: string) => {
    setSearch(value);
    // Keep ?q param in sync
    if (value) setSearchParams({ q: value }, { replace: true });
    else setSearchParams({}, { replace: true });
  };

  const clearSearch = () => {
    setSearch('');
    setSearchParams({}, { replace: true });
    searchRef.current?.focus();
  };

  const activeFilterCount = (filter !== 'all' ? 1 : 0) + (priceRange !== 'all' ? 1 : 0) + (search ? 1 : 0);

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen py-8 md:py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-10 gap-6 border-b-2 border-gray-900 dark:border-gray-700 pb-6 md:pb-8">
          <div>
            <h1 className="font-display font-black text-5xl md:text-7xl text-gray-900 dark:text-white tracking-tighter uppercase leading-none">
              LOJA
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1 font-mono uppercase tracking-widest text-xs md:text-sm">
              Coleção Oficial 2026
              {activeFilterCount > 0 && (
                <span className="ml-2 bg-yellow-500 text-gray-900 text-xs font-black px-1.5 py-0.5 border border-gray-900">
                  {filteredProducts.length} resultado{filteredProducts.length !== 1 ? 's' : ''}
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full md:w-auto">
            {/* Search + Price */}
            <div className="flex gap-2">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="BUSCAR PRODUTO..."
                  value={search}
                  onChange={e => handleSearch(e.target.value)}
                  className="w-full pl-9 pr-8 py-2.5 text-sm border-2 border-gray-900 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 font-mono uppercase"
                />
                {search && (
                  <button onClick={clearSearch} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="relative flex-shrink-0">
                <select
                  value={priceRange}
                  onChange={e => setPriceRange(e.target.value as any)}
                  className="pl-3 pr-8 py-2.5 text-sm border-2 border-gray-900 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-yellow-500 font-mono uppercase appearance-none cursor-pointer"
                >
                  <option value="all">Preço</option>
                  <option value="0-50">Até R$50</option>
                  <option value="50-100">R$50–R$100</option>
                  <option value="100+">R$100+</option>
                </select>
                <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
              </div>
            </div>

            {/* Category filters */}
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
              {(['all', 'album', 'sticker', 'bundle', 'sale'] as const).map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs font-black uppercase tracking-wider border-2 border-gray-900 dark:border-gray-700 transition-all whitespace-nowrap flex-shrink-0 ${
                    filter === cat
                      ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 translate-x-[-2px] translate-y-[-2px] shadow-[4px_4px_0px_0px_#EAB308]'
                      : 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white hover:bg-yellow-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {cat === 'all' ? 'Todos' : cat === 'album' ? 'Álbuns' : cat === 'sticker' ? 'Figurinhas' : cat === 'bundle' ? 'Kits' : '🔥 Promoções'}
                </button>
              ))}

              {/* Clear filters */}
              {activeFilterCount > 0 && (
                <button
                  onClick={() => { setFilter('all'); setPriceRange('all'); clearSearch(); }}
                  className="px-3 py-2 text-xs font-bold text-red-600 border-2 border-red-300 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-900/20 whitespace-nowrap flex-shrink-0 flex items-center gap-1 transition-colors"
                >
                  <X className="w-3 h-3" />
                  Limpar
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : filteredProducts.length > 0 ? (
          <motion.div
            key={`${filter}-${priceRange}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 border-2 border-dashed border-gray-300 dark:border-gray-700"
          >
            <Search className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <h3 className="font-display font-black text-2xl text-gray-900 dark:text-white uppercase mb-2">
              Nenhum resultado
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Nenhum produto encontrado para "{search || filter}".
            </p>
            <button
              onClick={() => { setFilter('all'); setPriceRange('all'); clearSearch(); }}
              className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold uppercase border-2 border-gray-900 hover:bg-yellow-500 hover:text-gray-900 transition-all"
            >
              Ver todos os produtos
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
