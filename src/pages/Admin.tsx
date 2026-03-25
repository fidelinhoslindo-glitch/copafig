import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Loader2, DollarSign, Lock, AlertCircle, Tag, Plus, Trash2, Power,
  ShoppingBag, Users, TrendingUp, Package, Eye, EyeOff, LogOut,
  CheckCircle2, Clock, Truck, AlertTriangle, RefreshCw, BarChart3,
  Copy, Check, X, ChevronDown, ChevronUp, Search, Filter
} from 'lucide-react';
import { useCouponStore } from '../store/coupons';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth, db } from '../firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';

const ADMIN_EMAIL = 'gufidelis116@gmail.com';

const inputClass = "w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 text-white focus:border-yellow-500 outline-none transition-all text-sm font-mono placeholder-gray-600";

// ── Login Screen ─────────────────────────────────────────────────────────────
const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (email.toLowerCase() !== ADMIN_EMAIL) {
      setError('Acesso negado. Credenciais não autorizadas.');
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLogin();
    } catch (err: any) {
      setError(
        err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password'
          ? 'Email ou senha incorretos.'
          : err.code === 'auth/too-many-requests'
          ? 'Muitas tentativas. Aguarde alguns minutos.'
          : 'Erro de autenticação. Tente novamente.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.035]" style={{
        backgroundImage: 'linear-gradient(rgba(234,179,8,1) 1px, transparent 1px), linear-gradient(90deg, rgba(234,179,8,1) 1px, transparent 1px)',
        backgroundSize: '52px 52px',
      }} />
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500 rounded-full opacity-[0.03] blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500 border-2 border-yellow-300 mb-5 shadow-[0_0_32px_rgba(234,179,8,0.4)]">
            <Lock className="w-7 h-7 text-gray-900" />
          </div>
          <h1 className="font-display font-black text-white text-4xl uppercase tracking-tight leading-none">
            COPA<span className="text-yellow-500">FIG</span>
          </h1>
          <p className="text-gray-600 font-mono text-xs uppercase tracking-widest mt-2">Painel Administrativo</p>
        </div>

        <div className="bg-gray-900 border-2 border-gray-700 shadow-[8px_8px_0px_0px_rgba(234,179,8,0.15)] p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className={inputClass} placeholder="admin@email.com" required autoComplete="email" />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Senha</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)}
                  className={`${inputClass} pr-12`} placeholder="••••••••" required autoComplete="current-password" />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-300 transition-colors">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-2 bg-red-950 border border-red-800 text-red-400 px-4 py-3 text-sm font-medium overflow-hidden">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button type="submit" disabled={loading}
              className="w-full py-4 bg-yellow-500 text-gray-900 font-black uppercase tracking-wide border-2 border-yellow-400 hover:bg-yellow-400 disabled:opacity-50 transition-all shadow-[6px_6px_0px_0px_rgba(234,179,8,0.25)] hover:shadow-[2px_2px_0px_0px_rgba(234,179,8,0.25)] hover:translate-x-[4px] hover:translate-y-[4px] flex items-center justify-center gap-2">
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Autenticando...</> : 'Entrar no Painel'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

// ── Stat Card ─────────────────────────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, sub, accent }: any) => (
  <div className="bg-gray-900 border-2 border-gray-800 p-5 hover:border-gray-600 transition-all group">
    <div className={`w-9 h-9 ${accent} border border-gray-700 flex items-center justify-center mb-4`}>
      <Icon className="w-4 h-4 text-white" />
    </div>
    <p className="font-display font-black text-white text-3xl leading-none mb-1">{value}</p>
    <p className="text-gray-500 text-[11px] font-bold uppercase tracking-wider">{label}</p>
    {sub && <p className="text-gray-700 text-[11px] mt-1 font-mono">{sub}</p>}
  </div>
);

// ── Status badge ──────────────────────────────────────────────────────────────
const STATUS_MAP: Record<string, { label: string; color: string; Icon: any }> = {
  pending:   { label: 'Aguardando',  color: 'text-orange-400 bg-orange-950 border-orange-800',  Icon: Clock },
  paid:      { label: 'Pago',        color: 'text-green-400 bg-green-950 border-green-800',     Icon: CheckCircle2 },
  shipping:  { label: 'Em Trânsito', color: 'text-blue-400 bg-blue-950 border-blue-800',        Icon: Truck },
  delivered: { label: 'Entregue',    color: 'text-purple-400 bg-purple-950 border-purple-800',  Icon: Package },
  cancelled: { label: 'Cancelado',   color: 'text-red-400 bg-red-950 border-red-800',           Icon: X },
};

const StatusBadge = ({ status }: { status: string }) => {
  const s = STATUS_MAP[status] || { label: status, color: 'text-gray-400 bg-gray-800 border-gray-700', Icon: Clock };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[10px] font-black uppercase border ${s.color}`}>
      <s.Icon className="w-3 h-3" /> {s.label}
    </span>
  );
};

// ── Main Panel ────────────────────────────────────────────────────────────────
export const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'coupons' | 'users'>('dashboard');
  const [allOrders, setAllOrders] = useState<any[]>([]);
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState('');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [copied, setCopied] = useState<string | null>(null);

  // Coupon state
  const { coupons, fetchCoupons, addCoupon, removeCoupon, toggleCoupon } = useCouponStore();
  const [newCode, setNewCode] = useState('');
  const [newType, setNewType] = useState<'percentage' | 'free_shipping'>('percentage');
  const [newValue, setNewValue] = useState(10);
  const [couponError, setCouponError]     = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [savingCoupon, setSavingCoupon]   = useState(false);

  const fmt = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0);

  // ── Load all data (admin queries — no user_id filter) ──
  const loadAllData = useCallback(async () => {
    setLoading(true);
    setDataError('');
    try {
      const [ordersSnap, usersSnap] = await Promise.all([
        getDocs(query(collection(db, 'orders'), orderBy('date', 'desc'), limit(200))),
        getDocs(query(collection(db, 'users'), limit(200))),
      ]);
      setAllOrders(ordersSnap.docs.map(d => ({ _id: d.id, ...d.data() })));
      setAllUsers(usersSnap.docs.map(d => ({ _id: d.id, ...d.data() })));
    } catch (err: any) {
      console.error(err);
      setDataError('Erro ao carregar dados. Verifique se as regras do Firestore foram atualizadas.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCoupons();
      loadAllData();
    }
  }, [isAuthenticated]);

  const handleLogout = async () => {
    await signOut(auth);
    setIsAuthenticated(false);
  };

  // ── Create coupon ──
  const handleAddCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    const code = newCode.trim().toUpperCase();
    if (!code) { setCouponError('Código obrigatório.'); return; }
    if (coupons.some(c => c.code === code)) { setCouponError('Já existe um cupom com esse código.'); return; }
    if (newType === 'percentage' && (newValue < 1 || newValue > 100)) { setCouponError('Desconto deve ser entre 1% e 100%.'); return; }

    setSavingCoupon(true);
    try {
      await addCoupon({ code, type: newType, value: newType === 'free_shipping' ? 0 : newValue });
      setCouponSuccess(`✓ Cupom ${code} criado!`);
      setNewCode('');
      setNewValue(10);
      setTimeout(() => setCouponSuccess(''), 4000);
    } catch {
      setCouponError('Erro ao salvar no Firestore. Verifique as regras do banco.');
    } finally {
      setSavingCoupon(false);
    }
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  // ── Derived metrics ──
  const totalRevenue   = allOrders.reduce((s, o) => s + (o.total || 0), 0);
  const paidOrders     = allOrders.filter(o => o.status === 'paid' || o.status === 'delivered' || o.status === 'shipping');
  const pendingOrders  = allOrders.filter(o => o.status === 'pending');
  const activeCoupons  = coupons.filter(c => c.isActive);

  // ── Order filtering ──
  const filteredOrders = allOrders.filter(o => {
    const matchSearch = !orderSearch || o.id?.toLowerCase().includes(orderSearch.toLowerCase());
    const matchStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    return matchSearch && matchStatus;
  });

  if (!isAuthenticated) return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;

  const TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'orders',    label: `Pedidos (${allOrders.length})`, icon: ShoppingBag },
    { id: 'coupons',   label: `Cupons (${coupons.length})`,   icon: Tag },
    { id: 'users',     label: `Usuários (${allUsers.length})`, icon: Users },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* ── Header ── */}
      <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur border-b-2 border-gray-800 px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-display font-black text-xl tracking-tight">
            COPA<span className="text-yellow-500">FIG</span>
            <span className="text-gray-600 font-mono text-xs ml-2 font-normal normal-case">/admin</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 bg-green-950 border border-green-800 px-2 py-1 text-[10px] font-black text-green-400 uppercase">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> Online
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden md:block text-xs font-mono text-gray-600 truncate max-w-[200px]">{ADMIN_EMAIL}</span>
          <button onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 border-2 border-red-900 text-red-500 hover:bg-red-950 font-bold text-xs uppercase transition-all">
            <LogOut className="w-3.5 h-3.5" /> Sair
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ── Tabs ── */}
        <div className="flex gap-1 mb-8 border-b-2 border-gray-800 overflow-x-auto">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 font-bold text-xs uppercase tracking-wider whitespace-nowrap border-t-2 border-x-2 transition-all -mb-[2px] flex-shrink-0 ${
                activeTab === tab.id
                  ? 'border-yellow-500 bg-gray-900 text-yellow-400'
                  : 'border-transparent text-gray-600 hover:text-gray-300 hover:bg-gray-900/40'
              }`}>
              <tab.icon className="w-3.5 h-3.5" />{tab.label}
            </button>
          ))}
        </div>

        {/* ── Error banner ── */}
        {dataError && (
          <div className="flex items-center gap-3 bg-red-950 border-2 border-red-800 text-red-400 px-5 py-4 mb-6 text-sm font-medium">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <div>
              <p className="font-bold">{dataError}</p>
              <p className="text-xs text-red-600 mt-0.5">Faça o deploy do arquivo <code>firestore.rules</code> atualizado no Firebase Console.</p>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════
            DASHBOARD
        ════════════════════════════════════════════════ */}
        {activeTab === 'dashboard' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>

            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard icon={DollarSign} label="Receita Total"     value={fmt(totalRevenue)}      sub={`${paidOrders.length} pedidos pagos`}   accent="bg-green-700" />
              <StatCard icon={ShoppingBag} label="Total de Pedidos" value={allOrders.length}        sub={`${pendingOrders.length} aguardando`}    accent="bg-blue-700" />
              <StatCard icon={Users}       label="Usuários"          value={allUsers.length}         sub="cadastrados"                            accent="bg-purple-700" />
              <StatCard icon={Tag}         label="Cupons Ativos"     value={activeCoupons.length}    sub={`${coupons.length} total`}               accent="bg-yellow-600" />
            </div>

            {/* Recent orders */}
            <div className="bg-gray-900 border-2 border-gray-800 mb-6">
              <div className="flex items-center justify-between px-6 py-4 border-b-2 border-gray-800">
                <h2 className="font-display font-black text-lg uppercase flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-yellow-500" /> Últimos Pedidos
                </h2>
                <button onClick={() => setActiveTab('orders')}
                  className="text-yellow-500 hover:text-yellow-400 font-bold text-xs uppercase tracking-wider transition-colors">
                  Ver todos →
                </button>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-16 gap-3 text-gray-600">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="font-mono text-sm">Carregando...</span>
                </div>
              ) : allOrders.length === 0 ? (
                <div className="text-center py-16 text-gray-700">
                  <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p className="font-bold uppercase text-sm">Nenhum pedido ainda.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-800/60">
                  {allOrders.slice(0, 6).map(order => (
                    <div key={order._id}
                      className="flex items-center justify-between px-6 py-4 hover:bg-gray-800/30 transition-colors">
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="font-mono text-xs text-gray-500">#{(order.id || order._id).slice(-8)}</span>
                        <span className="text-xs text-gray-600">{new Date(order.date).toLocaleDateString('pt-BR')}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-mono font-bold text-white text-sm">{fmt(order.total)}</span>
                        <StatusBadge status={order.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Coupon quick view */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-900 border-2 border-gray-800 p-5">
                <h3 className="font-display font-black text-base uppercase mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-yellow-500" /> Cupons Ativos
                </h3>
                {activeCoupons.length === 0 ? (
                  <p className="text-gray-600 text-xs font-mono">Nenhum cupom ativo.</p>
                ) : (
                  <div className="space-y-2">
                    {activeCoupons.slice(0, 4).map(c => (
                      <div key={c.id} className="flex items-center justify-between">
                        <span className="font-mono font-black text-sm text-white tracking-wider">{c.code}</span>
                        <span className="text-xs font-bold text-green-400">
                          {c.type === 'free_shipping' ? 'Frete Grátis' : `${c.value}% OFF`}
                        </span>
                      </div>
                    ))}
                    {activeCoupons.length > 4 && (
                      <button onClick={() => setActiveTab('coupons')}
                        className="text-yellow-500 text-xs font-bold hover:text-yellow-400 transition-colors">
                        +{activeCoupons.length - 4} mais →
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="bg-gray-900 border-2 border-gray-800 p-5">
                <h3 className="font-display font-black text-base uppercase mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-400" /> Últimos Usuários
                </h3>
                {allUsers.length === 0 ? (
                  <p className="text-gray-600 text-xs font-mono">Nenhum usuário ainda.</p>
                ) : (
                  <div className="space-y-2">
                    {allUsers.slice(0, 4).map(u => (
                      <div key={u._id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-6 h-6 bg-yellow-500 border border-gray-700 flex items-center justify-center text-gray-900 font-black text-xs flex-shrink-0">
                            {(u.name || '?').charAt(0).toUpperCase()}
                          </div>
                          <span className="text-sm font-bold text-white truncate">{u.name || 'Sem nome'}</span>
                        </div>
                        <span className="text-xs text-gray-600 font-mono truncate ml-2 max-w-[120px]">{u.email}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button onClick={loadAllData} disabled={loading}
              className="flex items-center gap-2 px-5 py-3 border-2 border-gray-700 text-gray-500 hover:border-yellow-500 hover:text-yellow-400 font-bold text-xs uppercase transition-all disabled:opacity-40">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Atualizar Dados
            </button>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════
            ORDERS
        ════════════════════════════════════════════════ */}
        {activeTab === 'orders' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-5">
              <div className="relative flex-1 min-w-[180px] max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input type="text" placeholder="Buscar por ID..." value={orderSearch}
                  onChange={e => setOrderSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-900 border-2 border-gray-700 text-white text-sm font-mono focus:border-yellow-500 outline-none" />
              </div>
              <div className="relative">
                <select value={orderStatusFilter} onChange={e => setOrderStatusFilter(e.target.value)}
                  className="pl-3 pr-8 py-2.5 bg-gray-900 border-2 border-gray-700 text-white text-sm font-mono focus:border-yellow-500 outline-none appearance-none cursor-pointer">
                  <option value="all">Todos os Status</option>
                  <option value="pending">Aguardando</option>
                  <option value="paid">Pago</option>
                  <option value="shipping">Em Trânsito</option>
                  <option value="delivered">Entregue</option>
                  <option value="cancelled">Cancelado</option>
                </select>
                <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-600 pointer-events-none" />
              </div>
              <div className="flex items-center gap-2 ml-auto text-xs font-mono text-gray-600">
                <span>{filteredOrders.length} pedido{filteredOrders.length !== 1 ? 's' : ''}</span>
                <span>•</span>
                <span className="text-green-400">{fmt(filteredOrders.reduce((s, o) => s + (o.total || 0), 0))}</span>
              </div>
            </div>

            <div className="bg-gray-900 border-2 border-gray-800">
              {loading ? (
                <div className="flex items-center justify-center py-20 gap-3 text-gray-600">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="font-mono text-sm">Carregando pedidos...</span>
                </div>
              ) : filteredOrders.length === 0 ? (
                <div className="text-center py-20 text-gray-700">
                  <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p className="font-bold uppercase text-sm">Nenhum pedido encontrado.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-800/60">
                  {filteredOrders.map(order => {
                    const isExp = expandedOrder === order._id;
                    return (
                      <div key={order._id}>
                        <button onClick={() => setExpandedOrder(isExp ? null : order._id)}
                          className="w-full flex items-center gap-4 px-6 py-4 hover:bg-gray-800/40 transition-colors text-left">
                          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3 min-w-0 text-left">
                            <div>
                              <p className="text-[9px] text-gray-600 uppercase font-bold tracking-widest mb-0.5">Pedido</p>
                              <p className="font-mono font-bold text-xs text-gray-300">#{(order.id || order._id).slice(-10)}</p>
                            </div>
                            <div>
                              <p className="text-[9px] text-gray-600 uppercase font-bold tracking-widest mb-0.5">Data</p>
                              <p className="text-xs text-gray-400">{new Date(order.date).toLocaleDateString('pt-BR')}</p>
                            </div>
                            <div>
                              <p className="text-[9px] text-gray-600 uppercase font-bold tracking-widest mb-0.5">Total</p>
                              <p className="font-mono font-bold text-sm text-white">{fmt(order.total)}</p>
                            </div>
                            <div>
                              <p className="text-[9px] text-gray-600 uppercase font-bold tracking-widest mb-0.5">Status</p>
                              <StatusBadge status={order.status} />
                            </div>
                          </div>
                          <div className="flex-shrink-0 text-gray-600">
                            {isExp ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </button>

                        <AnimatePresence>
                          {isExp && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
                              className="overflow-hidden border-t border-gray-800 bg-black/30">
                              <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Items */}
                                <div>
                                  <p className="text-[9px] text-gray-600 uppercase font-bold tracking-widest mb-3">Itens</p>
                                  <div className="space-y-3">
                                    {(order.items || []).map((item: any, i: number) => (
                                      <div key={i} className="flex items-center gap-3">
                                        <img src={item.image} alt={item.name}
                                          className="w-10 h-10 object-cover border border-gray-800 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                          <p className="text-xs font-bold text-white uppercase line-clamp-1">{item.name}</p>
                                          <p className="text-[10px] text-gray-600 font-mono">Qtd: {item.quantity}</p>
                                        </div>
                                        <span className="font-mono text-sm font-bold text-white flex-shrink-0">{fmt(item.price * item.quantity)}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Details */}
                                <div className="space-y-4">
                                  {order.address_street && (
                                    <div>
                                      <p className="text-[9px] text-gray-600 uppercase font-bold tracking-widest mb-1">Endereço de Entrega</p>
                                      <p className="text-xs text-gray-400 leading-relaxed">
                                        {order.address_street}, {order.address_number}
                                        {order.address_complement ? ` - ${order.address_complement}` : ''}<br />
                                        {order.address_neighborhood} — {order.address_city}/{order.address_state}<br />
                                        CEP {order.address_cep}
                                      </p>
                                    </div>
                                  )}
                                  <div>
                                    <p className="text-[9px] text-gray-600 uppercase font-bold tracking-widest mb-1">Pagamento</p>
                                    <p className="text-xs text-gray-400 font-mono uppercase">
                                      {order.paymentMethod === 'pix' ? '⚡ PIX' : '💳 Cartão de Crédito'}
                                    </p>
                                  </div>
                                  <div className="bg-gray-900 border border-gray-800 p-3 space-y-1.5">
                                    {order.shipping !== undefined && (
                                      <div className="flex justify-between text-xs text-gray-500">
                                        <span>Frete</span>
                                        <span className="font-mono">{order.shipping === 0 ? 'Grátis' : fmt(order.shipping)}</span>
                                      </div>
                                    )}
                                    {order.discount > 0 && (
                                      <div className="flex justify-between text-xs text-green-400">
                                        <span>Desconto (cupom)</span>
                                        <span className="font-mono">- {fmt(order.discount)}</span>
                                      </div>
                                    )}
                                    <div className="flex justify-between text-sm font-black text-white border-t border-gray-800 pt-1.5">
                                      <span>Total</span>
                                      <span className="font-mono">{fmt(order.total)}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════
            COUPONS
        ════════════════════════════════════════════════ */}
        {activeTab === 'coupons' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-5 gap-6">

            {/* Create form */}
            <div className="lg:col-span-2 bg-gray-900 border-2 border-gray-800 p-6">
              <h2 className="font-display font-black text-xl uppercase mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-yellow-500" /> Criar Cupom
              </h2>
              <form onSubmit={handleAddCoupon} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Código *</label>
                  <input type="text" value={newCode} onChange={e => setNewCode(e.target.value.toUpperCase())}
                    className={inputClass} placeholder="EX: COPA20" required />
                  <p className="text-[10px] text-gray-700 mt-1 font-mono">Apenas letras maiúsculas e números.</p>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Tipo *</label>
                  <select value={newType} onChange={e => setNewType(e.target.value as any)} className={inputClass}>
                    <option value="percentage">Porcentagem (%)</option>
                    <option value="free_shipping">Frete Grátis</option>
                  </select>
                </div>
                {newType === 'percentage' && (
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">
                      Desconto: <span className="text-yellow-400">{newValue}%</span>
                    </label>
                    <input type="range" min={1} max={80} value={newValue}
                      onChange={e => setNewValue(Number(e.target.value))}
                      className="w-full accent-yellow-500 mb-2" />
                    <input type="number" value={newValue} onChange={e => setNewValue(Number(e.target.value))}
                      min={1} max={100} className={`${inputClass} mt-1`} required />
                  </div>
                )}

                <AnimatePresence>
                  {couponError && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-2 bg-red-950 border border-red-800 text-red-400 px-3 py-2.5 text-xs font-medium">
                      <X className="w-3 h-3 flex-shrink-0" /> {couponError}
                    </motion.div>
                  )}
                  {couponSuccess && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-2 bg-green-950 border border-green-800 text-green-400 px-3 py-2.5 text-xs font-bold">
                      <CheckCircle2 className="w-3 h-3 flex-shrink-0" /> {couponSuccess}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button type="submit" disabled={savingCoupon}
                  className="w-full py-3 bg-yellow-500 text-gray-900 font-black uppercase text-sm border-2 border-yellow-400 hover:bg-yellow-400 disabled:opacity-60 transition-all shadow-[4px_4px_0px_0px_rgba(234,179,8,0.25)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] flex items-center justify-center gap-2">
                  {savingCoupon ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                  {savingCoupon ? 'Salvando...' : 'Adicionar Cupom'}
                </button>
              </form>
            </div>

            {/* Coupons list */}
            <div className="lg:col-span-3 bg-gray-900 border-2 border-gray-800">
              <div className="px-6 py-4 border-b-2 border-gray-800 flex items-center justify-between">
                <h2 className="font-display font-black text-xl uppercase">
                  Cupons <span className="text-yellow-500">({coupons.length})</span>
                </h2>
                <div className="flex gap-3 text-xs font-mono">
                  <span className="text-green-400 font-bold">{activeCoupons.length} ativos</span>
                  <span className="text-gray-600">{coupons.filter(c => !c.isActive).length} inativos</span>
                </div>
              </div>

              {coupons.length === 0 ? (
                <div className="text-center py-16 text-gray-700">
                  <Tag className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p className="font-bold uppercase text-sm">Nenhum cupom criado.</p>
                  <p className="text-xs font-mono mt-1">Use o formulário ao lado para criar.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-800/60">
                  {coupons.map(coupon => (
                    <div key={coupon.id}
                      className={`flex items-center justify-between px-6 py-4 transition-colors ${
                        coupon.isActive ? 'hover:bg-gray-800/30' : 'opacity-40 hover:opacity-60'
                      }`}>
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${coupon.isActive ? 'bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.7)]' : 'bg-gray-700'}`} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono font-black text-white text-sm tracking-widest">{coupon.code}</span>
                            <span className={`text-[9px] font-black px-2 py-0.5 border uppercase ${
                              coupon.type === 'free_shipping'
                                ? 'bg-blue-950 border-blue-800 text-blue-400'
                                : 'bg-green-950 border-green-800 text-green-400'
                            }`}>
                              {coupon.type === 'free_shipping' ? '🚚 Frete Grátis' : `${coupon.value}% OFF`}
                            </span>
                          </div>
                          {coupon.usedBy && coupon.usedBy.length > 0 && (
                            <p className="text-[10px] text-gray-700 font-mono mt-0.5">
                              Usado {coupon.usedBy.length}x
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5 flex-shrink-0">
                        <button onClick={() => copyCode(coupon.code)}
                          title="Copiar código"
                          className="p-2 text-gray-600 hover:text-yellow-400 transition-colors">
                          {copied === coupon.code
                            ? <Check className="w-4 h-4 text-green-400" />
                            : <Copy className="w-4 h-4" />}
                        </button>
                        <button onClick={() => toggleCoupon(coupon.id, coupon.isActive)}
                          title={coupon.isActive ? 'Desativar' : 'Ativar'}
                          className={`p-2 transition-colors ${coupon.isActive ? 'text-green-500 hover:text-red-400' : 'text-gray-700 hover:text-green-400'}`}>
                          <Power className="w-4 h-4" />
                        </button>
                        <button onClick={() => removeCoupon(coupon.id)}
                          title="Excluir cupom"
                          className="p-2 text-gray-700 hover:text-red-400 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════════
            USERS
        ════════════════════════════════════════════════ */}
        {activeTab === 'users' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="bg-gray-900 border-2 border-gray-800">
              <div className="px-6 py-4 border-b-2 border-gray-800">
                <h2 className="font-display font-black text-xl uppercase">
                  Usuários Cadastrados <span className="text-yellow-500">({allUsers.length})</span>
                </h2>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-20 gap-3 text-gray-600">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="font-mono text-sm">Carregando usuários...</span>
                </div>
              ) : allUsers.length === 0 ? (
                <div className="text-center py-20 text-gray-700">
                  <Users className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p className="font-bold uppercase text-sm">Nenhum usuário cadastrado.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-800/60">
                  {allUsers.map((user, i) => {
                    const userOrders = allOrders.filter(o => o.user_id === user._id);
                    const userRevenue = userOrders.reduce((s, o) => s + (o.total || 0), 0);
                    return (
                      <div key={user._id}
                        className="flex items-center justify-between px-6 py-4 hover:bg-gray-800/30 transition-colors gap-4">
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-10 h-10 bg-yellow-500 border-2 border-gray-700 flex items-center justify-center text-gray-900 font-black text-sm flex-shrink-0">
                            {(user.name || '?').charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-white text-sm uppercase leading-tight">{user.name || 'Sem nome'}</p>
                            <p className="text-xs text-gray-600 font-mono truncate">{user.email}</p>
                            {user.createdAt && (
                              <p className="text-[10px] text-gray-700 font-mono">
                                Cadastro: {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-6 flex-shrink-0 text-right">
                          <div>
                            <p className="font-mono font-black text-white text-sm">{userOrders.length}</p>
                            <p className="text-[10px] text-gray-600 uppercase font-bold">pedidos</p>
                          </div>
                          <div>
                            <p className="font-mono font-black text-green-400 text-sm">{fmt(userRevenue)}</p>
                            <p className="text-[10px] text-gray-600 uppercase font-bold">gasto</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};
