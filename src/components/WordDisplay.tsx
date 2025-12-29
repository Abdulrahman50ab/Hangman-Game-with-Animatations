import React from 'react';

interface WordDisplayProps {
  word: string;
  guessedLetters: string[];
}

export default function WordDisplay({ word, guessedLetters }: WordDisplayProps) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold text-white dark:text-white mb-6">Word to Guess:</h2>
      <div className="flex flex-wrap justify-center gap-2 md:gap-4">
        {word.split('').map((letter, index) => (
          <div
            key={index}
            className={`w-12 h-12 md:w-16 md:h-16 border-b-4 border-white/50 dark:border-white/40 flex items-center justify-center text-2xl md:text-3xl font-bold transition-all duration-300 ${
              guessedLetters.includes(letter)
                ? 'text-white dark:text-white transform scale-110 animate-pulse'
                : 'text-transparent'
            }`}
          >
            {guessedLetters.includes(letter) ? letter.toUpperCase() : ''}
          </div>
        ))}
      </div>
    </div>
  );
}