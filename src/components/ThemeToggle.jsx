import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const [isLight, setIsLight] = useState(localStorage.getItem('theme') === 'light');

  useEffect(() => {
    if (isLight) {
      document.body.classList.add('light');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    }
  }, [isLight]);

  return (
    <button onClick={() => setIsLight(!isLight)} className="theme-btn">
      {isLight ? <Sun size={20} color="#ff0000" /> : <Moon size={20} color="#ff0000" />}
    </button>
  );
};

export default ThemeToggle;