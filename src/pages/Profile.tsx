import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/auth';
import { useOrderStore } from '../store/orders';
import { useUserDataStore, Address, PaymentMethod } from '../store/userData';
import { User, ShoppingBag, CreditCard, LogOut, MapPin, Package, Truck, CheckCircle2, Clock, AlertTriangle, Plus, X, Trash2, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../components/Toast';

const inputClass = "w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:border-yellow-500 focus:outline-none transition-all text-base placeholder-gray-400";

type Tab = 'profile' | 'orders' | 'address' | 'payment';

const TABS = [
  { id: 'profile', label: 'Meu Perfil', icon: User },
  { id: 'orders', label: 'Compras', icon: ShoppingBag },
  { id: 'address', label: 'Endereços', icon: MapPin },
  { id: 'payment', label: 'Pagamentos', icon: CreditCard },
] as const;

export const Profile = () => {
  const { user, logout } = useAuthStore();
  const { orders, fetchOrders } = useOrderStore();
  const { addresses, paymentMethods, fetchAddresses, fetchPaymentMethods, addAddress, removeAddress, addPaymentMethod, removePaymentMethod } = useUserDataStore();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [newAddress, setNewAddress] = useState<Partial<Address>>({});
  const [newCard, setNewCard] = useState({ holderName: '', number: '', expiry: '', cvv: '' });
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    fetchOrders();
    fetchAddresses();
    fetchPaymentMethods();
    const interval = setInterval(() => setTick(t => t + 1), 60000);
    return () => clearInterval(interval);
  }, [user]);

  if (!user) return null;

  const handleLogout = () => { logout(); navigate('/'); };

  const fmt = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

  const getOrderStatus = (orderDate: string, status: string, paymentMethod: string) => {
    const diffH = (Date.now() - new Date(orderDate).getTime()) / 3600000;
    const diffD = diffH / 24;
    if (status === 'cancelled' || (status === 'pending' && paymentMethod === 'pix' && diffH > 1))
      return { label: 'Pagamento não concluído', color: 'text-red-600 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800', icon: AlertTriangle, desc: 'O pagamento expirou ou não foi processado.' };
    if (status === 'pending')
      return { label: 'Aguardando pagamento', color: 'text-orange-600 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800', icon: Clock, desc: 'Aguardando confirmação.' };
    if (diffD > 2)
      return { label: 'Retido na Alfândega', color: 'text-red-600 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800', icon: AlertTriangle, desc: 'Aguardando liberação aduaneira.' };
    if (diffH > 1)
      return { label: 'Em Trânsito', color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800', icon: Truck, desc: 'Objeto em trânsito para o Brasil.' };
    return { label: 'Pagamento confirmado', color: 'text-green-600 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800', icon: CheckCircle2, desc: 'Preparando envio.' };
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, street, number, neighborhood, city, state, cep } = newAddress;
    if (name && street && number && neighborhood && city && state && cep) {
      await addAddress(newAddress as Address);
      setNewAddress({});
      setShowAddressModal(false);
      showToast('success', 'Endereço salvo!', newAddress.name);
    }
  };

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    const { holderName, number, expiry, cvv } = newCard;
    if (holderName && number && expiry && cvv) {
      const [month, year] = expiry.split('/');
      await addPaymentMethod({ holder_name: holderName, last4: number.slice(-4), brand: 'visa', expiry_month: month || '00', expiry_year: year || '00' });
      setNewCard({ holderName: '', number: '', expiry: '', cvv: '' });
      setShowPaymentModal(false);
      showToast('success', 'Cartão adicionado!', `•••• ${number.slice(-4)}`);
    }
  };

  const handleRemoveAddress = async (id: string) => {
    await removeAddress(id);
    showToast('info', 'Endereço removido');
  };

  const handleRemovePayment = async (id: string) => {
    await removePaymentMethod(id);
    showToast('info', 'Cartão removido');
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display font-black text-3xl md:text-5xl text-gray-900 dark:text-white uppercase tracking-tight">
            Minha Conta
          </h1>
          <button onClick={handleLogout} className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 border-2 border-red-200 dark:border-red-800 transition-colors">
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* ── Sidebar ── */}
          <aside className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)] overflow-hidden">
              {/* Avatar */}
              <div className="p-6 border-b-2 border-gray-100 dark:border-gray-800 text-center">
                <div className="w-20 h-20 bg-yellow-500 border-2 border-gray-900 flex items-center justify-center text-3xl font-black text-gray-900 mx-auto mb-3">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <h2 className="font-display font-black text-gray-900 dark:text-white text-lg uppercase">{user.name}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
              </div>

              {/* Nav */}
              <nav className="p-2">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold uppercase tracking-wide transition-all border-l-4 ${
                      activeTab === tab.id
                        ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10 text-yellow-600 dark:text-yellow-500'
                        : 'border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300'
                    }`}
                  >
                    <tab.icon className="w-4 h-4 flex-shrink-0" />
                    {tab.label}
                    {tab.id === 'orders' && orders.length > 0 && (
                      <span className="ml-auto bg-yellow-500 text-gray-900 text-xs font-black w-5 h-5 flex items-center justify-center border border-gray-900">
                        {orders.length}
                      </span>
                    )}
                  </button>
                ))}
                <button
                  onClick={handleLogout}
                  className="md:hidden w-full flex items-center gap-3 px-4 py-3 text-sm font-bold uppercase text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 border-l-4 border-transparent mt-2 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </button>
              </nav>
            </div>
          </aside>

          {/* ── Content ── */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >

                {/* ── PROFILE TAB ── */}
                {activeTab === 'profile' && (
                  <div className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)] p-6 md:p-8">
                    <h3 className="font-display font-black text-2xl text-gray-900 dark:text-white uppercase mb-6 pb-4 border-b-2 border-gray-100 dark:border-gray-800">
                      Dados Pessoais
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1.5">Nome Completo</label>
                        <input type="text" defaultValue={user.name} className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1.5">Email</label>
                        <input type="email" defaultValue={user.email} disabled className={`${inputClass} opacity-60 cursor-not-allowed`} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1.5">Telefone</label>
                        <input type="tel" placeholder="(00) 00000-0000" className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1.5">CPF</label>
                        <input type="text" placeholder="000.000.000-00" className={inputClass} />
                      </div>
                    </div>
                    <div className="mt-6 pt-5 border-t-2 border-gray-100 dark:border-gray-800">
                      <button
                        onClick={() => showToast('success', 'Dados salvos!', 'Seu perfil foi atualizado.')}
                        className="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold uppercase border-2 border-gray-900 dark:border-white hover:bg-yellow-500 hover:text-gray-900 hover:border-yellow-500 transition-all shadow-[3px_3px_0px_0px_#EAB308] hover:shadow-[1px_1px_0px_0px_#EAB308] hover:translate-x-[2px] hover:translate-y-[2px]"
                      >
                        Salvar Alterações
                      </button>
                    </div>
                  </div>
                )}

                {/* ── ORDERS TAB ── */}
                {activeTab === 'orders' && (
                  <div className="space-y-4">
                    <div className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)] px-6 py-4">
                      <h3 className="font-display font-black text-2xl text-gray-900 dark:text-white uppercase">Minhas Compras</h3>
                    </div>

                    {orders.length === 0 ? (
                      <div className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 p-12 text-center">
                        <ShoppingBag className="w-16 h-16 text-gray-200 dark:text-gray-700 mx-auto mb-4" />
                        <p className="font-display font-black text-2xl text-gray-900 dark:text-white uppercase mb-2">Nenhuma compra</p>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">Você ainda não fez nenhum pedido.</p>
                        <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-500 text-gray-900 font-bold uppercase border-2 border-gray-900 hover:bg-yellow-400 transition-all">
                          Ver Produtos <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    ) : (
                      orders.map(order => {
                        const st = getOrderStatus(order.date, order.status, order.paymentMethod);
                        const Icon = st.icon;
                        const isExpanded = expandedOrder === order.id;

                        return (
                          <div key={order.id} className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 overflow-hidden">
                            {/* Order header */}
                            <button
                              onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                              className="w-full flex flex-wrap items-center gap-4 p-4 md:p-5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left"
                            >
                              <div className="flex-1 min-w-0 grid grid-cols-2 md:grid-cols-4 gap-3">
                                <div>
                                  <p className="text-xs text-gray-400 uppercase font-bold">Pedido</p>
                                  <p className="font-mono font-bold text-gray-900 dark:text-white text-sm">#{order.id}</p>
                                </div>
                                <div>
                                  <p className="text-xs text-gray-400 uppercase font-bold">Data</p>
                                  <p className="font-bold text-gray-900 dark:text-white text-sm">{new Date(order.date).toLocaleDateString('pt-BR')}</p>
                                </div>
                                <div>
                                  <p className="text-xs text-gray-400 uppercase font-bold">Total</p>
                                  <p className="font-mono font-bold text-gray-900 dark:text-white text-sm">{fmt(order.total)}</p>
                                </div>
                                <div>
                                  <p className="text-xs text-gray-400 uppercase font-bold">Status</p>
                                  <div className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-bold border ${st.color}`}>
                                    <Icon className="w-3 h-3" />
                                    {st.label}
                                  </div>
                                </div>
                              </div>
                              {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
                            </button>

                            {/* Order detail */}
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden border-t-2 border-gray-100 dark:border-gray-800"
                                >
                                  <div className="p-4 md:p-5 space-y-4">
                                    {/* Tracking */}
                                    <div className={`flex items-start gap-3 p-3 border ${st.color}`}>
                                      <Truck className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                      <div>
                                        <p className="font-bold text-sm">Rastreamento</p>
                                        <p className="text-sm opacity-80">{st.desc}</p>
                                      </div>
                                    </div>

                                    {/* Address */}
                                    {order.address_street && (
                                      <div className="p-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                                        <p className="text-xs font-bold text-gray-400 uppercase mb-1">Endereço de Entrega</p>
                                        <p className="text-sm text-gray-700 dark:text-gray-300">
                                          {order.address_street}, {order.address_number}{order.address_complement ? ` - ${order.address_complement}` : ''}<br />
                                          {order.address_neighborhood} — {order.address_city}/{order.address_state} — CEP {order.address_cep}
                                        </p>
                                      </div>
                                    )}

                                    {/* Items */}
                                    <div className="space-y-3">
                                      {order.items.map(item => (
                                        <div key={item.id} className="flex gap-3">
                                          <div className="w-14 h-14 flex-shrink-0 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                          </div>
                                          <div className="flex-1">
                                            <p className="font-bold text-sm text-gray-900 dark:text-white uppercase line-clamp-1">{item.name}</p>
                                            <p className="text-xs text-gray-500">Qtd: {item.quantity}</p>
                                          </div>
                                          <span className="font-mono font-bold text-sm text-gray-900 dark:text-white">{fmt(item.price * item.quantity)}</span>
                                        </div>
                                      ))}
                                    </div>

                                    {/* Totals */}
                                    <div className="border-t-2 border-gray-100 dark:border-gray-800 pt-3 space-y-1.5">
                                      {order.shipping !== undefined && (
                                        <div className="flex justify-between text-sm text-gray-500">
                                          <span>Frete</span>
                                          <span>{order.shipping === 0 ? 'Grátis' : fmt(order.shipping)}</span>
                                        </div>
                                      )}
                                      {order.discount !== undefined && order.discount > 0 && (
                                        <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
                                          <span>Desconto</span>
                                          <span>- {fmt(order.discount)}</span>
                                        </div>
                                      )}
                                      <div className="flex justify-between font-black text-gray-900 dark:text-white text-lg pt-1 border-t border-gray-100 dark:border-gray-800">
                                        <span>Total</span>
                                        <span className="font-mono">{fmt(order.total)}</span>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}

                {/* ── ADDRESS TAB ── */}
                {activeTab === 'address' && (
                  <div className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)] p-6 md:p-8">
                    <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-100 dark:border-gray-800">
                      <h3 className="font-display font-black text-2xl text-gray-900 dark:text-white uppercase">Endereços</h3>
                      <button
                        onClick={() => setShowAddressModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold text-sm uppercase border-2 border-gray-900 dark:border-white hover:bg-yellow-500 hover:text-gray-900 hover:border-yellow-500 transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        Novo
                      </button>
                    </div>

                    {addresses.length === 0 ? (
                      <div className="text-center py-10">
                        <MapPin className="w-12 h-12 text-gray-200 dark:text-gray-700 mx-auto mb-3" />
                        <p className="font-bold text-gray-500">Nenhum endereço cadastrado.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {addresses.map(addr => (
                          <div key={addr.id} className="border-2 border-gray-200 dark:border-gray-700 p-4 relative hover:border-gray-400 dark:hover:border-gray-500 transition-colors">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-bold text-gray-900 dark:text-white uppercase">{addr.name}</h4>
                              <button onClick={() => handleRemoveAddress(addr.id)} className="text-gray-300 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400 transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                              {addr.street}, {addr.number}{addr.complement ? ` - ${addr.complement}` : ''}<br />
                              {addr.neighborhood}<br />
                              {addr.city} — {addr.state} — CEP {addr.cep}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ── PAYMENT TAB ── */}
                {activeTab === 'payment' && (
                  <div className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)] p-6 md:p-8">
                    <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-100 dark:border-gray-800">
                      <h3 className="font-display font-black text-2xl text-gray-900 dark:text-white uppercase">Pagamentos</h3>
                      <button
                        onClick={() => setShowPaymentModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold text-sm uppercase border-2 border-gray-900 dark:border-white hover:bg-yellow-500 hover:text-gray-900 hover:border-yellow-500 transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        Novo
                      </button>
                    </div>

                    {paymentMethods.length === 0 ? (
                      <div className="text-center py-10">
                        <CreditCard className="w-12 h-12 text-gray-200 dark:text-gray-700 mx-auto mb-3" />
                        <p className="font-bold text-gray-500">Nenhum cartão cadastrado.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {paymentMethods.map(pm => (
                          <div key={pm.id} className="border-2 border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between hover:border-gray-400 dark:hover:border-gray-500 transition-colors">
                            <div className="flex items-center gap-4">
                              <div className="w-14 h-9 bg-gray-900 dark:bg-gray-700 border border-gray-700 flex items-center justify-center text-white text-xs font-black uppercase">
                                {pm.brand}
                              </div>
                              <div>
                                <p className="font-bold text-gray-900 dark:text-white">•••• •••• •••• {pm.last4}</p>
                                <p className="text-xs text-gray-500">Expira {pm.expiry_month}/{pm.expiry_year}</p>
                              </div>
                            </div>
                            <button onClick={() => handleRemovePayment(pm.id)} className="text-gray-300 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── Address Modal ── */}
      <AnimatePresence>
        {showAddressModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-gray-900 w-full max-w-lg border-2 border-gray-900 dark:border-gray-700 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center px-6 py-4 border-b-2 border-gray-100 dark:border-gray-800">
                <h3 className="font-display font-black text-xl text-gray-900 dark:text-white uppercase">Novo Endereço</h3>
                <button onClick={() => setShowAddressModal(false)}><X className="w-6 h-6 text-gray-500" /></button>
              </div>
              <form onSubmit={handleAddAddress} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Nome do Local *</label>
                  <input required placeholder="Ex: Casa, Trabalho" className={inputClass} value={newAddress.name || ''} onChange={e => setNewAddress({ ...newAddress, name: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">CEP *</label>
                    <input required placeholder="00000-000" className={inputClass} value={newAddress.cep || ''} onChange={e => setNewAddress({ ...newAddress, cep: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">UF *</label>
                    <input required placeholder="SP" maxLength={2} className={`${inputClass} uppercase`} value={newAddress.state || ''} onChange={e => setNewAddress({ ...newAddress, state: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Cidade *</label>
                  <input required className={inputClass} value={newAddress.city || ''} onChange={e => setNewAddress({ ...newAddress, city: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Bairro *</label>
                  <input required className={inputClass} value={newAddress.neighborhood || ''} onChange={e => setNewAddress({ ...newAddress, neighborhood: e.target.value })} />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Rua *</label>
                    <input required className={inputClass} value={newAddress.street || ''} onChange={e => setNewAddress({ ...newAddress, street: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Número *</label>
                    <input required className={inputClass} value={newAddress.number || ''} onChange={e => setNewAddress({ ...newAddress, number: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Complemento</label>
                  <input placeholder="Apto, bloco..." className={inputClass} value={newAddress.complement || ''} onChange={e => setNewAddress({ ...newAddress, complement: e.target.value })} />
                </div>
                <button type="submit" className="w-full py-4 bg-yellow-500 text-gray-900 font-black uppercase border-2 border-gray-900 hover:bg-yellow-400 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px]">
                  Salvar Endereço
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Payment Modal ── */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-gray-900 w-full max-w-md border-2 border-gray-900 dark:border-gray-700 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex justify-between items-center px-6 py-4 border-b-2 border-gray-100 dark:border-gray-800">
                <h3 className="font-display font-black text-xl text-gray-900 dark:text-white uppercase">Novo Cartão</h3>
                <button onClick={() => setShowPaymentModal(false)}><X className="w-6 h-6 text-gray-500" /></button>
              </div>
              <form onSubmit={handleAddCard} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Nome no Cartão *</label>
                  <input required placeholder="Como impresso no cartão" className={inputClass} value={newCard.holderName} onChange={e => setNewCard({ ...newCard, holderName: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Número *</label>
                  <input required placeholder="0000 0000 0000 0000" className={inputClass} inputMode="numeric" value={newCard.number} onChange={e => setNewCard({ ...newCard, number: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Validade *</label>
                    <input required placeholder="MM/AA" className={inputClass} value={newCard.expiry} onChange={e => setNewCard({ ...newCard, expiry: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">CVV *</label>
                    <input required placeholder="123" className={inputClass} inputMode="numeric" value={newCard.cvv} onChange={e => setNewCard({ ...newCard, cvv: e.target.value })} />
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-yellow-500 text-gray-900 font-black uppercase border-2 border-gray-900 hover:bg-yellow-400 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px]">
                  Salvar Cartão
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
