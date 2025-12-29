import React from 'react';
import { Trophy, X, RefreshCw } from 'lucide-react';

interface GameOverModalProps {
  isOpen: boolean;
  gameStatus: 'won' | 'lost' | 'playing';
  word: string;
  onPlayAgain: () => void;
  onClose: () => void;
}

export default function GameOverModal({ 
  isOpen, 
  gameStatus, 
  word, 
  onPlayAgain, 
  onClose 
}: GameOverModalProps) {
  if (!isOpen) return null;

  const isWon = gameStatus === 'won';

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full mx-4 overflow-hidden transform animate-scale-in">
        <div className={`p-6 text-center ${isWon ? 'bg-green-500' : 'bg-red-500'}`}>
          <div className="text-6xl mb-4">
            {isWon ? '🎉' : '💀'}
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            {isWon ? 'Congratulations!' : 'Game Over!'}
          </h2>
          <p className="text-white/90">
            {isWon ? 'You guessed the word!' : 'Better luck next time!'}
          </p>
        </div>
        
        <div className="p-6">
          <div className="text-center mb-6">
            <p className="text-gray-600 dark:text-gray-300 mb-2">The word was:</p>
            <p className="text-3xl font-bold text-gray-800 dark:text-white capitalize">{word}</p>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={onPlayAgain}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors duration-200"
            >
              <RefreshCw size={20} />
              Play Again
            </button>
            
            <button
              onClick={onClose}
              className="px-4 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 rounded-lg transition-colors duration-200"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}