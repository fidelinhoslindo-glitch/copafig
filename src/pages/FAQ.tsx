import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, MessageCircle, ShoppingBag, Truck, CreditCard, Package, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Marquee } from '../components/Marquee';

interface FAQItem {
  q: string;
  a: string;
}

interface FAQSection {
  icon: React.ElementType;
  title: string;
  color: string;
  items: FAQItem[];
}

const FAQ_SECTIONS: FAQSection[] = [
  {
    icon: ShoppingBag,
    title: 'Pedidos',
    color: 'bg-yellow-500',
    items: [
      {
        q: 'Como faço um pedido?',
        a: 'É simples! Navegue pela nossa loja, adicione os produtos ao carrinho e finalize a compra. Você precisa ter uma conta cadastrada para concluir o pedido. Aceitamos cartão de crédito e PIX.',
      },
      {
        q: 'Posso cancelar meu pedido?',
        a: 'Pedidos podem ser cancelados somente antes do processamento do pagamento. Uma vez confirmado o pagamento, o pedido entra em separação imediatamente e não pode mais ser cancelado. Por isso, revise seu carrinho com atenção antes de finalizar.',
      },
      {
        q: 'Como acompanho meu pedido?',
        a: 'Após a confirmação, acesse "Minha Conta > Minhas Compras" para acompanhar o status em tempo real. Você também receberá atualizações por e-mail conforme o pedido avança.',
      },
      {
        q: 'Posso comprar sem cadastro?',
        a: 'Não. O cadastro é obrigatório para garantir a rastreabilidade do pedido, a segurança da transação e o histórico de compras. O processo leva menos de 1 minuto.',
      },
    ],
  },
  {
    icon: Truck,
    title: 'Entrega',
    color: 'bg-blue-500',
    items: [
      {
        q: 'Quais são os prazos de entrega?',
        a: 'Os prazos variam por modalidade: Correios (7–10 dias úteis), Sedex (3–5 dias úteis) e Loggi (15–20 dias corridos). Compras acima de R$150 têm frete grátis automaticamente.',
      },
      {
        q: 'Entregam para todo o Brasil?',
        a: 'Sim! Entregamos para todos os estados brasileiros. O frete é calculado automaticamente pelo CEP no checkout.',
      },
      {
        q: 'O que acontece se meu pedido não chegar?',
        a: 'Caso o prazo expire sem entrega, entre em contato pelo nosso canal de suporte com o número do pedido. Investigaremos junto à transportadora. Pedidos perdidos em trânsito são de responsabilidade da transportadora escolhida no momento da compra.',
      },
      {
        q: 'Os produtos chegam protegidos?',
        a: 'Todos os itens são embalados com plástico bolha e caixa reforçada para garantir que cheguem em perfeito estado. Álbuns e coleções especiais recebem embalagem rígida extra.',
      },
    ],
  },
  {
    icon: CreditCard,
    title: 'Pagamento',
    color: 'bg-green-500',
    items: [
      {
        q: 'Quais formas de pagamento aceitam?',
        a: 'Aceitamos cartão de crédito (até 3x sem juros) e PIX com aprovação imediata. Não trabalhamos com boleto bancário, débito online ou transferência.',
      },
      {
        q: 'O pagamento é seguro?',
        a: 'Sim. Todos os pagamentos são processados com criptografia SSL. Não armazenamos dados de cartão em nossos servidores — tudo é gerenciado por gateway certificado PCI DSS.',
      },
      {
        q: 'O PIX expira?',
        a: 'Sim. O QR Code PIX gerado no checkout tem validade de 1 hora. Após esse prazo, o pedido é automaticamente cancelado e você precisará refazê-lo.',
      },
    ],
  },
  {
    icon: Package,
    title: 'Produtos',
    color: 'bg-purple-500',
    items: [
      {
        q: 'Os produtos são originais?',
        a: 'Sim, 100%. Trabalhamos exclusivamente com fornecedores oficiais Panini para a Copa do Mundo 2026. Todos os produtos possuem certificação de autenticidade.',
      },
      {
        q: 'Os pacotes de figurinhas têm garantia de figurinhas raras?',
        a: 'Não garantimos figurinhas específicas em pacotes avulsos — a distribuição é aleatória pela Panini. Para aumentar suas chances, recomendamos os kits com maior volume de pacotes.',
      },
      {
        q: 'Tenho estoque disponível de todas as figurinhas?',
        a: 'Nosso estoque é atualizado periodicamente. Quando um produto aparece como "Esgotado", não temos previsão de reposição imediata. Recomendamos acompanhar a loja regularmente.',
      },
    ],
  },
  {
    icon: AlertTriangle,
    title: 'Trocas e Reembolsos',
    color: 'bg-red-500',
    items: [
      {
        q: 'Vocês aceitam trocas de produtos?',
        a: 'Não realizamos trocas de produtos. Todos os produtos de colecionismo são vendidos no estado em que se encontram, e a natureza aleatória das figurinhas e a singularidade de cada item tornam inviável qualquer política de troca. Verifique cuidadosamente as descrições e imagens antes de finalizar sua compra.',
      },
      {
        q: 'É possível solicitar reembolso?',
        a: 'Não oferecemos reembolso em nenhuma hipótese após a confirmação do pagamento. Isso inclui insatisfação com o conteúdo de pacotes, arrependimento de compra e demora na entrega. Ao finalizar o pedido, o cliente declara estar ciente e de acordo com esta política.',
      },
      {
        q: 'E se o produto chegar danificado?',
        a: 'Em caso de produto com dano comprovado causado pelo transporte (com fotos do pacote lacrado e do item), avaliaremos individualmente em até 5 dias úteis. Esta é a única exceção à nossa política. Danos causados após a abertura ou manuseio do produto não são cobertos.',
      },
      {
        q: 'O Código de Defesa do Consumidor não garante direito à troca?',
        a: 'Sim, o CDC garante o direito de arrependimento em até 7 dias para compras online. Dentro desse prazo, o produto deve ser devolvido lacrado e nas condições originais, e o frete de retorno é por conta do cliente. Após 7 dias, nenhuma troca ou reembolso será processado.',
      },
    ],
  },
];

const AccordionItem = ({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) => (
  <div className={`border-b-2 border-gray-100 dark:border-gray-800 last:border-0 transition-colors ${isOpen ? 'bg-yellow-50 dark:bg-yellow-900/10' : ''}`}>
    <button
      onClick={onToggle}
      className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left hover:bg-yellow-50 dark:hover:bg-yellow-900/10 transition-colors"
    >
      <span className={`font-bold text-sm md:text-base uppercase tracking-wide leading-snug ${isOpen ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
        {item.q}
      </span>
      <span className={`flex-shrink-0 w-6 h-6 border-2 flex items-center justify-center transition-colors ${isOpen ? 'border-yellow-500 bg-yellow-500 text-gray-900' : 'border-gray-300 dark:border-gray-600 text-gray-500'}`}>
        {isOpen ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
      </span>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <p className="px-5 pb-5 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            {item.a}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export const FAQ = () => {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredSections = activeSection
    ? FAQ_SECTIONS.filter(s => s.title === activeSection)
    : FAQ_SECTIONS;

  const totalQuestions = FAQ_SECTIONS.reduce((acc, s) => acc + s.items.length, 0);

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">

      {/* Hero */}
      <section className="bg-gray-900 border-b-4 border-yellow-500 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-1.5 font-mono text-xs font-black uppercase tracking-widest border-2 border-yellow-400 mb-6">
              <MessageCircle className="w-3.5 h-3.5" />
              {totalQuestions} perguntas respondidas
            </div>
            <h1 className="font-display font-black text-white leading-none uppercase mb-4"
              style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
              Perguntas<br />
              <span className="text-yellow-500">Frequentes</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Tudo que você precisa saber sobre pedidos, entrega, pagamento e nossa política.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-yellow-500 border-b-2 border-gray-900 py-2.5 overflow-hidden">
        <Marquee speed={25}>
          {['PEDIDOS', 'ENTREGA', 'PAGAMENTO', 'PRODUTOS', 'POLÍTICA', 'SUPORTE'].map((t, i) => (
            <React.Fragment key={i}>
              <span className="font-display font-black text-xl text-gray-900 uppercase mx-6">{t}</span>
              <span className="text-gray-900/30 mx-2">✦</span>
            </React.Fragment>
          ))}
        </Marquee>
      </div>

      {/* Category Filter */}
      <div className="sticky top-16 z-30 bg-white dark:bg-gray-950 border-b-2 border-gray-200 dark:border-gray-800 py-3 px-4">
        <div className="max-w-4xl mx-auto flex gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveSection(null)}
            className={`px-4 py-2 text-xs font-black uppercase border-2 border-gray-900 dark:border-gray-700 transition-all whitespace-nowrap flex-shrink-0 ${
              !activeSection
                ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 translate-x-[-2px] translate-y-[-2px] shadow-[4px_4px_0px_0px_#EAB308]'
                : 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            Todas
          </button>
          {FAQ_SECTIONS.map(section => (
            <button
              key={section.title}
              onClick={() => setActiveSection(activeSection === section.title ? null : section.title)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-black uppercase border-2 border-gray-900 dark:border-gray-700 transition-all whitespace-nowrap flex-shrink-0 ${
                activeSection === section.title
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 translate-x-[-2px] translate-y-[-2px] shadow-[4px_4px_0px_0px_#EAB308]'
                  : 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <section.icon className="w-3.5 h-3.5" />
              {section.title}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Content */}
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        {filteredSections.map((section, si) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: si * 0.07 }}
          >
            {/* Section Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-9 h-9 ${section.color} border-2 border-gray-900 flex items-center justify-center flex-shrink-0`}>
                <section.icon className="w-4 h-4 text-white" style={{ filter: 'drop-shadow(0 1px 0 rgba(0,0,0,0.3))' }} />
              </div>
              <h2 className="font-display font-black text-2xl text-gray-900 dark:text-white uppercase">
                {section.title}
              </h2>
              <span className="font-mono text-xs font-bold text-gray-400 border border-gray-200 dark:border-gray-700 px-1.5 py-0.5">
                {section.items.length}
              </span>
            </div>

            {/* Accordion */}
            <div className="border-2 border-gray-900 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)] overflow-hidden bg-white dark:bg-gray-900">
              {section.items.map((item, ii) => (
                <AccordionItem
                  key={ii}
                  item={item}
                  isOpen={!!openItems[`${si}-${ii}`]}
                  onToggle={() => toggle(`${si}-${ii}`)}
                />
              ))}
            </div>
          </motion.div>
        ))}

        {/* Still need help? */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-900 border-2 border-gray-900 p-8 text-center shadow-[6px_6px_0px_0px_#EAB308]"
        >
          <MessageCircle className="w-10 h-10 text-yellow-500 mx-auto mb-4" />
          <h3 className="font-display font-black text-white text-2xl uppercase mb-2">
            Ainda tem dúvidas?
          </h3>
          <p className="text-gray-400 mb-6 text-sm">
            Não encontrou o que procurava? Nossa equipe responde em até 24h úteis.
          </p>
          <a
            href="mailto:contato@copafig.com.br"
            className="inline-flex items-center gap-2 px-8 py-3 bg-yellow-500 text-gray-900 font-black uppercase border-2 border-yellow-400 hover:bg-white hover:border-white transition-all shadow-[3px_3px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]"
          >
            <MessageCircle className="w-4 h-4" />
            contato@copafig.com.br
          </a>
        </motion.div>
      </div>
    </div>
  );
};
