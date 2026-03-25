import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Zap, Globe2, Users, ShieldCheck, Truck, Star, ArrowRight, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Marquee } from '../components/Marquee';

const STATS = [
  { value: '50K+', label: 'Colecionadores', icon: Users },
  { value: '2026', label: 'Copa do Mundo', icon: Trophy },
  { value: '100%', label: 'Autêntico', icon: ShieldCheck },
  { value: '48h', label: 'Entrega Expressa', icon: Truck },
];

const TEAM = [
  { name: 'Rafael Souza', role: 'Fundador & CEO', emoji: '⚽' },
  { name: 'Camila Torres', role: 'Curadoria de Produtos', emoji: '🏆' },
  { name: 'Diego Melo', role: 'Experiência do Usuário', emoji: '🎯' },
  { name: 'Letícia Park', role: 'Comunidade & Suporte', emoji: '🌟' },
];

const CounterCard = ({ value, label, icon: Icon }: typeof STATS[0]) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-900 border-2 border-gray-900 dark:border-gray-700 p-8 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.05)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
    >
      <div className="w-12 h-12 bg-yellow-500 border-2 border-gray-900 flex items-center justify-center mx-auto mb-4">
        <Icon className="w-6 h-6 text-gray-900" />
      </div>
      <p className="font-display font-black text-5xl text-gray-900 dark:text-white mb-1">{value}</p>
      <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{label}</p>
    </motion.div>
  );
};

export const About = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">

      {/* ── HERO ── */}
      <section className="relative bg-gray-900 dark:bg-black border-b-4 border-yellow-500 overflow-hidden min-h-[70vh] flex items-center">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }} />

        {/* Big number bg */}
        <div className="absolute right-0 bottom-0 font-display font-black text-white/5 leading-none select-none pointer-events-none" style={{ fontSize: 'clamp(12rem, 30vw, 22rem)' }}>
          2026
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-1.5 font-mono text-xs font-black uppercase tracking-widest border-2 border-yellow-400 mb-8">
              <span className="w-1.5 h-1.5 bg-gray-900 rounded-full animate-pulse" />
              Desde 2014 • Copa do Mundo 2026
            </div>

            <h1 className="font-display font-black text-white leading-none mb-6 uppercase"
              style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}>
              A loja oficial<br />
              <span className="text-yellow-500">da sua</span><br />
              coleção.
            </h1>

            <p className="text-gray-300 text-xl max-w-xl leading-relaxed mb-10">
              Nascemos da paixão pelo futebol e pela nostalgia de completar um álbum. Hoje somos a maior plataforma de colecionáveis da Copa do Brasil.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-3 px-8 py-4 bg-yellow-500 text-gray-900 font-black uppercase border-2 border-yellow-400 hover:bg-white transition-all shadow-[6px_6px_0px_0px_rgba(234,179,8,0.5)] hover:shadow-[2px_2px_0px_0px_rgba(234,179,8,0.5)] hover:translate-x-[4px] hover:translate-y-[4px]"
            >
              Ver Coleção 2026
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="bg-yellow-500 border-b-2 border-gray-900 py-3 overflow-hidden">
        <Marquee speed={30}>
          {['FIFA WORLD CUP 2026', 'BRASIL', 'FIGURINHAS OFICIAIS', 'PANINI', 'COLEÇÃO COMPLETA', 'EDIÇÃO LIMITADA'].map((t, i) => (
            <React.Fragment key={i}>
              <span className="font-display font-black text-2xl text-gray-900 uppercase mx-6">{t}</span>
              <span className="text-gray-900/30 text-2xl mx-2">✦</span>
            </React.Fragment>
          ))}
        </Marquee>
      </div>

      {/* ── STATS ── */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900 border-b-2 border-gray-900 dark:border-gray-700">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {STATS.map(stat => <CounterCard key={stat.label} {...stat} />)}
          </div>
        </div>
      </section>

      {/* ── HISTÓRIA ── */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block bg-yellow-500 border-2 border-gray-900 px-3 py-1 font-mono text-xs font-black uppercase tracking-widest mb-6">
              Nossa História
            </div>
            <h2 className="font-display font-black text-gray-900 dark:text-white leading-none uppercase mb-8"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Do WhatsApp<br />
              <span className="text-yellow-500">ao Brasil inteiro.</span>
            </h2>
            <div className="space-y-5 text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                Em 2014, durante a Copa no Brasil, um grupo de amigos criou um grupo no WhatsApp pra trocar figurinhas repetidas. A ideia era simples: nenhum álbum deveria ficar incompleto.
              </p>
              <p>
                O grupo cresceu, virou comunidade, virou loja. Hoje somos a maior plataforma especializada em colecionáveis de futebol do país — com estoque oficial Panini, entrega expressa e mais de 50 mil colecionadores ativos.
              </p>
              <p>
                Para a Copa 2026 (EUA, Canadá e México), preparamos a maior coleção da nossa história. Álbuns em edição especial, pacotes exclusivos, kits família e muito mais.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute top-6 left-6 w-full h-full bg-yellow-500 border-2 border-gray-900 z-0" />
            <img
              src="https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=1200&auto=format&fit=crop"
              alt="Colecionadores"
              className="relative z-10 w-full h-80 object-cover border-2 border-gray-900 dark:border-gray-700 grayscale hover:grayscale-0 transition-all duration-700 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            />
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 z-20 bg-gray-900 text-white border-2 border-yellow-500 px-5 py-3">
              <p className="font-display font-black text-2xl leading-none">2026</p>
              <p className="text-yellow-500 font-bold text-xs uppercase">Copa do Mundo</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PILARES ── */}
      <section className="bg-gray-900 dark:bg-black border-y-2 border-gray-900 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-black text-white text-5xl md:text-7xl uppercase leading-none">
              O que nos<br /><span className="text-yellow-500">move.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: 'Velocidade', desc: 'Pedido feito, pedido entregue. Despacho em até 24h com rastreamento em tempo real para todo o Brasil.', color: 'bg-yellow-500' },
              { icon: ShieldCheck, title: 'Autenticidade', desc: 'Todos os produtos são 100% originais com certificado Panini. Garantia total ou seu dinheiro de volta.', color: 'bg-green-500' },
              { icon: Globe2, title: 'Copa 2026', desc: 'A maior Copa da história, em 3 países. Estamos preparados com a coleção mais completa do mercado.', color: 'bg-blue-500' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border-2 border-gray-700 p-8 hover:border-yellow-500 transition-all group"
              >
                <div className={`w-12 h-12 ${item.color} border-2 border-white flex items-center justify-center mb-6`}>
                  <item.icon className="w-6 h-6 text-gray-900" />
                </div>
                <h3 className="font-display font-black text-2xl text-white uppercase mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIME ── */}
      <section className="py-24 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-yellow-500 border-2 border-gray-900 px-3 py-1 font-mono text-xs font-black uppercase tracking-widest mb-4">
              Time COPAFIG
            </div>
            <h2 className="font-display font-black text-gray-900 dark:text-white text-4xl md:text-6xl uppercase leading-none">
              Feito por<br /><span className="text-yellow-500">fãs, para fãs.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border-2 border-gray-200 dark:border-gray-800 p-6 text-center hover:border-yellow-500 dark:hover:border-yellow-500 transition-all group"
              >
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 border-2 border-gray-900 dark:border-gray-600 flex items-center justify-center text-3xl mx-auto mb-4 group-hover:bg-yellow-500 transition-colors">
                  {member.emoji}
                </div>
                <p className="font-display font-black text-gray-900 dark:text-white uppercase text-sm">{member.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="bg-yellow-500 border-t-4 border-gray-900 py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-6 gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-gray-900 text-gray-900" />
            ))}
          </div>
          <h2 className="font-display font-black text-gray-900 text-5xl md:text-7xl uppercase leading-none mb-6">
            Pronto pra<br />completar?
          </h2>
          <p className="text-gray-900/70 text-xl mb-10 leading-relaxed">
            Mais de 50 mil colecionadores já começaram. Sua coleção 2026 está esperando.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-gray-900 text-white font-black uppercase border-2 border-gray-900 hover:bg-white hover:text-gray-900 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,0.3)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)] hover:translate-x-[4px] hover:translate-y-[4px] text-lg"
            >
              Ver Produtos <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/build-kit"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-transparent text-gray-900 font-black uppercase border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-all text-lg"
            >
              Monte seu Kit
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
