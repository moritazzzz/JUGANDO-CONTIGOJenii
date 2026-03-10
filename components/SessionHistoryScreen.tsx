import React from 'react';
import { UserProfile, SessionRecord } from '../types';
import { Calendar, CheckCircle, XCircle, Clock, ChevronLeft } from 'lucide-react';

interface SessionHistoryScreenProps {
  profile: UserProfile;
  onBack: () => void;
}

const SessionHistoryScreen: React.FC<SessionHistoryScreenProps> = ({ profile, onBack }) => {
  const history = profile.history || [];

  return (
    <div className="w-full max-w-4xl mx-auto p-4 flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <ChevronLeft size={32} className="text-gray-600" />
        </button>
        <h2 className="text-4xl font-bold text-sky-700">Historial de {profile.nickname || profile.name}</h2>
      </div>

      {history.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl shadow-xl text-center flex flex-col items-center gap-4">
          <Calendar size={64} className="text-gray-300" />
          <p className="text-2xl text-gray-500 font-medium">Aún no hay sesiones registradas.</p>
          <p className="text-gray-400">¡Empieza a jugar para ver tu progreso!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {history.map((session, index) => {
            const date = new Date(session.startTime).toLocaleDateString();
            const time = new Date(session.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const correctCount = session.activities.filter(a => a.isCorrect).length;
            const totalCount = session.activities.length;

            return (
              <div key={index} className="bg-white p-6 rounded-3xl shadow-lg border-2 border-sky-50 flex flex-col md:flex-row justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="bg-sky-100 p-4 rounded-2xl text-sky-600">
                    <Calendar size={32} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-gray-800">{date} a las {time}</h3>
                    <div className="flex items-center gap-4 text-gray-500 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock size={16} />
                        {totalCount} actividades
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2 text-green-500 font-bold text-2xl">
                      <CheckCircle size={24} />
                      {correctCount}
                    </div>
                    <span className="text-xs text-gray-400 uppercase font-bold">Aciertos</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2 text-red-400 font-bold text-2xl">
                      <XCircle size={24} />
                      {totalCount - correctCount}
                    </div>
                    <span className="text-xs text-gray-400 uppercase font-bold">Fallos</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SessionHistoryScreen;
