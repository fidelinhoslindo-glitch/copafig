import React, { useState, useEffect } from 'react';
import { useCartStore } from '../store/cart';
import { useAuthStore } from '../store/auth';
import { useOrderStore } from '../store/orders';
import { useCouponStore } from '../store/coupons';
import { useUserDataStore } from '../store/userData';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, QrCode, Truck, Check, Loader2, CheckCircle2, Tag, X, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { ALBUM_COMMENTS, STICKER_COMMENTS, BUNDLE_COMMENTS } from '../data/reviewsData';
import { fetchCep } from '../services/cep';

const inputClass = "w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:border-yellow-500 focus:outline-none transition-all text-base";
const labelClass = "block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5 uppercase tracking-wider";

export const Checkout = () => {
  const { items, total, clearCart } = useCartStore();
  const { user, isLoading: isAuthLoading } = useAuthStore();
  const { addOrder } = useOrderStore();
  const { validateCoupon, markCouponAsUsed } = useCouponStore();
  const navigate = useNavigate();

  const { addresses, fetchAddresses } = useUserDataStore();

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', cpf: '', cep: '',
    street: '', number: '', neighborhood: '', city: '', state: '', complement: '',
  });

  // Prefill with first saved address if form is empty
  useEffect(() => {
    if (user) fetchAddresses();
  }, [user]);

  useEffect(() => {
    if (addresses.length > 0 && !formData.street) {
      const addr = addresses[0];
      setFormData(prev => ({
        ...prev,
        cep: addr.cep || '',
        street: addr.street || '',
        number: addr.number || '',
        neighborhood: addr.neighborhood || '',
        city: addr.city || '',
        state: addr.state || '',
        complement: addr.complement || '',
      }));
    }
  }, [addresses]);

  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'pix'>('credit_card');
  const [selectedShipping, setSelectedShipping] = useState('correios');
  const [loadingCep, setLoadingCep] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [cepError, setCepError] = useState('');
  const [formError, setFormError] = useState('');

  // Mobile order summary toggle
  const [summaryOpen, setSummaryOpen] = useState(false);

  // Coupon
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [couponError, setCouponError] = useState('');

  // Card
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [qrCodeData, setQrCodeData] = useState<{ qrCodeText: string; qrCodeUrl: string } | null>(null);

  const shippingOptions = [
    { id: 'correios', name: 'Correios', price: 20.00, time: '7-10 dias úteis' },
    { id: 'sedex', name: 'Sedex', price: 18.90, time: '3-5 dias úteis' },
    { id: 'loggi', name: 'Loggi', price: 15.50, time: '15-20 dias corridos' },
  ];

  const subtotal = total();
  const selectedShippingOption = shippingOptions.find(o => o.id === selectedShipping) || shippingOptions[0];
  const baseShippingCost = subtotal > 150 ? 0 : selectedShippingOption.price;
  const realShippingCost = appliedCoupon?.type === 'free_shipping' ? 0 : baseShippingCost;
  const discountValue = appliedCoupon?.type === 'percentage' ? (subtotal * appliedCoupon.value / 100) : 0;
  const finalTotal = subtotal + realShippingCost - discountValue;

  const fmt = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

  useEffect(() => {
    if (!isAuthLoading) {
      if (!user) navigate('/login');
      else if (items.length === 0 && !isSuccess) navigate('/products');
    }
  }, [items, user, isAuthLoading, navigate, isSuccess]);

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCepBlur = async () => {
    const cep = formData.cep.replace(/\D/g, '');
    if (cep.length !== 8) return;
    setLoadingCep(true);
    setCepError('');
    try {
      const data = await fetchCep(cep);
      setFormData(prev => ({
        ...prev,
        street: data.logradouro || '',
        neighborhood: data.bairro || '',
        city: data.localidade || '',
        state: data.uf || '',
      }));
    } catch {
      setCepError('CEP não encontrado.');
    } finally {
      setLoadingCep(false);
    }
  };

  const handleApplyCoupon = async () => {
    setCouponError('');
    if (!couponCode) return;
    const coupon = await validateCoupon(couponCode, user?.id);
    if (coupon) { setAppliedCoupon(coupon); setCouponCode(''); }
    else { setCouponError('Cupom inválido, expirado ou já utilizado.'); setAppliedCoupon(null); }
  };

  const generateAutoReviews = () => {
    const stored = localStorage.getItem('user_reviews');
    let all = stored ? JSON.parse(stored) : [];
    items.forEach(item => {
      const hasReviewed = all.some((r: any) => r.productId === item.id && r.userName === (user?.name || 'Usuário'));
      if (!hasReviewed) {
        const pool = item.category === 'album' ? ALBUM_COMMENTS : item.category === 'sticker' ? STICKER_COMMENTS : BUNDLE_COMMENTS;
        const isPositive = Math.random() > 0.15;
        const comment = isPositive
          ? pool.positive[Math.floor(Math.random() * pool.positive.length)]
          : pool.neutral[Math.floor(Math.random() * pool.neutral.length)];
        all.push({ id: Date.now() + Math.random(), userName: user?.name, rating: isPositive ? 5 : 3, comment, date: new Date().toISOString().split('T')[0], isVerified: true, productId: item.id });
      }
    });
    localStorage.setItem('user_reviews', JSON.stringify(all));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const required = ['firstName', 'lastName', 'cpf', 'cep', 'street', 'number', 'neighborhood', 'city', 'state'];
    if (required.some(f => !formData[f as keyof typeof formData])) {
      setFormError('Preencha todos os campos obrigatórios.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (paymentMethod === 'credit_card' && (!cardData.number || !cardData.expiry || !cardData.cvv || !cardData.name)) {
      setFormError('Preencha os dados do cartão.');
      return;
    }

    setIsSubmitting(true);
    try {
      const newOrder = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        date: new Date().toISOString(),
        items, total: finalTotal, status: 'pending' as const,
        paymentMethod, discount: discountValue, shipping: realShippingCost,
        shippingMethod: selectedShippingOption.name,
        address_street: formData.street, address_number: formData.number,
        address_complement: formData.complement, address_neighborhood: formData.neighborhood,
        address_city: formData.city, address_state: formData.state, address_cep: formData.cep,
      };
      await addOrder(newOrder);
      if (appliedCoupon && user?.id) await markCouponAsUsed(appliedCoupon.code, user.id);
      generateAutoReviews();
      await new Promise(r => setTimeout(r, 1500));
      if (paymentMethod === 'pix') {
        setQrCodeData({
          qrCodeText: '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-426655440000520400005303986540510.005802BR5913COPAFIG6008BRASILIA62070503***63041A2B',
          qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=COPAFIG-PIX-2026'
        });
      }
      setIsSuccess(true);
      clearCart();
    } catch (err: any) {
      setFormError('Erro ao processar: ' + (err.message || 'Tente novamente.'));
      setIsSubmitting(false);
    }
  };

  // ── Success Screen ──
  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 p-8 border-2 border-gray-900 dark:border-gray-700 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.05)] max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 border-2 border-green-500 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="font-display font-black text-4xl text-gray-900 dark:text-white mb-3 uppercase">
            Pedido Confirmado!
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
            Acompanhe o status em <strong>Minhas Compras</strong> no seu perfil.
          </p>
          {qrCodeData && (
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700">
              <p className="text-sm font-bold text-gray-900 dark:text-white mb-3">Escaneie para pagar via PIX:</p>
              <img src={qrCodeData.qrCodeUrl} alt="QR Code PIX" className="mx-auto w-40 h-40 object-contain mb-3" />
              <div className="flex items-center gap-2">
                <input readOnly value={qrCodeData.qrCodeText} className="flex-1 text-xs p-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 truncate" />
                <button onClick={() => navigator.clipboard.writeText(qrCodeData.qrCodeText)} className="p-2 bg-yellow-500 text-gray-900 hover:bg-yellow-400 transition-colors border-2 border-gray-900">
                  <Check className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
          <Link to="/profile" className="w-full block py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold uppercase hover:bg-yellow-500 hover:text-gray-900 transition-all border-2 border-gray-900 dark:border-white text-center">
            Ver Meus Pedidos
          </Link>
        </motion.div>
      </div>
    );
  }

  // ── Order Summary Component (reused in mobile+desktop) ──
  const OrderSummary = () => (
    <div>
      {/* Items */}
      <div className="space-y-3 mb-5 max-h-60 overflow-y-auto pr-1">
        {items.map(item => (
          <div key={item.id} className="flex gap-3">
            <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex-shrink-0 overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm text-gray-900 dark:text-white uppercase line-clamp-1">{item.name}</p>
              <p className="text-xs text-gray-500">Qtd: {item.quantity}</p>
            </div>
            <span className="font-mono font-bold text-sm text-gray-900 dark:text-white flex-shrink-0">
              {fmt(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Coupon */}
      <div className="mb-4">
        {!appliedCoupon ? (
          <div className="flex gap-2">
            <input
              type="text" value={couponCode}
              onChange={e => setCouponCode(e.target.value.toUpperCase())}
              placeholder="Cupom de desconto"
              className="flex-1 px-3 py-2.5 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white uppercase focus:border-yellow-500 outline-none"
            />
            <button onClick={handleApplyCoupon} className="px-4 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-bold hover:bg-yellow-500 hover:text-gray-900 transition-all border-2 border-gray-900 dark:border-white">
              Aplicar
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 border-2 border-green-300 dark:border-green-800">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-green-600 dark:text-green-400" />
              <div>
                <p className="text-sm font-bold text-green-700 dark:text-green-400">{appliedCoupon.code}</p>
                <p className="text-xs text-green-600 dark:text-green-500">
                  {appliedCoupon.type === 'free_shipping' ? 'Frete Grátis' : `${appliedCoupon.value}% de desconto`}
                </p>
              </div>
            </div>
            <button onClick={() => setAppliedCoupon(null)} className="text-gray-400 hover:text-red-500">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        {couponError && <p className="text-red-500 text-xs mt-1">{couponError}</p>}
      </div>

      {/* Totals */}
      <div className="space-y-2 border-t-2 border-gray-100 dark:border-gray-800 pt-4">
        <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>Subtotal</span><span>{fmt(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>Frete</span>
          <div className="text-right">
            <span className={`block font-bold text-gray-900 dark:text-white ${appliedCoupon?.type === 'free_shipping' ? 'line-through text-gray-400' : ''}`}>
              {baseShippingCost === 0 ? 'Grátis' : fmt(baseShippingCost)}
            </span>
            {appliedCoupon?.type === 'free_shipping' && <span className="text-green-600 dark:text-green-400 text-xs font-bold">Grátis</span>}
          </div>
        </div>
        {discountValue > 0 && (
          <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
            <span>Desconto</span><span>- {fmt(discountValue)}</span>
          </div>
        )}
        <div className="flex justify-between items-center pt-3 border-t-2 border-gray-100 dark:border-gray-800">
          <span className="font-black text-xl text-gray-900 dark:text-white">Total</span>
          <span className="font-mono font-black text-2xl text-gray-900 dark:text-white">{fmt(finalTotal)}</span>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={isSubmitting}
        className="w-full mt-5 bg-yellow-500 text-gray-900 py-4 font-black text-lg uppercase hover:bg-yellow-400 transition-all border-2 border-gray-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Check className="w-5 h-5" />Confirmar Pedido</>}
      </button>
    </div>
  );

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12">

        {/* Back link + Title */}
        <div className="flex items-center gap-4 mb-6">
          <Link to="/products" className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors rounded-lg">
            <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </Link>
          <h1 className="font-display font-black text-3xl md:text-5xl text-gray-900 dark:text-white uppercase tracking-tight">
            Finalizar Compra
          </h1>
        </div>

        {/* Global error */}
        {formError && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 font-medium text-sm">
            {formError}
          </div>
        )}

        {/* Mobile: collapsible order summary at top */}
        <div className="lg:hidden mb-6 bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700">
          <button
            onClick={() => setSummaryOpen(!summaryOpen)}
            className="w-full flex items-center justify-between p-4 font-bold text-gray-900 dark:text-white"
          >
            <span className="flex items-center gap-2 font-display font-black uppercase text-lg">
              Resumo do Pedido
              <span className="bg-yellow-500 text-gray-900 text-xs font-black px-2 py-0.5 border border-gray-900">
                {items.length} {items.length === 1 ? 'item' : 'itens'}
              </span>
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono font-black text-lg">{fmt(finalTotal)}</span>
              {summaryOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
          </button>
          <AnimatePresence>
            {summaryOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t-2 border-gray-100 dark:border-gray-800"
              >
                <div className="p-4">
                  <OrderSummary />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* ── LEFT: Forms ── */}
          <div className="lg:col-span-7 space-y-5">

            {/* 1. Dados Pessoais */}
            <section className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)]">
              <div className="flex items-center gap-3 px-5 py-4 border-b-2 border-gray-100 dark:border-gray-800">
                <span className="w-7 h-7 bg-yellow-500 text-gray-900 font-black text-sm flex items-center justify-center border-2 border-gray-900">1</span>
                <h2 className="font-display font-black text-xl text-gray-900 dark:text-white uppercase">Dados Pessoais</h2>
              </div>
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Nome *</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required className={inputClass} placeholder="João" />
                </div>
                <div>
                  <label className={labelClass}>Sobrenome *</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required className={inputClass} placeholder="Silva" />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>CPF *</label>
                  <input type="text" name="cpf" value={formData.cpf} onChange={handleInputChange} required className={inputClass} placeholder="000.000.000-00" />
                </div>
              </div>
            </section>

            {/* 2. Endereço */}
            <section className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)]">
              <div className="flex items-center gap-3 px-5 py-4 border-b-2 border-gray-100 dark:border-gray-800">
                <span className="w-7 h-7 bg-yellow-500 text-gray-900 font-black text-sm flex items-center justify-center border-2 border-gray-900">2</span>
                <h2 className="font-display font-black text-xl text-gray-900 dark:text-white uppercase">Endereço de Entrega</h2>
              </div>
              <div className="p-5 grid grid-cols-1 sm:grid-cols-6 gap-4">
                {/* Saved addresses selector */}
                {addresses.length > 0 && (
                  <div className="sm:col-span-6">
                    <label className={labelClass}>Endereços Salvos</label>
                    <div className="flex flex-wrap gap-2">
                      {addresses.map(addr => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => setFormData(prev => ({
                            ...prev,
                            cep: addr.cep || '',
                            street: addr.street || '',
                            number: addr.number || '',
                            neighborhood: addr.neighborhood || '',
                            city: addr.city || '',
                            state: addr.state || '',
                            complement: addr.complement || '',
                          }))}
                          className={`px-3 py-2 text-xs font-bold border-2 transition-all ${
                            formData.street === addr.street && formData.number === addr.number
                              ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 text-gray-900 dark:text-white'
                              : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-400'
                          }`}
                        >
                          📍 {addr.name}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Clique para preencher o endereço automaticamente</p>
                  </div>
                )}
                <div className="sm:col-span-2 relative">
                  <label className={labelClass}>CEP *</label>
                  <input type="text" name="cep" value={formData.cep} onChange={handleInputChange} onBlur={handleCepBlur} maxLength={9} required className={`${inputClass} ${cepError ? 'border-red-500' : ''}`} placeholder="00000-000" />
                  {loadingCep && <Loader2 className="absolute right-3 top-10 w-5 h-5 text-yellow-500 animate-spin" />}
                  {cepError && <p className="text-red-500 text-xs mt-1">{cepError}</p>}
                </div>
                <div className="sm:col-span-4">
                  <label className={labelClass}>Rua *</label>
                  <input type="text" name="street" value={formData.street} onChange={handleInputChange} required className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Número *</label>
                  <input type="text" name="number" value={formData.number} onChange={handleInputChange} required className={inputClass} />
                </div>
                <div className="sm:col-span-4">
                  <label className={labelClass}>Complemento <span className="text-gray-400 normal-case font-normal">(opcional)</span></label>
                  <input type="text" name="complement" value={formData.complement} onChange={handleInputChange} className={inputClass} />
                </div>
                <div className="sm:col-span-3">
                  <label className={labelClass}>Bairro *</label>
                  <input type="text" name="neighborhood" value={formData.neighborhood} onChange={handleInputChange} required className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Cidade *</label>
                  <input type="text" name="city" value={formData.city} onChange={handleInputChange} required className={inputClass} />
                </div>
                <div className="sm:col-span-1">
                  <label className={labelClass}>UF *</label>
                  <input type="text" name="state" value={formData.state} onChange={handleInputChange} required maxLength={2} className={`${inputClass} uppercase`} />
                </div>
              </div>
            </section>

            {/* 3. Entrega */}
            <section className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)]">
              <div className="flex items-center gap-3 px-5 py-4 border-b-2 border-gray-100 dark:border-gray-800">
                <span className="w-7 h-7 bg-yellow-500 text-gray-900 font-black text-sm flex items-center justify-center border-2 border-gray-900">3</span>
                <h2 className="font-display font-black text-xl text-gray-900 dark:text-white uppercase">Entrega</h2>
              </div>
              <div className="p-5 space-y-3">
                {shippingOptions.map(option => (
                  <label key={option.id} className={`flex items-center justify-between p-4 border-2 cursor-pointer transition-all ${selectedShipping === option.id ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500'}`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" value={option.id} checked={selectedShipping === option.id} onChange={e => setSelectedShipping(e.target.value)} className="w-5 h-5 accent-yellow-500" />
                      <div>
                        <span className="block font-bold text-gray-900 dark:text-white">{option.name}</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400">{option.time}</span>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-gray-900 dark:text-white">{fmt(option.price)}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* 4. Pagamento */}
            <section className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)]">
              <div className="flex items-center gap-3 px-5 py-4 border-b-2 border-gray-100 dark:border-gray-800">
                <span className="w-7 h-7 bg-yellow-500 text-gray-900 font-black text-sm flex items-center justify-center border-2 border-gray-900">4</span>
                <h2 className="font-display font-black text-xl text-gray-900 dark:text-white uppercase">Pagamento</h2>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { method: 'credit_card', icon: CreditCard, label: 'Cartão' },
                    { method: 'pix', icon: QrCode, label: 'PIX' },
                  ].map(({ method, icon: Icon, label }) => (
                    <button
                      key={method} type="button"
                      onClick={() => setPaymentMethod(method as any)}
                      className={`flex items-center justify-center gap-2 p-4 border-2 transition-all font-bold ${paymentMethod === method ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 text-gray-900 dark:text-white' : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-400'}`}
                    >
                      <Icon className="w-5 h-5" />
                      {label}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'credit_card' ? (
                  <div className="space-y-4">
                    <div>
                      <label className={labelClass}>Número do Cartão</label>
                      <input type="text" name="number" value={cardData.number} onChange={e => setCardData(p => ({ ...p, number: e.target.value }))} className={inputClass} placeholder="0000 0000 0000 0000" inputMode="numeric" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Validade</label>
                        <input type="text" name="expiry" value={cardData.expiry} onChange={e => setCardData(p => ({ ...p, expiry: e.target.value }))} className={inputClass} placeholder="MM/AA" />
                      </div>
                      <div>
                        <label className={labelClass}>CVV</label>
                        <input type="text" name="cvv" value={cardData.cvv} onChange={e => setCardData(p => ({ ...p, cvv: e.target.value }))} className={inputClass} placeholder="123" inputMode="numeric" />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Nome no Cartão</label>
                      <input type="text" name="name" value={cardData.name} onChange={e => setCardData(p => ({ ...p, name: e.target.value }))} className={inputClass} placeholder="Como impresso" />
                    </div>
                  </div>
                ) : (
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-6 border-2 border-yellow-300 dark:border-yellow-700/50 text-center">
                    <QrCode className="w-14 h-14 mx-auto text-gray-900 dark:text-white mb-3" />
                    <p className="font-bold text-gray-900 dark:text-white mb-1">Pagamento via PIX</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">QR Code gerado após confirmação. Aprovação imediata.</p>
                  </div>
                )}
              </div>
            </section>

            {/* Mobile submit button at bottom of form */}
            <div className="lg:hidden">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-yellow-500 text-gray-900 py-5 font-black text-xl uppercase hover:bg-yellow-400 transition-all border-2 border-gray-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Check className="w-6 h-6" />Confirmar — {fmt(finalTotal)}</>}
              </button>
              <p className="text-center text-xs text-gray-400 mt-2 flex items-center justify-center gap-1">
                <Truck className="w-3 h-3" /> Entrega garantida para todo o Brasil
              </p>
            </div>
          </div>

          {/* ── RIGHT: Order Summary (desktop only) ── */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="bg-white dark:bg-gray-900 p-6 border-2 border-gray-900 dark:border-gray-700 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.05)] sticky top-24">
              <h2 className="font-display font-black text-2xl text-gray-900 dark:text-white uppercase mb-5 pb-4 border-b-2 border-gray-100 dark:border-gray-800">
                Resumo do Pedido
              </h2>
              <OrderSummary />
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                <Truck className="w-3 h-3" />
                <span>Entrega garantida para todo o Brasil</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
