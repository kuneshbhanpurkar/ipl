import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Leaderboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('allTime');

  // Mock Data
  const leaderboardData = [
    { rank: 1, name: "MS Dhoni Fan", points: 15420, accuracy: 92, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dhoni' },
    { rank: 2, name: "King Kohli", points: 14800, accuracy: 89, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kohli' },
    { rank: 3, name: "Hitman Sharma", points: 13500, accuracy: 85, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rohit' },
    { rank: 4, name: "Cricket Nerd", points: 12100, accuracy: 88, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nerd' },
    { rank: 5, name: "Stats Guru", points: 11050, accuracy: 81, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=guru' },
  ];

  return (
    <div className="flex-1 py-12 flex flex-col items-center max-w-4xl mx-auto w-full">
      <div className="w-full flex items-center mb-8 relative">
        <button 
          onClick={() => navigate('/')}
          className="absolute left-0 p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-4xl md:text-5xl font-bold text-center w-full text-glow bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center gap-4">
          <Trophy className="w-10 h-10 text-yellow-500" />
          Global Leaderboard
        </h1>
      </div>

      <div className="glass-card w-full rounded-3xl overflow-hidden flex flex-col">
        {/* Tabs */}
        <div className="flex border-b border-white/10">
          {['thisWeek', 'thisMonth', 'allTime'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 text-center font-bold text-lg capitalize transition-colors
                ${activeTab === tab ? 'bg-white/10 text-ipl-accent border-b-2 border-ipl-accent' : 'text-gray-400 hover:bg-white/5'}
              `}
            >
              {tab.replace(/([A-Z])/g, ' $1').trim()}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="p-6">
          <div className="grid grid-cols-12 text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 px-4">
            <div className="col-span-2 md:col-span-1 text-center">Rank</div>
            <div className="col-span-6 md:col-span-5">Player</div>
            <div className="col-span-4 md:col-span-3 text-right">Points</div>
            <div className="hidden md:block col-span-3 text-right">Accuracy</div>
          </div>

          <div className="flex flex-col gap-3">
            {leaderboardData.map((player, index) => (
              <motion.div
                key={player.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`grid grid-cols-12 items-center p-4 rounded-2xl border
                  ${player.rank === 1 ? 'bg-yellow-500/10 border-yellow-500/30' : 
                    player.rank === 2 ? 'bg-gray-300/10 border-gray-300/30' : 
                    player.rank === 3 ? 'bg-amber-700/10 border-amber-700/30' : 
                    'bg-white/5 border-white/5'}
                `}
              >
                <div className="col-span-2 md:col-span-1 flex justify-center">
                  {player.rank === 1 ? <Trophy className="w-8 h-8 text-yellow-500" /> :
                   player.rank === 2 ? <Medal className="w-8 h-8 text-gray-300" /> :
                   player.rank === 3 ? <Award className="w-8 h-8 text-amber-700" /> :
                   <span className="text-xl font-bold text-gray-400">#{player.rank}</span>}
                </div>
                
                <div className="col-span-6 md:col-span-5 flex items-center gap-4">
                  <img src={player.avatar} alt="avatar" className="w-12 h-12 rounded-full border-2 border-white/10" />
                  <span className="font-bold text-lg truncate">{player.name}</span>
                </div>
                
                <div className="col-span-4 md:col-span-3 text-right font-mono text-xl font-bold text-ipl-accent text-glow">
                  {player.points.toLocaleString()}
                </div>
                
                <div className="hidden md:block col-span-3 text-right font-medium text-gray-300">
                  {player.accuracy}%
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
