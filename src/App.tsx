import React, { useState, useEffect } from 'react';
import HangmanGame from './components/HangmanGame';
import DarkModeToggle from './components/DarkModeToggle';

function App() {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage or default to false
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('darkMode', JSON.stringify(isDark));
    
    // Apply to document
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen">
      <DarkModeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
      <HangmanGame />
    </div>
  );
}

export default App;