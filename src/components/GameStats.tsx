import React from 'react';
import { Trophy, Target, AlertCircle } from 'lucide-react';

interface GameStatsProps {
  stats: {
    wins: number;
    losses: number;
    gamesPlayed: number;
  };
  wrongGuesses: number;
  maxWrongGuesses: number;
}

export default function GameStats({ stats, wrongGuesses, maxWrongGuesses }: GameStatsProps) {
  const winRate = stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0;
  const remainingGuesses = maxWrongGuesses - wrongGuesses;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white dark:text-white mb-4">Game Stats</h2>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/10 dark:bg-white/5 rounded-lg p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Trophy className="text-yellow-400 dark:text-yellow-300" size={24} />
          </div>
          <div className="text-2xl font-bold text-white dark:text-white">{stats.wins}</div>
          <div className="text-sm text-white/80 dark:text-white/70">Wins</div>
        </div>
        
        <div className="bg-white/10 dark:bg-white/5 rounded-lg p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Target className="text-blue-400 dark:text-blue-300" size={24} />
          </div>
          <div className="text-2xl font-bold text-white dark:text-white">{winRate}%</div>
          <div className="text-sm text-white/80 dark:text-white/70">Win Rate</div>
        </div>
      </div>

      <div className="bg-white/10 dark:bg-white/5 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white dark:text-white font-medium">Remaining Guesses:</span>
          <div className="flex items-center gap-2">
            <AlertCircle className="text-red-400 dark:text-red-300" size={20} />
            <span className="text-xl font-bold text-white dark:text-white">{remainingGuesses}</span>
          </div>
        </div>
        
        <div className="w-full bg-white/20 dark:bg-white/10 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              remainingGuesses > 3 ? 'bg-green-500' : 
              remainingGuesses > 1 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${(remainingGuesses / maxWrongGuesses) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}