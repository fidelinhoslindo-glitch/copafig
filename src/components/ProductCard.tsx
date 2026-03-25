import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Star } from 'lucide-react';
import { Product } from '../store/cart';
import { Link } from 'react-router-dom';
import { ProductModal } from './ProductModal';
import { useToast } from './Toast';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rotate, setRotate] = React.useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = React.useState(false);
  const { showToast } = useToast();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRotate({
      x: ((y - rect.height / 2) / rect.height) * -5,
      y: ((x - rect.width / 2) / rect.width) * 5,
    });
  };

  const handleBuyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock > 0) setIsModalOpen(true);
  };

  const discountPercent = product.isOnSale && product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => { setRotate({ x: 0, y: 0 }); setIsHovered(false); }}
        style={{
          transformStyle: 'preserve-3d',
          transform: isHovered
            ? `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale(1.02)`
            : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
          transition: 'transform 0.1s ease-out',
        }}
        className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 overflow-hidden group relative transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)]"
      >
        {/* Holographic shimmer */}
        {isHovered && (
          <div
            className="absolute inset-0 z-20 pointer-events-none opacity-30 mix-blend-overlay"
            style={{
              background: `linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.5) 40%, rgba(255,255,255,0.8) 45%, rgba(255,255,255,0.5) 50%, transparent 80%)`,
              backgroundSize: '200% 200%',
              backgroundPosition: `${50 + rotate.y * 2}% ${50 + rotate.x * 2}%`,
            }}
          />
        )}
        {product.category === 'sticker' && isHovered && (
          <div
            className="absolute inset-0 z-10 pointer-events-none opacity-20 mix-blend-color-dodge"
            style={{ background: `linear-gradient(${115 + rotate.x * 2}deg, transparent, rgba(255,0,0,0.5), rgba(0,255,0,0.5), rgba(0,0,255,0.5), transparent)` }}
          />
        )}

        {/* Image */}
        <Link to={`/product/${product.id}`} className="block relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800 border-b-2 border-gray-900 dark:border-gray-700">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          {/* Badges */}
          {product.isNew && !product.isOnSale && (
            <div className="absolute top-0 left-0 bg-yellow-500 text-gray-900 text-xs font-bold px-3 py-1 border-r-2 border-b-2 border-gray-900 dark:border-gray-700 font-mono uppercase z-30">
              NOVO
            </div>
          )}
          {discountPercent && (
            <div className="absolute top-0 left-0 bg-green-500 text-white text-xs font-bold px-3 py-1 border-r-2 border-b-2 border-gray-900 dark:border-gray-700 font-mono uppercase z-30">
              {discountPercent}% OFF
            </div>
          )}
        </Link>

        {/* Info */}
        <div className="p-3 md:p-5 relative z-30 bg-white dark:bg-gray-900 flex flex-col h-full">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] md:text-xs font-bold tracking-widest text-gray-500 dark:text-gray-400 uppercase font-mono">
              {product.category === 'album' ? 'ÁLBUM' : product.category === 'sticker' ? 'FIGURINHA' : 'KIT'}
            </span>
            <div className="flex items-center text-[10px] md:text-xs font-bold text-gray-700 dark:text-white">
              <Star className="w-3 h-3 fill-yellow-500 text-yellow-500 mr-1" />
              4.8
            </div>
          </div>

          <Link to={`/product/${product.id}`} className="block hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors mb-2">
            <h3 className="font-display font-bold text-sm md:text-xl text-gray-900 dark:text-white leading-tight uppercase line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <p className="hidden md:block text-gray-500 dark:text-gray-400 text-sm line-clamp-2 mb-4 font-medium">
            {product.description}
          </p>

          <div className="flex flex-col md:flex-row md:items-center justify-between mt-auto pt-3 border-t-2 border-gray-100 dark:border-gray-800 gap-2 md:gap-0">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-sm md:text-xl text-gray-900 dark:text-white">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </span>
                {product.isOnSale && product.originalPrice && (
                  <span className="text-[10px] md:text-xs text-gray-400 line-through font-mono">
                    R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                  </span>
                )}
              </div>
              <span className={`text-[10px] md:text-xs font-bold mt-0.5 ${product.stock > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {product.stock > 0 ? `${product.stock} un.` : 'Esgotado'}
              </span>
            </div>

            <button
              onClick={handleBuyClick}
              disabled={product.stock === 0}
              className={`w-full md:w-auto px-3 py-2 md:px-4 text-xs md:text-sm font-bold uppercase transition-colors ${
                product.stock > 0
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-yellow-500 hover:text-gray-900 dark:hover:bg-yellow-500 dark:hover:text-gray-900'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
            >
              {product.stock > 0 ? 'Comprar' : 'Indisp.'}
            </button>
          </div>
        </div>
      </motion.div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={product}
        onAdded={() => showToast('cart', `${product.name} adicionado!`, 'Item no carrinho ✓')}
      />
    </>
  );
};
