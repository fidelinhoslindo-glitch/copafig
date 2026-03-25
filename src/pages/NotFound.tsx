import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, ShoppingBag } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-[80vh] flex items-center justify-center px-4 overflow-hidden relative">

      {/* Background big 404 */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden
      >
        <span
          className="font-display font-black text-gray-100 dark:text-gray-900 leading-none"
          style={{ fontSize: 'clamp(12rem, 40vw, 30rem)' }}
        >
          404
        </span>
      </div>

      <div className="relative z-10 text-center max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-yellow-500 border-2 border-gray-900 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-gray-900 mb-8">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full animate-pulse" />
            Página não encontrada
          </div>

          <h1 className="font-display font-black text-gray-900 dark:text-white uppercase leading-none mb-4"
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
            OOPS!<br />
            <span className="text-yellow-500 italic">Fora de Jogo.</span>
          </h1>

          <p className="text-gray-500 dark:text-gray-400 text-lg mb-10 max-w-md mx-auto">
            Parece que essa página tomou um cartão vermelho e saiu de campo.
            Não se preocupe — sua coleção está esperando por você.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold uppercase border-2 border-gray-900 dark:border-white shadow-[4px_4px_0px_0px_#EAB308] hover:shadow-[2px_2px_0px_0px_#EAB308] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              <Home className="w-4 h-4" />
              Ir para Início
            </Link>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-yellow-500 text-gray-900 font-bold uppercase border-2 border-gray-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              Ver Produtos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
