import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { Product, useCartStore } from '../store/cart';
import { useToast } from './Toast';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAdded?: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, product, onAdded }) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCartStore();
  const { showToast } = useToast();

  React.useEffect(() => {
    if (isOpen && product) {
      setQuantity(product.minQuantity || 1);
      setAdded(false);
    }
  }, [isOpen, product]);

  if (!product) return null;

  const minQty = product.minQuantity || 1;

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    showToast('cart', 'Adicionado ao carrinho!', `${quantity}x ${product.name}`);
    onAdded?.();
    setTimeout(() => { onClose(); setAdded(false); }, 700);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] z-50 p-6 md:p-8 max-h-[90vh] overflow-y-auto mx-4"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="w-6 h-6 text-gray-900 dark:text-white" />
            </button>

            <div className="flex flex-col gap-5">
              {/* Image */}
              <div className="aspect-video w-full overflow-hidden border-2 border-gray-900 dark:border-gray-700 bg-gray-100 dark:bg-gray-800">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>

              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold tracking-widest text-gray-500 dark:text-gray-400 uppercase font-mono">
                    {product.category === 'album' ? 'ÁLBUM' : product.category === 'sticker' ? 'FIGURINHA' : 'KIT'}
                  </span>
                  <span className={`text-xs font-bold font-mono ${product.stock > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {product.stock > 0 ? `EM ESTOQUE (${product.stock})` : 'ESGOTADO'}
                  </span>
                </div>

                <h2 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white mb-2 leading-tight uppercase">
                  {product.name}
                </h2>

                {/* Price — prominent, right after title */}
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono font-black text-3xl text-gray-900 dark:text-white">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                  {product.isOnSale && product.originalPrice && (
                    <>
                      <span className="font-mono text-base text-gray-400 line-through">
                        R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="text-xs font-black text-white bg-green-500 px-2 py-0.5 border border-green-700">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                      </span>
                    </>
                  )}
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5">
                  {product.description}
                </p>

                {/* Quantity */}
                <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700">
                  <div>
                    <span className="text-xs text-gray-500 uppercase font-bold block mb-0.5">Quantidade</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">{product.stock} disponíveis</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(q => Math.max(minQty, q - 1))}
                      disabled={quantity <= minQty}
                      className="w-9 h-9 flex items-center justify-center border-2 border-gray-900 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono font-black text-xl w-8 text-center text-gray-900 dark:text-white">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                      disabled={quantity >= product.stock}
                      className="w-9 h-9 flex items-center justify-center border-2 border-gray-900 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Total + CTA */}
                <div className="flex items-center justify-between border-t-2 border-gray-100 dark:border-gray-800 pt-5">
                  <div>
                    <span className="text-xs text-gray-500 uppercase font-bold block mb-0.5">Total</span>
                    <span className="font-mono font-black text-3xl text-gray-900 dark:text-white">
                      R$ {(product.price * quantity).toFixed(2).replace('.', ',')}
                    </span>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className={`px-6 py-4 font-bold uppercase flex items-center gap-2 transition-all border-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] ${
                      added
                        ? 'bg-green-500 text-white border-green-600'
                        : product.stock > 0
                          ? 'bg-yellow-500 text-gray-900 border-gray-900 hover:bg-yellow-400'
                          : 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
                    }`}
                  >
                    {added ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
                    {added ? 'Adicionado!' : product.stock > 0 ? 'Adicionar' : 'Esgotado'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
