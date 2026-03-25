import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCartStore } from '../store/cart';
import { useAuthStore } from '../store/auth';
import { useNavigate } from 'react-router-dom';

export const CartDrawer = () => {
  const { isOpen, toggleCart, items, updateQuantity, removeItem, total } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    toggleCart();
    navigate(user ? '/checkout' : '/login');
  };

  const currentTotal = total();
  const freeShippingThreshold = 150;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - currentTotal);
  const progressPercentage = Math.min(100, (currentTotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black z-50"
          />

          {/* Drawer — full width on mobile, max-md on desktop */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-white dark:bg-gray-950 shadow-2xl z-50 flex flex-col border-l-2 border-gray-900 dark:border-gray-800"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b-2 border-gray-100 dark:border-gray-800 flex-shrink-0">
              <h2 className="font-display font-black text-xl text-gray-900 dark:text-white flex items-center gap-3 uppercase tracking-wide">
                <ShoppingBag className="w-5 h-5" />
                Carrinho
                {items.length > 0 && (
                  <span className="text-xs font-black text-gray-900 bg-yellow-500 w-6 h-6 flex items-center justify-center border border-gray-900">
                    {items.reduce((a, i) => a + i.quantity, 0)}
                  </span>
                )}
              </h2>
              <button
                onClick={toggleCart}
                className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                aria-label="Fechar carrinho"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {items.length > 0 && (
              <div className="px-5 py-3 bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
                <div className="flex items-center justify-between mb-1.5 text-xs font-medium">
                  <span className="text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5" />
                    {remainingForFreeShipping > 0
                      ? `Faltam R$ ${remainingForFreeShipping.toFixed(2).replace('.', ',')} para frete grátis`
                      : <span className="text-green-600 dark:text-green-400 font-bold">🎉 Frete Grátis!</span>
                    }
                  </span>
                  <span className="font-bold text-gray-900 dark:text-white">{Math.round(progressPercentage)}%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={`h-full rounded-full ${remainingForFreeShipping > 0 ? 'bg-yellow-500' : 'bg-green-500'}`}
                  />
                </div>
              </div>
            )}

            {/* Items List */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center px-6 gap-4">
                  <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-300 dark:text-gray-600 border-2 border-gray-200 dark:border-gray-700">
                    <ShoppingBag className="w-9 h-9" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-2xl text-gray-900 dark:text-white uppercase mb-1">Vazio</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                      Sua coleção está esperando por você.
                    </p>
                  </div>
                  <button
                    onClick={toggleCart}
                    className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold uppercase text-sm hover:bg-yellow-500 hover:text-gray-900 transition-all border-2 border-gray-900 dark:border-white"
                  >
                    Ver Produtos
                  </button>
                </div>
              ) : (
                <div className="p-4 space-y-3">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        layout
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        className="flex gap-3 bg-white dark:bg-gray-900 p-3 border-2 border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
                      >
                        {/* Image */}
                        <div className="w-16 h-16 flex-shrink-0 bg-gray-100 dark:bg-gray-800 overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-bold text-gray-900 dark:text-white text-sm uppercase leading-tight line-clamp-2 flex-1">
                              {item.name}
                            </h4>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-gray-300 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400 transition-colors flex-shrink-0 p-0.5"
                              aria-label="Remover item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity */}
                            <div className="flex items-center border-2 border-gray-200 dark:border-gray-700">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                className="w-8 h-8 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-sm font-bold w-7 text-center font-mono text-gray-900 dark:text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              {item.isOnSale && item.originalPrice ? (
                                <>
                                  <span className="text-[10px] text-gray-400 line-through block">
                                    R$ {(item.originalPrice * item.quantity).toFixed(2).replace('.', ',')}
                                  </span>
                                  <span className="font-mono font-bold text-sm text-gray-900 dark:text-white">
                                    R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                                  </span>
                                </>
                              ) : (
                                <span className="font-mono font-bold text-sm text-gray-900 dark:text-white">
                                  R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 border-t-2 border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 flex-shrink-0">
                {/* Totals */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                    <span>Subtotal</span>
                    <span className="font-mono">R$ {currentTotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                    <span>Frete</span>
                    {remainingForFreeShipping === 0
                      ? <span className="text-green-600 dark:text-green-400 font-bold text-xs">GRÁTIS</span>
                      : <span className="text-xs text-gray-400">No checkout</span>
                    }
                  </div>
                  <div className="flex justify-between items-baseline pt-3 border-t-2 border-gray-100 dark:border-gray-800">
                    <span className="font-bold text-gray-900 dark:text-white text-lg">Total</span>
                    <div className="text-right">
                      <span className="font-mono font-black text-2xl text-gray-900 dark:text-white block">
                        R$ {currentTotal.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="text-xs text-gray-400 font-mono">
                        3x de R$ {(currentTotal / 3).toFixed(2).replace('.', ',')} s/ juros
                      </span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={handleCheckout}
                  className="w-full group bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-4 font-bold text-base uppercase hover:bg-yellow-500 hover:text-gray-900 dark:hover:bg-yellow-500 dark:hover:text-gray-900 transition-all flex items-center justify-center gap-2 border-2 border-gray-900 dark:border-white shadow-[4px_4px_0px_0px_#EAB308] hover:shadow-[2px_2px_0px_0px_#EAB308] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
                >
                  Finalizar Compra
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
