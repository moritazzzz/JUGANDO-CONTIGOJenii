import React from 'react';
import { Activity, ThemeColor, FontSize, UserProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ActivityScreenProps {
  activity: Activity;
  userProfile: UserProfile;
  onAnswer: (answer: string) => void;
  isFeedbackState: boolean;
  selectedAnswer: string | null;
  theme: { bg: string; text: string; button: string };
  isWaitingForContinue: boolean;
  onContinue: () => void;
  isTransitioning: boolean;
}

const ActivityScreen: React.FC<ActivityScreenProps> = ({ 
  activity, 
  userProfile, 
  onAnswer, 
  isFeedbackState, 
  selectedAnswer, 
  theme, 
  isWaitingForContinue, 
  onContinue, 
  isTransitioning 
}) => {
  const isCorrect = selectedAnswer === activity.correctAnswer;
  const fontSize = userProfile.fontSize || FontSize.NORMAL;
  return (
    <div className="w-full max-w-4xl mx-auto p-4 flex flex-col items-center gap-8">
      <motion.div
        key={activity.id}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        className="w-full flex flex-col items-center gap-6"
      >
        <h2 className={`text-2xl md:text-4xl font-bold text-center ${theme.text}`}>
          {activity.instruction}
        </h2>

        {activity.image && (
          <div className="w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img
              src={activity.image}
              alt="Actividad"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        {activity.wordWithGap && (
          <div className="text-5xl md:text-7xl font-bold tracking-widest text-sky-800 bg-sky-50 px-8 py-4 rounded-3xl border-4 border-sky-200">
            {activity.wordWithGap}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
          {activity.options?.map((option) => (
            <button
              key={option}
              disabled={selectedAnswer !== null}
              onClick={() => onAnswer(option)}
              className={`
                p-6 rounded-2xl text-2xl md:text-4xl font-bold transition-all transform hover:scale-105 shadow-lg
                ${selectedAnswer === option
                  ? isCorrect
                    ? 'bg-green-500 text-white scale-110'
                    : 'bg-red-500 text-white'
                  : 'bg-white text-sky-700 hover:bg-sky-50'
                }
                ${selectedAnswer !== null && option === activity.correctAnswer && !isCorrect
                  ? 'bg-green-500 text-white animate-pulse'
                  : ''
                }
              `}
            >
              {option}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {isWaitingForContinue && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={onContinue}
              className={`mt-8 px-12 py-4 rounded-full text-white text-2xl font-bold shadow-2xl transition-transform hover:scale-105 ${theme.button}`}
            >
              Continuar
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ActivityScreen;
