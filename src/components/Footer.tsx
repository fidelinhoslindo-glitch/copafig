import React from 'react';
import { Logo } from './Logo';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white border-t-2 border-gray-800">
      {/* Top stripe */}
      <div className="bg-yellow-500 py-3 px-8 flex items-center justify-between border-b border-yellow-600">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-gray-900">
          © 2026 COPAFIG — Todos os direitos reservados
        </span>
        <span className="font-mono text-xs text-gray-900/60 hidden md:block">
          Produto Oficial FIFA 2026
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Brand col */}
          <div className="md:col-span-4">
            <div className="mb-5">
              <Logo variant="light" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              Sua loja oficial para colecionar a emoção do maior evento esportivo do mundo.
              Figurinhas, álbuns e muito mais direto pra você.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Youtube, href: '#', label: 'Youtube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-500 hover:border-yellow-500 hover:text-gray-900 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          <div className="md:col-span-2">
            <h4 className="font-display font-black text-lg uppercase tracking-wider mb-5 text-white">Loja</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              {[
                { label: 'Álbuns', to: '/products' },
                { label: 'Figurinhas', to: '/products' },
                { label: 'Kits', to: '/products' },
                { label: 'Monte seu Kit', to: '/build-kit' },
                { label: 'Promoções', to: '/products' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="hover:text-yellow-500 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-black text-lg uppercase tracking-wider mb-5 text-white">Info</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              {[
                { label: 'Sobre Nós', to: '/about' },
                { label: 'Contato', to: '/about' },
                { label: 'FAQ', to: '/faq' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="hover:text-yellow-500 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-black text-lg uppercase tracking-wider mb-5 text-white">Ajuda</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              {['Envio e Entrega', 'Devoluções', 'Trocas', 'Rastrear Pedido'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-yellow-500 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <h4 className="font-display font-black text-lg uppercase tracking-wider mb-5 text-white">Contato</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 text-yellow-500 flex-shrink-0" />
                <a href="mailto:oi@copafig.com.br" className="hover:text-yellow-500 transition-colors">oi@copafig.com.br</a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-yellow-500 flex-shrink-0" />
                <span>(11) 9 9999-9999</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-yellow-500 flex-shrink-0" />
                <span>São Paulo, SP — Brasil</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/5 px-4 sm:px-6 lg:px-8 py-5 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-gray-600 text-xs font-mono uppercase tracking-wider">
          Feito com ❤️ para colecionadores do mundo todo
        </p>
        <div className="flex gap-4 text-gray-600 text-xs font-mono uppercase tracking-wider">
          <a href="#" className="hover:text-gray-400 transition-colors">Privacidade</a>
          <span>·</span>
          <a href="#" className="hover:text-gray-400 transition-colors">Termos</a>
          <span>·</span>
          <a href="#" className="hover:text-gray-400 transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};
