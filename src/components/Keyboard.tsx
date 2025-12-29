import React from 'react';

interface KeyboardProps {
  onGuess: (letter: string) => void;
  guessedLetters: string[];
  correctGuesses: string[];
  wrongGuesses: string[];
  disabled: boolean;
}

const KEYBOARD_LAYOUT = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm']
];

export default function Keyboard({ 
  onGuess, 
  guessedLetters, 
  correctGuesses, 
  wrongGuesses, 
  disabled 
}: KeyboardProps) {
  const getKeyStatus = (letter: string) => {
    if (correctGuesses.includes(letter)) return 'correct';
    if (wrongGuesses.includes(letter)) return 'wrong';
    if (guessedLetters.includes(letter)) return 'used';
    return 'available';
  };

  const getKeyStyles = (status: string) => {
    const baseStyles = "px-3 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95";
    
    switch (status) {
      case 'correct':
        return `${baseStyles} bg-green-500 text-white shadow-lg`;
      case 'wrong':
        return `${baseStyles} bg-red-500 text-white shadow-lg`;
      case 'used':
        return `${baseStyles} bg-gray-500 dark:bg-gray-600 text-white shadow-lg cursor-not-allowed`;
      default:
        return `${baseStyles} bg-white/20 dark:bg-white/10 hover:bg-white/30 dark:hover:bg-white/20 text-white shadow-lg cursor-pointer`;
    }
  };

  return (
    <div className="space-y-2">
      <h3 className="text-white dark:text-white font-semibold mb-4">Virtual Keyboard:</h3>
      {KEYBOARD_LAYOUT.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1 md:gap-2">
          {row.map(letter => {
            const status = getKeyStatus(letter);
            const isDisabled = disabled || guessedLetters.includes(letter);
            
            return (
              <button
                key={letter}
                onClick={() => !isDisabled && onGuess(letter)}
                disabled={isDisabled}
                className={getKeyStyles(status)}
              >
                {letter.toUpperCase()}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}