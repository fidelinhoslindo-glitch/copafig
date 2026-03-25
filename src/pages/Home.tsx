import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Truck, Zap, Trophy, Flame, Clock, Package, Lock, Tag, ChevronRight, AlertTriangle } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Marquee } from '../components/Marquee';
import { Leaderboard } from '../components/Leaderboard';
import { Link } from 'react-router-dom';

const STATS = [
  { value: '2M+', label: 'Figurinhas Vendidas' },
  { value: '98%', label: 'Satisfação' },
  { value: '48h', label: 'Entrega Média' },
  { value: '100%', label: 'Oficial FIFA' },
];

// Launch date: April 15, 2026
const LAUNCH_DATE = new Date('2026-04-15T00:00:00');

function useCountdown(target: Date) {
  const calc = () => {
    const diff = Math.max(0, target.getTime() - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const t = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(t);
  }, []);
  return time;
}

const CountUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="relative w-16 h-16 md:w-20 md:h-20 bg-gray-900 border-2 border-yellow-500 flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="font-display font-black text-2xl md:text-3xl text-white absolute"
        >
          {String(value).padStart(2, '0')}
        </motion.span>
      </AnimatePresence>
    </div>
    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-yellow-500 mt-1.5">{label}</span>
  </div>
);

const PreLaunchBanner = () => {
  const time = useCountdown(LAUNCH_DATE);
  const ALBUM_IMAGES = [
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?q=80&w=800&auto=format&fit=crop',
  ];
  const [activeImg, setActiveImg] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActiveImg(i => (i + 1) % ALBUM_IMAGES.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative bg-gray-950 overflow-hidden border-b-4 border-yellow-500">
      {/* Animated bg grid */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'linear-gradient(rgba(234,179,8,1) 1px, transparent 1px), linear-gradient(90deg, rgba(234,179,8,1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Diagonal yellow stripe accent */}
      <div className="absolute -right-32 top-0 bottom-0 w-[500px] bg-yellow-500 opacity-5 skew-x-[-12deg]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="flex items-center gap-3 mb-6 flex-wrap">
              <div className="inline-flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-1.5 font-mono text-xs font-black uppercase tracking-widest border-2 border-yellow-400 animate-pulse">
                <span className="w-1.5 h-1.5 bg-gray-900 rounded-full" />
                Pré-Lançamento Exclusivo
              </div>
              <div className="inline-flex items-center gap-1.5 bg-green-500 text-white px-3 py-1.5 font-mono text-xs font-black uppercase border-2 border-green-400">
                <Tag className="w-3 h-3" />
                Preço de Pré-venda
              </div>
            </div>

            <h2
              className="font-display font-black text-white uppercase leading-[0.88] mb-6"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            >
              O MAIOR<br />
              ÁLBUM DA<br />
              <span className="text-yellow-500 italic">HISTÓRIA.</span>
            </h2>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-4 max-w-lg">
              O álbum oficial Panini da <strong className="text-white">Copa do Mundo 2026</strong> — 112 páginas, 980 figurinhas, 48 seleções.
              Compre agora no <strong className="text-yellow-400">preço especial de pré-venda</strong> e garanta o seu antes do lançamento oficial.
            </p>

            {/* Warning box */}
            <div className="flex items-start gap-3 bg-yellow-500/10 border-l-4 border-yellow-500 px-4 py-3 mb-8">
              <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
              <p className="text-yellow-200 text-sm font-medium leading-snug">
                <strong className="text-yellow-400">Os itens só serão enviados a partir de abril de 2026</strong>, data do lançamento oficial no Brasil. Compre antes e economize — preços sobem no lançamento.
              </p>
            </div>

            {/* Countdown */}
            <div className="mb-8">
              <p className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                Faltam para o lançamento oficial:
              </p>
              <div className="flex items-end gap-3">
                <CountUnit value={time.days} label="Dias" />
                <span className="font-display font-black text-yellow-500 text-3xl mb-4">:</span>
                <CountUnit value={time.hours} label="Horas" />
                <span className="font-display font-black text-yellow-500 text-3xl mb-4">:</span>
                <CountUnit value={time.minutes} label="Min" />
                <span className="font-display font-black text-yellow-500 text-3xl mb-4">:</span>
                <CountUnit value={time.seconds} label="Seg" />
              </div>
            </div>

            {/* Perks */}
            <div className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: Tag, text: 'Até 30% mais barato' },
                { icon: Lock, text: 'Estoque garantido' },
                { icon: Truck, text: 'Frete grátis acima de R$150' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 text-xs font-bold text-gray-300 uppercase tracking-wide">
                  <Icon className="w-3.5 h-3.5 text-yellow-500" />
                  {text}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/products"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-yellow-500 text-gray-900 font-black uppercase text-base border-2 border-yellow-400 hover:bg-white transition-all shadow-[6px_6px_0px_0px_rgba(234,179,8,0.4)] hover:shadow-[2px_2px_0px_0px_rgba(234,179,8,0.4)] hover:translate-x-[4px] hover:translate-y-[4px]"
              >
                Garantir Meu Álbum
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/build-kit"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white font-bold uppercase text-base border-2 border-white/20 hover:border-yellow-500 hover:text-yellow-400 transition-all"
              >
                <Package className="w-4 h-4" />
                Ver Kits
              </Link>
            </div>
          </motion.div>

          {/* RIGHT: Album image showcase */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative aspect-[4/3] border-2 border-yellow-500 shadow-[12px_12px_0px_0px_rgba(234,179,8,0.3)] overflow-hidden">
              <AnimatePresence mode="crossfade">
                <motion.img
                  key={activeImg}
                  src={ALBUM_IMAGES[activeImg]}
                  alt="Álbum Copa 2026"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Album label overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-mono text-xs font-bold text-yellow-400 uppercase tracking-widest">Panini • Oficial FIFA</p>
                    <p className="font-display font-black text-white text-2xl uppercase leading-tight">Copa do Mundo<br />2026™</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-xs line-through font-mono">R$ 89,90</p>
                    <p className="font-mono font-black text-yellow-400 text-2xl">R$ 62,90</p>
                    <p className="text-green-400 text-xs font-bold">PRÉ-VENDA</p>
                  </div>
                </div>
              </div>

              {/* NOVO badge */}
              <div className="absolute top-4 left-4 bg-yellow-500 border-2 border-gray-900 px-3 py-1">
                <p className="font-mono font-black text-xs text-gray-900 uppercase">🏆 Maior da História</p>
              </div>
            </div>

            {/* Dot indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {ALBUM_IMAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`h-1.5 transition-all border border-yellow-500/50 ${i === activeImg ? 'w-8 bg-yellow-500' : 'w-3 bg-gray-700'}`}
                />
              ))}
            </div>

            {/* Floating specs */}
            <div className="absolute -right-4 top-6 bg-white border-2 border-gray-900 px-4 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <p className="font-display font-black text-gray-900 text-xl leading-none">980</p>
              <p className="font-mono text-xs text-gray-500 font-bold uppercase">Figurinhas</p>
            </div>
            <div className="absolute -left-4 bottom-16 bg-gray-900 border-2 border-yellow-500 px-4 py-3 shadow-[4px_4px_0px_0px_rgba(234,179,8,0.5)]">
              <p className="font-display font-black text-white text-xl leading-none">112</p>
              <p className="font-mono text-xs text-yellow-500 font-bold uppercase">Páginas</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="bg-yellow-500 border-t-2 border-yellow-400 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {['48 Seleções pela 1ª vez', '7 figurinhas por pacote', 'Lançamento: Abril 2026', 'Compre antes — economize até 30%'].map((item, i) => (
            <span key={i} className="font-mono font-black text-xs text-gray-900 uppercase tracking-wider flex items-center gap-2">
              {i > 0 && <span className="text-gray-900/30 hidden md:inline">✦</span>}
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen overflow-x-hidden transition-colors duration-300">
      
      {/* Announcement Bar */}
      <div className="bg-gray-900 dark:bg-black text-white py-2 font-mono text-xs font-bold uppercase tracking-widest border-b border-gray-800">
        <Marquee speed={40}>
          <span className="flex items-center gap-2">
            <Flame className="w-3 h-3 text-yellow-500" />
            <span>Frete Grátis acima de R$ 150</span>
          </span>
          <span className="text-yellow-500 mx-4">★</span>
          <span className="text-yellow-400">🔥 PRÉ-LANÇAMENTO — Compre antes e economize até 30%</span>
          <span className="text-yellow-500 mx-4">★</span>
          <span className="flex items-center gap-2">
            <Clock className="w-3 h-3 text-yellow-500" />
            <span>Entrega em até 48h para capitais</span>
          </span>
          <span className="text-yellow-500 mx-4">★</span>
          <span>Figurinhas Raras em Estoque Limitado</span>
          <span className="text-yellow-500 mx-4">★</span>
        </Marquee>
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[92vh] grid grid-cols-1 lg:grid-cols-12 overflow-hidden border-b-2 border-gray-900 dark:border-gray-800">
        
        {/* Left Panel */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="lg:col-span-7 flex flex-col justify-center px-8 md:px-16 py-20 relative z-10 bg-white dark:bg-gray-950"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-8 w-fit"
          >
            <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest border-2 border-gray-900">
              <span className="w-1.5 h-1.5 bg-gray-900 rounded-full animate-pulse" />
              Copa 2026 — Disponível Agora
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="font-display font-black leading-[0.82] tracking-tight text-gray-900 dark:text-white uppercase mb-8"
            style={{ fontSize: 'clamp(4.5rem, 11vw, 9.5rem)' }}
          >
            COLE<br />
            <span className="text-yellow-500 italic">CIONE</span><br />
            A EMOÇÃO
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-md mb-10 leading-relaxed"
          >
            O álbum mais aguardado do século chegou. 
            Figurinhas holográficas, edições raras e muito mais.
            Complete sua coleção antes do apito final.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-3 mb-16"
          >
            <Link
              to="/products"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white bg-gray-900 dark:bg-white dark:text-gray-900 border-2 border-gray-900 dark:border-white hover:bg-yellow-500 hover:text-gray-900 hover:border-yellow-500 dark:hover:bg-yellow-500 dark:hover:border-yellow-500 transition-all shadow-[4px_4px_0px_0px_#EAB308] hover:shadow-[2px_2px_0px_0px_#EAB308] hover:translate-x-[2px] hover:translate-y-[2px] uppercase tracking-wide"
            >
              Ver Produtos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/build-kit"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-gray-900 dark:text-white bg-transparent border-2 border-gray-300 dark:border-gray-700 hover:border-gray-900 dark:hover:border-white transition-all uppercase tracking-wide"
            >
              <Package className="w-4 h-4" />
              Monte seu Kit
            </Link>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t-2 border-gray-100 dark:border-gray-800 pt-8"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display font-black text-3xl text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Image Panel */}
        <div className="lg:col-span-5 relative bg-gray-100 dark:bg-gray-900 border-l-2 border-gray-900 dark:border-gray-800 overflow-hidden min-h-[50vh] lg:min-h-0">
          <motion.div style={{ y: heroY }} className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?q=80&w=1200&auto=format&fit=crop"
              alt="Copa do Mundo Figurinhas"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="absolute top-8 right-8 bg-yellow-500 border-2 border-gray-900 p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="font-mono text-xs font-bold text-gray-900 uppercase">Edição</div>
            <div className="font-display font-black text-2xl text-gray-900 leading-tight">LIMITADA</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="absolute bottom-6 left-6 right-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-3">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white font-mono text-sm font-bold">Em estoque</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Players Marquee */}
      <PreLaunchBanner />

      <div className="bg-yellow-500 border-b-2 border-gray-900 dark:border-gray-800 py-4 overflow-hidden">
        <Marquee speed={35} direction="right">
          {['NEYMAR JR', 'MBAPPÉ', 'VINICIUS JR', 'HAALAND', 'BELLINGHAM', 'MESSI', 'RODRI', 'SALAH', 'PEDRI', 'LAMINE YAMAL'].map((name, i) => (
            <React.Fragment key={name}>
              <span className="font-display font-black text-3xl text-gray-900 uppercase tracking-tight mx-6">{name}</span>
              {i % 2 === 0 && <span className="text-gray-900/40 text-3xl font-display mx-2">✦</span>}
            </React.Fragment>
          ))}
        </Marquee>
      </div>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-600 dark:text-yellow-500 mb-2">Por que escolher a COPAFIG?</p>
            <h2 className="font-display font-black text-5xl md:text-6xl text-gray-900 dark:text-white uppercase">Vantagens<br/>Exclusivas</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: '100% Oficial', desc: 'Produtos licenciados pela FIFA. Autenticidade garantida com certificado em cada compra.', offset: '', iconBg: 'bg-yellow-500', iconColor: 'text-gray-900' },
              { icon: Zap, title: 'Entrega Flash', desc: 'Receba em até 48h nas capitais. Frete grátis para compras acima de R$ 150.', offset: 'md:-mt-8', iconBg: 'bg-gray-900 dark:bg-white', iconColor: 'text-white dark:text-gray-900' },
              { icon: Trophy, title: 'Coleção Premium', desc: 'Figurinhas holográficas, capa dura com relevo e acabamento de luxo no álbum.', offset: '', iconBg: 'bg-yellow-500', iconColor: 'text-gray-900' },
            ].map((feat) => (
              <div
                key={feat.title}
                className={`p-8 border-2 border-gray-900 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.08)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.08)] transition-all cursor-default ${feat.offset}`}
              >
                <div className={`w-14 h-14 ${feat.iconBg} border-2 border-gray-900 dark:border-gray-700 flex items-center justify-center mb-6`}>
                  <feat.icon className={`w-7 h-7 ${feat.iconColor}`} />
                </div>
                <h3 className="font-display font-black text-3xl mb-3 text-gray-900 dark:text-white uppercase">{feat.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900 border-y-2 border-gray-900 dark:border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-600 dark:text-yellow-500 mb-2">Chegando agora</p>
              <h2 className="font-display font-black text-5xl md:text-6xl text-gray-900 dark:text-white uppercase leading-none">
                Drops<br/>Recentes
              </h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 font-bold text-gray-900 dark:text-white border-b-2 border-gray-900 dark:border-white pb-1 hover:text-yellow-600 dark:hover:text-yellow-500 hover:border-yellow-600 dark:hover:border-yellow-500 transition-colors"
            >
              Ver todos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <Leaderboard />

      {/* CTA / Newsletter */}
      <section className="relative bg-gray-900 dark:bg-black overflow-hidden py-28 px-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-yellow-500 rounded-full opacity-5 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-yellow-500 rounded-full opacity-5 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, white 40px, white 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, white 40px, white 41px)'
          }} />
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-500 mb-4">Não perca nenhum lançamento</p>
            <h2 className="font-display font-black text-white uppercase leading-none mb-6" style={{ fontSize: 'clamp(3.5rem, 10vw, 7rem)' }}>
              PRONTO<br/>
              <span className="text-yellow-500 italic">PRO JOGO?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Estoque limitado. Procura mundial. Cadastre-se e seja o primeiro a saber dos novos drops.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto border-2 border-white/20 focus-within:border-yellow-500 transition-colors">
              <input
                type="email"
                placeholder="SEU@EMAIL.COM"
                className="flex-1 px-5 py-4 bg-white/5 text-white placeholder-gray-600 focus:outline-none font-mono text-sm uppercase"
              />
              <button className="px-6 py-4 bg-yellow-500 text-gray-900 font-display font-black text-lg uppercase tracking-tight hover:bg-yellow-400 transition-colors whitespace-nowrap">
                Inscrever
              </button>
            </div>
            
            <p className="text-gray-600 text-xs font-mono mt-4 uppercase tracking-wider">Sem spam. Apenas drops exclusivos.</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
