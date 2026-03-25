import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Medal, Crown, Flame } from 'lucide-react';

const FAKE_PLAYERS = [
  { id: 1, name: 'Carlos "O Colecionador"', points: 1540, avatar: 'https://i.pravatar.cc/150?u=1', badge: 'Lenda' },
  { id: 2, name: 'Ana Figurinhas', points: 1280, avatar: 'https://i.pravatar.cc/150?u=2', badge: 'Expert' },
  { id: 3, name: 'Pedro Álbum Cheio', points: 1150, avatar: 'https://i.pravatar.cc/150?u=3', badge: 'Expert' },
  { id: 4, name: 'Mariana Gold', points: 980, avatar: 'https://i.pravatar.cc/150?u=4', badge: 'Pro' },
  { id: 5, name: 'João do Hexa', points: 850, avatar: 'https://i.pravatar.cc/150?u=5', badge: 'Pro' },
  { id: 6, name: 'Lucas Trocador', points: 720, avatar: 'https://i.pravatar.cc/150?u=6', badge: 'Pro' },
  { id: 7, name: 'Bia da Sorte', points: 640, avatar: 'https://i.pravatar.cc/150?u=7', badge: 'Avançado' },
  { id: 8, name: 'Felipe Legend', points: 590, avatar: 'https://i.pravatar.cc/150?u=8', badge: 'Avançado' },
  { id: 9, name: 'Gabi Cromos', points: 450, avatar: 'https://i.pravatar.cc/150?u=9', badge: 'Iniciante' },
  { id: 10, name: 'Rafa Completão', points: 380, avatar: 'https://i.pravatar.cc/150?u=10', badge: 'Iniciante' },
];

const PODIUM_COLORS = [
  { bg: 'bg-yellow-500', text: 'text-gray-900', icon: Crown, shadow: '#EAB308' },
  { bg: 'bg-gray-300 dark:bg-gray-600', text: 'text-gray-900 dark:text-white', icon: Trophy, shadow: '#9CA3AF' },
  { bg: 'bg-amber-700', text: 'text-white', icon: Medal, shadow: '#B45309' },
];

export const Leaderboard: React.FC = () => {
  const topThree = FAKE_PLAYERS.slice(0, 3);
  const rest = FAKE_PLAYERS.slice(3);
  const maxPoints = FAKE_PLAYERS[0].points;

  return (
    <section className="py-20 px-4 bg-white dark:bg-gray-950 border-b-2 border-gray-900 dark:border-gray-800">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-600 dark:text-yellow-500 mb-2">Ranking mensal</p>
          <h2 className="font-display font-black text-5xl md:text-6xl text-gray-900 dark:text-white uppercase mb-4">
            Campeonato de<br/>Colecionadores
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Os maiores compradores do mês ganham prêmios exclusivos!<br/>
            O <span className="font-bold text-yellow-600 dark:text-yellow-500">1º lugar</span> leva um Kit Ultimate completo.
          </p>
        </div>

        {/* Podium */}
        <div className="grid grid-cols-3 gap-4 mb-10 items-end">
          {/* 2nd */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-3">
              <img src={topThree[1].avatar} alt={topThree[1].name} className="w-16 h-16 border-2 border-gray-900 dark:border-gray-600 object-cover" referrerPolicy="no-referrer" />
              <div className="absolute -top-3 -right-3 w-7 h-7 bg-gray-300 dark:bg-gray-600 border-2 border-gray-900 flex items-center justify-center">
                <Trophy className="w-3.5 h-3.5 text-gray-900 dark:text-white" />
              </div>
            </div>
            <div className="text-center mb-2">
              <div className="font-bold text-sm text-gray-900 dark:text-white truncate max-w-[120px]">{topThree[1].name.split(' ')[0]}</div>
              <div className="font-mono text-xs font-bold text-gray-500">{topThree[1].points} pts</div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 border-2 border-gray-900 dark:border-gray-600 h-20 flex items-center justify-center">
              <span className="font-display font-black text-4xl text-gray-400 dark:text-gray-500">2</span>
            </div>
          </motion.div>

          {/* 1st */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-3">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <Crown className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              </div>
              <img src={topThree[0].avatar} alt={topThree[0].name} className="w-20 h-20 border-2 border-yellow-500 object-cover shadow-[0_0_20px_rgba(234,179,8,0.4)]" referrerPolicy="no-referrer" />
            </div>
            <div className="text-center mb-2">
              <div className="font-bold text-sm text-gray-900 dark:text-white truncate max-w-[120px]">{topThree[0].name.split(' ')[0]}</div>
              <div className="font-mono text-sm font-bold text-yellow-600 dark:text-yellow-500">{topThree[0].points} pts</div>
            </div>
            <div className="w-full bg-yellow-500 border-2 border-gray-900 h-32 flex items-center justify-center">
              <span className="font-display font-black text-5xl text-gray-900">1</span>
            </div>
          </motion.div>

          {/* 3rd */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-3">
              <img src={topThree[2].avatar} alt={topThree[2].name} className="w-16 h-16 border-2 border-gray-900 dark:border-gray-600 object-cover" referrerPolicy="no-referrer" />
              <div className="absolute -top-3 -right-3 w-7 h-7 bg-amber-700 border-2 border-gray-900 flex items-center justify-center">
                <Medal className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
            <div className="text-center mb-2">
              <div className="font-bold text-sm text-gray-900 dark:text-white truncate max-w-[120px]">{topThree[2].name.split(' ')[0]}</div>
              <div className="font-mono text-xs font-bold text-gray-500">{topThree[2].points} pts</div>
            </div>
            <div className="w-full bg-amber-700/20 dark:bg-amber-700/30 border-2 border-gray-900 dark:border-gray-600 h-14 flex items-center justify-center">
              <span className="font-display font-black text-3xl text-amber-700 dark:text-amber-600">3</span>
            </div>
          </motion.div>
        </div>

        {/* Rest of leaderboard */}
        <div className="border-2 border-gray-900 dark:border-gray-700 overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.05)]">
          <div className="bg-gray-900 dark:bg-black px-5 py-3 flex justify-between items-center">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-white">Classificação completa</span>
            <span className="flex items-center gap-1.5 text-xs font-mono bg-yellow-500 text-gray-900 px-2 py-1 font-bold">
              <Flame className="w-3 h-3" />
              AO VIVO
            </span>
          </div>

          <div className="divide-y-2 divide-gray-100 dark:divide-gray-800">
            {rest.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
              >
                <div className="w-8 text-center font-display font-black text-xl text-gray-300 dark:text-gray-700">
                  {index + 4}
                </div>
                
                <img
                  src={player.avatar}
                  alt={player.name}
                  className="w-9 h-9 border border-gray-200 dark:border-gray-700 object-cover flex-shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-grow min-w-0">
                  <div className="font-bold text-sm text-gray-900 dark:text-white truncate">{player.name}</div>
                  <div className="text-xs font-mono text-gray-400">{player.badge}</div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Progress bar */}
                  <div className="hidden sm:block w-24 h-1.5 bg-gray-100 dark:bg-gray-800">
                    <div
                      className="h-full bg-yellow-500 transition-all"
                      style={{ width: `${(player.points / maxPoints) * 100}%` }}
                    />
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-sm text-gray-900 dark:text-white">{player.points}</div>
                    <div className="text-xs text-gray-400 font-mono">pts</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="px-5 py-4 bg-gray-50 dark:bg-gray-900 border-t-2 border-gray-100 dark:border-gray-800 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
              * Ranking atualizado a cada compra confirmada. Vencedor anunciado no dia 30.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
