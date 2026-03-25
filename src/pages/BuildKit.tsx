import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ShoppingCart, BookOpen, Package, User } from 'lucide-react';
import { useCartStore } from '../store/cart';
import { useToast } from '../components/Toast';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../components/Toast';
import { products } from '../data/products';

// Helper to get product by ID
const getProduct = (id: string) => products.find(p => p.id === id);

const ALBUM_OPTIONS = [
  { 
    id: '2', 
    name: 'Álbum Capa Mole', 
    description: 'Versão clássica e leve.',
    product: getProduct('2')
  },
  { 
    id: '1', 
    name: 'Álbum Capa Dura', 
    description: 'Maior durabilidade e acabamento premium.',
    product: getProduct('1')
  },
];

const STICKER_QUANTITIES = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
const STICKER_PRODUCT = getProduct('3');
const STICKER_PRICE_PER_PACK = STICKER_PRODUCT?.price || 7.00;

const MASCOTS = [
  { id: '11', name: 'Maple (Canadá)', product: getProduct('11') },
  { id: '12', name: 'Zayu (México)', product: getProduct('12') },
  { id: '13', name: 'Coach (EUA)', product: getProduct('13') }, // Mapping to Clutch (13) but keeping user's name preference
];

export function BuildKit() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { addItem } = useCartStore();
  const addToast = useToast(s => s.add);

  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
  const [stickerQuantity, setStickerQuantity] = useState<number>(5);
  const [selectedMascots, setSelectedMascots] = useState<string[]>([]);

  // Calculate total price
  const albumPrice = ALBUM_OPTIONS.find(a => a.id === selectedAlbum)?.product?.price || 0;
  const stickersPrice = stickerQuantity * STICKER_PRICE_PER_PACK;
  const mascotsPrice = selectedMascots.reduce((acc, mascotId) => {
    const mascot = MASCOTS.find(m => m.id === mascotId);
    return acc + (mascot?.product?.price || 0);
  }, 0);

  const totalPrice = albumPrice + stickersPrice + mascotsPrice;

  const handleAddToCart = () => {
    if (!selectedAlbum) {
      addToast({ type: 'warning', title: 'Selecione um álbum', message: 'Escolha entre Capa Mole ou Capa Dura para continuar.' });
      return;
    }

    // Add Album
    const albumOption = ALBUM_OPTIONS.find(a => a.id === selectedAlbum);
    if (albumOption && albumOption.product) {
      addItem(albumOption.product, 1);
    }

    // Add Stickers
    if (STICKER_PRODUCT) {
      addItem(STICKER_PRODUCT, stickerQuantity);
    }

    // Add Mascots
    selectedMascots.forEach(mascotId => {
      const mascotOption = MASCOTS.find(m => m.id === mascotId);
      if (mascotOption && mascotOption.product) {
        // Create a copy of the product with the custom name if needed, 
        // or just use the product as is. 
        // Since the user asked for specific names ("Coach"), let's override the name for the cart.
        const productToAdd = {
            ...mascotOption.product,
            name: mascotOption.name // Override name
        };
        addItem(productToAdd, 1);
      }
    });

    addToast({ type: 'cart', title: 'Kit adicionado!', message: 'Seus itens foram adicionados ao carrinho.', duration: 3000 });
    navigate('/checkout');
  };

  const toggleMascot = (id: string) => {
    setSelectedMascots(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="font-display font-bold text-4xl md:text-6xl text-gray-900 dark:text-white mb-4 uppercase tracking-tighter">
            Monte seu Kit
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto">
            Personalize sua experiência da Copa do Mundo 2026. Escolha o álbum, a quantidade de pacotinhos e seus mascotes favoritos.
          </p>
        </motion.div>

        {/* 1. Escolha o Álbum */}
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-none bg-yellow-500 text-gray-900 flex items-center justify-center font-bold font-mono text-xl border-2 border-gray-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">1</div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white uppercase">Escolha o Álbum</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ALBUM_OPTIONS.map((album) => (
              <div
                key={album.id}
                onClick={() => setSelectedAlbum(album.id)}
                className={`
                  cursor-pointer p-6 transition-all duration-200 relative overflow-hidden group
                  border-2 ${selectedAlbum === album.id 
                    ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] translate-x-[-2px] translate-y-[-2px]' 
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-gray-900 dark:hover:border-gray-500 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)]'}
                `}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 flex-shrink-0 border-2 border-gray-900 dark:border-gray-700 overflow-hidden bg-gray-100`}>
                        {album.product?.image ? (
                            <img src={album.product.image} alt={album.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-200">
                                <BookOpen className="text-gray-400" />
                            </div>
                        )}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white uppercase">{album.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">{album.description}</p>
                    </div>
                  </div>
                  <div className="font-mono font-bold text-lg text-gray-900 dark:text-white whitespace-nowrap">
                    R$ {album.product?.price.toFixed(2).replace('.', ',')}
                  </div>
                </div>
                {selectedAlbum === album.id && (
                  <div className="absolute top-0 right-0 bg-yellow-500 text-gray-900 p-1 border-l-2 border-b-2 border-gray-900">
                    <Check size={16} strokeWidth={3} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 2. Quantidade de Figurinhas */}
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-none bg-yellow-500 text-gray-900 flex items-center justify-center font-bold font-mono text-xl border-2 border-gray-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">2</div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white uppercase">Pacotes de Figurinhas</h2>
          </div>

          <div className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 p-8 shadow-sm">
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              {STICKER_QUANTITIES.map((qty) => (
                <button
                  key={qty}
                  onClick={() => setStickerQuantity(qty)}
                  className={`
                    w-14 h-14 flex items-center justify-center font-mono font-bold text-lg transition-all border-2
                    ${stickerQuantity === qty
                      ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(234,179,8,1)] transform -translate-y-1'
                      : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-gray-200 dark:border-gray-600 hover:border-gray-900 dark:hover:border-white hover:bg-gray-50 dark:hover:bg-gray-700'}
                  `}
                >
                  {qty}
                </button>
              ))}
            </div>
            
            <div className="flex items-center justify-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600">
                <Package className="text-gray-400" />
                <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400 uppercase font-bold">Resumo</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {stickerQuantity} pacotes x R$ {STICKER_PRICE_PER_PACK.toFixed(2).replace('.', ',')} = <span className="text-yellow-600 dark:text-yellow-500">R$ {(stickerQuantity * STICKER_PRICE_PER_PACK).toFixed(2).replace('.', ',')}</span>
                    </p>
                </div>
            </div>
          </div>
        </section>

        {/* 3. Bonecos da Copa */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-none bg-yellow-500 text-gray-900 flex items-center justify-center font-bold font-mono text-xl border-2 border-gray-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">3</div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white uppercase">Bonecos da Copa <span className="text-gray-400 text-lg normal-case font-sans font-normal ml-2">(Opcional)</span></h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {MASCOTS.map((mascot) => (
              <div
                key={mascot.id}
                onClick={() => toggleMascot(mascot.id)}
                className={`
                  cursor-pointer p-4 transition-all duration-200 relative group border-2
                  ${selectedMascots.includes(mascot.id)
                    ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] translate-x-[-2px] translate-y-[-2px]'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-gray-900 dark:hover:border-gray-500 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)]'}
                `}
              >
                <div className="aspect-square bg-gray-100 dark:bg-gray-800 mb-4 overflow-hidden border-2 border-gray-900 dark:border-gray-700">
                    {mascot.product?.image ? (
                         <img src={mascot.product.image} alt={mascot.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <User className="w-12 h-12 text-gray-400" />
                        </div>
                    )}
                </div>
                <div className="text-center">
                  <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white uppercase leading-tight mb-2">{mascot.name}</h3>
                  <p className="font-mono font-bold text-gray-900 dark:text-white bg-yellow-500 inline-block px-2 py-1 text-sm border-2 border-gray-900">
                    R$ {mascot.product?.price.toFixed(2).replace('.', ',')}
                  </p>
                </div>
                {selectedMascots.includes(mascot.id) && (
                  <div className="absolute top-2 right-2 bg-yellow-500 text-gray-900 p-1 border-2 border-gray-900 z-10">
                    <Check size={14} strokeWidth={3} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer Summary */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t-2 border-gray-900 dark:border-gray-700 p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-50">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">Total do Kit</p>
              <p className="text-3xl font-mono font-bold text-gray-900 dark:text-white">
                R$ {totalPrice.toFixed(2).replace('.', ',')}
              </p>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!selectedAlbum}
              className={`
                flex items-center gap-2 px-8 py-4 font-bold uppercase tracking-wider transition-all border-2
                ${selectedAlbum
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white hover:bg-yellow-500 hover:text-gray-900 dark:hover:bg-yellow-500 dark:hover:text-gray-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-400 dark:text-gray-600 border-gray-300 dark:border-gray-700 cursor-not-allowed'}
              `}
            >
              <ShoppingCart size={20} />
              <span className="hidden sm:inline">Adicionar ao Carrinho</span>
              <span className="sm:hidden">Adicionar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
