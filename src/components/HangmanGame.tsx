import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw, Trophy, X } from 'lucide-react';
import HangmanDrawing from './HangmanDrawing';
import WordDisplay from './WordDisplay';
import Keyboard from './Keyboard';
import GameStats from './GameStats';
import CategorySelector from './CategorySelector';
import GameOverModal from './GameOverModal';

const WORD_CATEGORIES = {
  animals: ['elephant', 'giraffe', 'penguin', 'dolphin', 'butterfly', 'kangaroo', 'octopus', 'flamingo', 'cheetah', 'rhinoceros'],
  countries: ['brazil', 'australia', 'canada', 'germany', 'thailand', 'argentina', 'norway', 'jamaica', 'morocco', 'switzerland'],
  food: ['pizza', 'hamburger', 'spaghetti', 'chocolate', 'sandwich', 'pancakes', 'strawberry', 'avocado', 'croissant', 'mozzarella'],
  technology: ['computer', 'smartphone', 'internet', 'software', 'algorithm', 'database', 'keyboard', 'monitor', 'wireless', 'bluetooth'],
  sports: ['basketball', 'football', 'tennis', 'swimming', 'cycling', 'volleyball', 'baseball', 'badminton', 'wrestling', 'gymnastics']
};

const MAX_WRONG_GUESSES = 6;

export default function HangmanGame() {
  const [currentWord, setCurrentWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [wrongGuesses, setWrongGuesses] = useState<string[]>([]);
  const [correctGuesses, setCorrectGuesses] = useState<string[]>([]);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof WORD_CATEGORIES>('animals');
  const [showModal, setShowModal] = useState(false);
  const [stats, setStats] = useState({ wins: 0, losses: 0, gamesPlayed: 0 });

  const getRandomWord = useCallback((category: keyof typeof WORD_CATEGORIES) => {
    const words = WORD_CATEGORIES[category];
    return words[Math.floor(Math.random() * words.length)].toLowerCase();
  }, []);

  const startNewGame = useCallback(() => {
    const newWord = getRandomWord(selectedCategory);
    setCurrentWord(newWord);
    setGuessedLetters([]);
    setWrongGuesses([]);
    setCorrectGuesses([]);
    setGameStatus('playing');
    setShowModal(false);
  }, [selectedCategory, getRandomWord]);

  const handleGuess = useCallback((letter: string) => {
    if (guessedLetters.includes(letter) || gameStatus !== 'playing') return;

    const newGuessedLetters = [...guessedLetters, letter];
    setGuessedLetters(newGuessedLetters);

    if (currentWord.includes(letter)) {
      setCorrectGuesses(prev => [...prev, letter]);
    } else {
      setWrongGuesses(prev => [...prev, letter]);
    }
  }, [guessedLetters, gameStatus, currentWord]);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    const letter = event.key.toLowerCase();
    if (letter.match(/[a-z]/)) {
      handleGuess(letter);
    }
  }, [handleGuess]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    if (currentWord && correctGuesses.length > 0) {
      const wordLetters = [...new Set(currentWord.split(''))];
      const hasWon = wordLetters.every(letter => correctGuesses.includes(letter));
      
      if (hasWon) {
        setGameStatus('won');
        setStats(prev => ({ 
          wins: prev.wins + 1, 
          losses: prev.losses, 
          gamesPlayed: prev.gamesPlayed + 1 
        }));
        setTimeout(() => setShowModal(true), 1000);
      }
    }
  }, [correctGuesses, currentWord]);

  useEffect(() => {
    if (wrongGuesses.length >= MAX_WRONG_GUESSES) {
      setGameStatus('lost');
      setStats(prev => ({ 
        wins: prev.wins, 
        losses: prev.losses + 1, 
        gamesPlayed: prev.gamesPlayed + 1 
      }));
      setTimeout(() => setShowModal(true), 1000);
    }
  }, [wrongGuesses]);

  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  const handleCategoryChange = (category: keyof typeof WORD_CATEGORIES) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 dark:from-gray-900 dark:via-purple-900 dark:to-violet-900 p-4 transition-all duration-500">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            🎯 Hangman Game
          </h1>
          <p className="text-lg md:text-xl text-white/90 dark:text-white/80 mb-6">
            Guess the word before the hangman is complete!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <CategorySelector 
              categories={Object.keys(WORD_CATEGORIES) as Array<keyof typeof WORD_CATEGORIES>}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
            />
            
            <button
              onClick={startNewGame}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-full font-medium transition-all duration-200 backdrop-blur-md border border-white/30"
            >
              <RefreshCw size={20} />
              New Game
            </button>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <GameStats 
              stats={stats}
              wrongGuesses={wrongGuesses.length}
              maxWrongGuesses={MAX_WRONG_GUESSES}
            />
            
            <div className="mt-6">
              <HangmanDrawing wrongGuessCount={wrongGuesses.length} />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <WordDisplay word={currentWord} guessedLetters={guessedLetters} />
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Guessed Letters:</h3>
                <div className="flex flex-wrap gap-2">
                  {guessedLetters.map(letter => (
                    <span
                      key={letter}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        correctGuesses.includes(letter)
                          ? 'bg-green-500 text-white'
                          : 'bg-red-500 text-white'
                      }`}
                    >
                      {letter.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>

              <Keyboard 
                onGuess={handleGuess}
                guessedLetters={guessedLetters}
                correctGuesses={correctGuesses}
                wrongGuesses={wrongGuesses}
                disabled={gameStatus !== 'playing'}
              />
            </div>
          </div>
        </div>
      </div>

      <GameOverModal
        isOpen={showModal}
        gameStatus={gameStatus}
        word={currentWord}
        onPlayAgain={startNewGame}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}