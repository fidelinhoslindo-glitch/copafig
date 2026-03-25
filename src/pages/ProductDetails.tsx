import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCartStore } from '../store/cart';
import { ArrowLeft, Star, ShieldCheck, Truck, Share2, Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { useToast } from '../components/Toast';
import { motion } from 'motion/react';
import { ProductReviews } from '../components/ProductReviews';

export const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const addItem = useCartStore((state) => state.addItem);
  const { showToast } = useToast();
  const [addedToCart, setAddedToCart] = React.useState(false);
  const [activeImage, setActiveImage] = React.useState(0);
  const [shippingCep, setShippingCep] = React.useState('');
  const [shippingResult, setShippingResult] = React.useState<{price1: number, price2: number, isFree: boolean} | null>(null);
  const [shippingLoading, setShippingLoading] = React.useState(false);
  const [shippingError, setShippingError] = React.useState('');
  
  const minQty = product?.minQuantity || 1;
  const [quantity, setQuantity] = React.useState(minQty);

  React.useEffect(() => {
    if (product) {
      setQuantity(product.minQuantity || 1);
    }
  }, [product]);

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => {
      const newQty = prev + delta;
      if (newQty < minQty) return minQty;
      if (product && newQty > product.stock) return product.stock;
      return newQty;
    });
  };

  const handleCalculateShipping = async () => {
    setShippingError('');
    setShippingResult(null);
    const cep = shippingCep.replace(/\D/g, '');

    if (cep.length !== 8) {
      setShippingError('CEP inválido');
      return;
    }

    setShippingLoading(true);

    try {
      const data = await fetchCep(cep);
      
      const uf = data.uf;
      let basePrice1 = 0;
      let basePrice2 = 0;

      // Pricing logic based on region/state to cover fees + logistics
      // South/Southeast
      if (['SP', 'RJ', 'MG', 'ES', 'PR', 'SC', 'RS'].includes(uf)) {
          basePrice1 = 18.90;
          basePrice2 = 22.50;
      } 
      // Midwest
      else if (['DF', 'GO', 'MT', 'MS'].includes(uf)) {
          basePrice1 = 28.90;
          basePrice2 = 32.50;
      }
      // Northeast
      else if (['BA', 'SE', 'AL', 'PE', 'PB', 'RN', 'CE', 'PI', 'MA'].includes(uf)) {
          basePrice1 = 35.90;
          basePrice2 = 39.90;
      }
      // North
      else {
          basePrice1 = 45.90;
          basePrice2 = 49.90;
      }

      // Free shipping logic
      const isFree = product.price > 150;

      setShippingResult({
          price1: basePrice1,
          price2: basePrice2,
          isFree
      });

    } catch (err) {
      console.error('Shipping calculation error:', err);
      setShippingError('Erro ao calcular frete. Tente novamente.');
    } finally {
        setShippingLoading(false);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="font-display font-bold text-4xl mb-4">Produto não encontrado</h2>
          <Link to="/products" className="text-yellow-600 hover:underline font-bold">
            Voltar para a loja
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen pt-20 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 mb-8">
          <Link to="/" className="hover:text-gray-900 dark:hover:text-white">Início</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-gray-900 dark:hover:text-white">Produtos</Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white font-bold uppercase">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left: Images */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square bg-gray-100 dark:bg-gray-800 border-2 border-gray-900 dark:border-gray-700 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] overflow-hidden relative group"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {product.isNew && (
                <div className="absolute top-4 left-4 bg-yellow-500 text-gray-900 text-xs font-bold px-3 py-1 border-2 border-gray-900 dark:border-gray-700 font-mono uppercase">
                  NOVO
                </div>
              )}
            </motion.div>
            

          </div>

          {/* Right: Info */}
          <div>
            <div className="flex justify-between items-start mb-4">
              <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white text-xs font-bold uppercase tracking-widest border border-gray-200 dark:border-gray-700">
                {product.category === 'album' ? 'ÁLBUM OFICIAL' : product.category === 'sticker' ? 'FIGURINHA RARA' : 'KIT PROMOCIONAL'}
              </span>
              <div className="flex items-center text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <span className="ml-2 text-gray-500 dark:text-gray-400 text-sm font-medium">(42 avaliações)</span>
              </div>
            </div>

            <h1 className="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white mb-4 leading-none uppercase">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-4 mb-2 border-b border-gray-100 dark:border-gray-800 pb-8">
              <span className="font-mono font-bold text-4xl text-gray-900 dark:text-white">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
              {product.isOnSale && product.originalPrice && (
                <>
                  <span className="text-gray-400 dark:text-gray-500 text-lg line-through font-medium">
                    R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold text-sm bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>
            
            <div className={`mb-8 font-bold ${product.stock > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {product.stock > 0 ? (
                    <span className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        {product.stock} unidades em estoque
                    </span>
                ) : (
                    <span className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                        Produto Esgotado
                    </span>
                )}
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
              {product.description}. Item essencial para completar sua coleção da Copa do Mundo 2026. 
              Qualidade premium, acabamento impecável e autenticidade garantida pela FIFA.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <ShieldCheck className="w-5 h-5 text-gray-900 dark:text-white" />
                <span className="font-medium">Garantia de Autenticidade</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <Truck className="w-5 h-5 text-gray-900 dark:text-white" />
                <span className="font-medium">Frete Grátis para todo o Brasil em compras acima de R$ 150,00</span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wider">
                Quantidade {product.minQuantity > 1 && <span className="text-xs font-normal text-yellow-600 dark:text-yellow-500 ml-2 normal-case">(Mínimo: {product.minQuantity} unidades)</span>}
              </label>
              <div className="flex items-center gap-6">
                <div className="flex items-center border-2 border-gray-900 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 overflow-hidden">
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= minQty}
                    className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors border-r border-gray-200 dark:border-gray-700"
                  >
                    <Minus className="w-4 h-4 text-gray-900 dark:text-white" />
                  </button>
                  <span className="w-16 text-center font-mono font-bold text-lg text-gray-900 dark:text-white">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stock}
                    className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors border-l border-gray-200 dark:border-gray-700"
                  >
                    <Plus className="w-4 h-4 text-gray-900 dark:text-white" />
                  </button>
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Total Estimado</span>
                    <span className="font-mono font-bold text-xl text-gray-900 dark:text-white">R$ {(product.price * quantity).toFixed(2).replace('.', ',')}</span>
                </div>
              </div>
            </div>

            {/* Shipping Calculator */}
            <div className="mb-8 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-800">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    Calcular Frete e Prazo
                </h3>
                <div className="flex gap-2 mb-4">
                    <input 
                        type="text" 
                        placeholder="Digite seu CEP" 
                        maxLength={9}
                        value={shippingCep}
                        onChange={(e) => setShippingCep(e.target.value)}
                        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none"
                    />
                    <button 
                        onClick={handleCalculateShipping}
                        disabled={shippingLoading}
                        className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-2 rounded-lg font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {shippingLoading ? 'Calculando...' : 'Calcular'}
                    </button>
                </div>
                
                {shippingError && (
                    <p className="text-red-500 text-sm animate-pulse">{shippingError}</p>
                )}

                {shippingResult && (
                    <div className="space-y-3 mt-4 animate-fadeIn">
                        <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
                                    <span className="text-xs font-bold text-yellow-700 dark:text-yellow-500">TF</span>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900 dark:text-white">Transportadora Flash</p>
                                    <p className="text-xs text-gray-500">7 dias úteis</p>
                                </div>
                            </div>
                            <span className="font-bold text-gray-900 dark:text-white">
                                {shippingResult.isFree ? (
                                    <span className="text-green-600">Grátis</span>
                                ) : (
                                    `R$ ${shippingResult.price1.toFixed(2).replace('.', ',')}`
                                )}
                            </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                                    <span className="text-xs font-bold text-blue-700 dark:text-blue-500">EP</span>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900 dark:text-white">Expresso Padrão</p>
                                    <p className="text-xs text-gray-500">7 dias úteis</p>
                                </div>
                            </div>
                            <span className="font-bold text-gray-900 dark:text-white">
                                {shippingResult.isFree ? (
                                    <span className="text-green-600">Grátis</span>
                                ) : (
                                    `R$ ${shippingResult.price2.toFixed(2).replace('.', ',')}`
                                )}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => {
                    if (product.stock > 0) {
                      addItem(product, quantity);
                      setAddedToCart(true);
                      addToast({ type: 'cart', title: 'Adicionado ao carrinho!', message: `${quantity}x ${product.name}`, duration: 3000 });
                      setTimeout(() => setAddedToCart(false), 2000);
                    }
                  }}
                disabled={product.stock === 0}
                className={`flex-1 py-4 px-8 font-bold uppercase transition-all border-2 border-gray-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] ${
                    product.stock > 0 
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-yellow-500 hover:text-gray-900 dark:hover:bg-yellow-500 dark:hover:text-gray-900 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none' 
                    : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed shadow-none hover:shadow-none translate-x-[4px] translate-y-[4px]'
                }`}
              >
                {product.stock > 0 ? 'Adicionar ao Carrinho' : 'Indisponível'}
              </button>
              <button className="p-4 border-2 border-gray-900 dark:border-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <Share2 className="w-6 h-6 text-gray-900 dark:text-white" />
              </button>
            </div>

            {/* Accordion / Details */}
            <div className="border-t-2 border-gray-900 dark:border-gray-700">
              <details className="group border-b border-gray-200 dark:border-gray-800" open>
                <summary className="flex justify-between items-center font-bold cursor-pointer list-none py-4 text-gray-900 dark:text-white uppercase hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors">
                  <span>Especificações Técnicas</span>
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="text-gray-600 dark:text-gray-300 mt-2 pb-4 group-open:animate-fadeIn">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Ano de Lançamento: 2026</li>
                    <li>Fabricante: Panini</li>
                    <li>Material: Papel Couché Premium</li>
                    <li>Dimensões: 49mm x 65mm</li>
                  </ul>
                </div>
              </details>
              <details className="group border-b border-gray-200 dark:border-gray-800">
                <summary className="flex justify-between items-center font-bold cursor-pointer list-none py-4 text-gray-900 dark:text-white uppercase hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors">
                  <span>Envio e Devoluções</span>
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="text-gray-600 dark:text-gray-300 mt-2 pb-4 group-open:animate-fadeIn">
                  <p>Envio em até 24h úteis após a confirmação do pagamento. Devolução grátis em até 7 dias após o recebimento.</p>
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <ProductReviews productId={product.id} />
      </div>
    </div>
  );
};
