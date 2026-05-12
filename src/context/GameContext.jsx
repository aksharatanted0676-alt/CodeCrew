import React, { createContext, useContext, useState, useEffect } from 'react';
import { challenges } from '../data/challenges';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }) => {
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('game_progress');
    return saved ? JSON.parse(saved) : {
      xp: 0,
      level: 1,
      unlockedRooms: {
        python: ['py-1'],
        javascript: ['js-1'],
        java: ['java-1'],
        cpp: ['cpp-1'],
        html: ['html-1'],
        c: ['c-1'],
        kotlin: ['kotlin-1'],
        go: ['go-1']
      },
      completedRooms: {
        python: [],
        javascript: [],
        java: [],
        cpp: [],
        html: [],
        c: [],
        kotlin: [],
        go: []
      },
      streak: 0,
      lastActive: null,
      soundEnabled: true
    };
  });

  useEffect(() => {
    localStorage.setItem('game_progress', JSON.stringify(progress));
  }, [progress]);

  const completeRoom = (language, roomId, xpReward) => {
    setProgress(prev => {
      const languageChallenges = challenges[language] || [];
      const currentChallenge = languageChallenges.find(c => c.id === roomId);
      
      if (!currentChallenge) return prev;

      // Avoid double completion
      if (prev.completedRooms[language].includes(roomId)) return prev;

      const newCompleted = [...prev.completedRooms[language], roomId];
      const newUnlocked = [...prev.unlockedRooms[language]];

      // Unlock next rooms based on connections
      if (currentChallenge.connections) {
        currentChallenge.connections.forEach(nextId => {
          if (!newUnlocked.includes(nextId)) {
            newUnlocked.push(nextId);
          }
        });
      }

      const totalXp = prev.xp + xpReward;
      const newLevel = Math.floor(totalXp / 1000) + 1;

      return {
        ...prev,
        xp: totalXp,
        level: newLevel,
        completedRooms: {
          ...prev.completedRooms,
          [language]: newCompleted
        },
        unlockedRooms: {
          ...prev.unlockedRooms,
          [language]: newUnlocked
        },
        lastActive: new Date().toISOString()
      };
    });
  };

  const addXP = (amount) => {
    setProgress(prev => {
      const totalXp = prev.xp + amount;
      const newLevel = Math.floor(totalXp / 1000) + 1;
      return { ...prev, xp: totalXp, level: newLevel };
    });
  };

  const incrementStreak = () => {
    setProgress(prev => {
      const today = new Date().toDateString();
      const lastDate = prev.lastDailyDate;
      
      // Already completed today
      if (lastDate === today) return prev;
      
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const wasYesterday = lastDate === yesterday.toDateString();
      
      return {
        ...prev,
        streak: wasYesterday || !lastDate ? prev.streak + 1 : 1,
        lastDailyDate: today
      };
    });
  };

  const toggleSound = () => {
    setProgress(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const playSound = (type) => {
    if (!progress.soundEnabled) return;
    const sounds = {
      click: '/sounds/click.wav',
      success: '/sounds/correct.wav',
      failure: '/sounds/wrong.wav',
      unlock: '/sounds/daily.wav'
    };
    const audio = new Audio(sounds[type]);
    audio.play().catch(e => console.log('Sound play blocked'));
  };

  return (
    <GameContext.Provider value={{ progress, completeRoom, addXP, incrementStreak, toggleSound, playSound }}>
      {children}
    </GameContext.Provider>
  );
};
