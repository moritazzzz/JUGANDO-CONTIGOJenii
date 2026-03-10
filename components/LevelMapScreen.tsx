import React from 'react';
import { UserProfile, SyllabicLevel, ThemeColor } from '../types';
import { motion } from 'motion/react';

interface LevelMapScreenProps {
  profile: UserProfile;
  onSelectLevel: (level: number) => void;
  onGoBack: () => void;
  theme: { text: string; button: string };
}

const LevelMapScreen: React.FC<LevelMapScreenProps> = ({ profile, onSelectLevel, onGoBack, theme }) => {
  const levels = [
    { id: 1, name: 'Nivel 1', level: SyllabicLevel.PRESILABICO, icon: '🌱' },
    { id: 2, name: 'Nivel 2', level: SyllabicLevel.SILABICO, icon: '🌿' },
    { id: 3, name: 'Nivel 3', level: SyllabicLevel.ALFABETICO, icon: '🌳' },
  ];

  const unlockedLevels = profile.unlockedLevels || [1];
  const currentLevel = profile.level;

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-12">
        <h2 className={`text-4xl font-bold ${theme.text}`}>Tu Mapa de Aventuras</h2>
        <button
          onClick={onGoBack}
          className="text-gray-500 hover:text-sky-500 font-semibold"
        >
          Volver
        </button>
      </div>
      
      <div className="flex flex-col items-center gap-12 relative">
        {/* Path line */}
        <div className="absolute top-0 bottom-0 w-2 bg-sky-200 -z-10" />

        {levels.map((level, index) => {
          const isUnlocked = unlockedLevels.includes(level.id);
          const isCurrent = currentLevel === level.level;

          return (
            <motion.button
              key={level.id}
              whileHover={isUnlocked ? { scale: 1.1 } : {}}
              onClick={() => isUnlocked && onSelectLevel(level.id)}
              className={`
                relative flex items-center gap-6 p-6 rounded-3xl shadow-xl transition-all w-full max-w-md
                ${isUnlocked ? 'bg-white cursor-pointer' : 'bg-gray-100 opacity-50 cursor-not-allowed'}
                ${isCurrent ? 'ring-4 ring-yellow-400 scale-105' : ''}
              `}
            >
              <div className="text-6xl">{isUnlocked ? level.icon : '🔒'}</div>
              <div className="text-left">
                <h3 className="text-2xl font-bold text-gray-800">{level.name}</h3>
                <p className="text-gray-500">{level.level}</p>
              </div>
              {isCurrent && (
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 bg-yellow-400 text-white px-4 py-1 rounded-full font-bold shadow-lg">
                  ¡Aquí estás!
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default LevelMapScreen;
