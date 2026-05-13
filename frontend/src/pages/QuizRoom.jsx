import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Timer, Trophy, Users, AlertCircle, LogOut } from 'lucide-react';
import { auth } from '../services/firebase';

export default function QuizRoom() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(auth.currentUser);
  
  // Mock State for UI building
  const [gameState, setGameState] = useState('waiting'); // waiting, active, finished
  const [players, setPlayers] = useState([
    { id: 1, name: 'Player 1 (You)', score: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1' },
    { id: 2, name: 'Player 2', score: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2' }
  ]);
  const [timeLeft, setTimeLeft] = useState(15);
  
  const mockQuestions = [
    {
      text: "Who has scored the most runs in IPL history?",
      options: ["Virat Kohli", "Shikhar Dhawan", "Rohit Sharma", "David Warner"],
      correctAnswer: 0
    },
    {
      text: "Which team has won the most IPL titles?",
      options: ["Mumbai Indians", "Chennai Super Kings", "Kolkata Knight Riders", "Royal Challengers Bangalore"],
      correctAnswer: 1
    }
  ];
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const currentQuestion = mockQuestions[currentQuestionIdx];
  
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (!user) {
      // For testing UI without auth, comment this out later
      // navigate('/');
    }
  }, [user, navigate]);

  const startTimer = () => {
    setTimeLeft(15);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  const handleStartGame = () => {
    setGameState('active');
    startTimer();
  };

  useEffect(() => {
    if (gameState === 'active' && timeLeft > 0 && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'active' && timeLeft === 0 && !showResult) {
      setShowResult(true);
      setTimeout(() => {
        if (currentQuestionIdx < mockQuestions.length - 1) {
          setCurrentQuestionIdx(prev => prev + 1);
          startTimer();
        } else {
          setGameState('finished');
        }
      }, 3000); // show result for 3 seconds, then next question
    }
  }, [timeLeft, gameState, showResult, currentQuestionIdx]);

  if (gameState === 'waiting') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-12">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card w-full max-w-2xl p-8 rounded-3xl"
        >
          <div className="flex justify-between items-center mb-8 pb-6 border-b border-white/10">
            <div>
              <h1 className="text-3xl font-bold">Room Code: <span className="text-ipl-primary">{roomId}</span></h1>
              <p className="text-gray-400 mt-2">Waiting for other players...</p>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full">
              <Users className="w-5 h-5 text-ipl-accent" />
              <span className="font-bold">{players.length}/8</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {players.map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <img src={p.avatar} alt={p.name} className="w-16 h-16 rounded-full bg-white/10 border-2 border-ipl-primary" />
                <span className="text-sm font-medium text-center truncate w-full">{p.name}</span>
              </motion.div>
            ))}
          </div>

          <button 
            onClick={handleStartGame}
            className="w-full bg-gradient-to-r from-ipl-primary to-ipl-accent text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity text-xl"
          >
            Start Game
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col md:flex-row gap-6 py-8 h-[calc(100vh-4rem)]">
      {/* Main Quiz Area */}
      <div className="flex-1 flex flex-col h-full">
        {/* Top Bar: Timer and Progress */}
        <div className="flex justify-between items-center mb-6 glass-card p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl border-4 ${timeLeft <= 5 ? 'border-red-500 text-red-500' : 'border-ipl-accent text-ipl-accent'}`}>
              {timeLeft}
            </div>
            <span className="font-semibold text-gray-300 uppercase tracking-wider text-sm">Seconds Left</span>
          </div>
          <div className="font-bold text-xl text-gray-300">
            Question {currentQuestionIdx + 1}<span className="text-gray-500 text-sm">/{mockQuestions.length}</span>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors bg-white/5 px-4 py-2 rounded-xl"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-bold">Exit</span>
          </button>
        </div>

        {/* Question Area */}
        <div className="flex-1 glass-card p-8 rounded-3xl flex flex-col justify-center mb-6 relative overflow-hidden">
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            key="question"
            className="relative z-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center leading-tight mb-12">
              {currentQuestion.text}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, idx) => {
                let buttonStyle = 'bg-black/20 border-white/10 hover:border-ipl-accent/50 hover:bg-white/5';
                if (showResult) {
                  if (idx === currentQuestion.correctAnswer) {
                    buttonStyle = 'bg-green-500/20 border-green-500 text-green-400';
                  } else if (idx === selectedAnswer) {
                    buttonStyle = 'bg-red-500/20 border-red-500 text-red-400';
                  } else {
                    buttonStyle = 'bg-black/20 border-white/10 opacity-50';
                  }
                } else if (selectedAnswer === idx) {
                  buttonStyle = 'bg-ipl-primary/20 border-ipl-primary';
                }

                return (
                  <button
                    key={idx}
                    disabled={showResult}
                    onClick={() => {
                      if (!showResult) setSelectedAnswer(idx);
                    }}
                    className={`relative overflow-hidden group p-6 rounded-2xl text-left text-xl font-medium transition-all duration-300 border-2 ${buttonStyle}`}
                  >
                    <span className="relative z-10">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Waiting Indicator */}
            {selectedAnswer !== null && !showResult && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 text-center text-ipl-accent font-medium animate-pulse"
              >
                Answer locked! Waiting for other players...
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Right Sidebar: Leaderboard */}
      <div className="w-full md:w-80 glass-card p-6 rounded-3xl flex flex-col">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-500" />
          Live Standings
        </h3>
        
        <div className="flex flex-col gap-4 flex-1 overflow-y-auto">
          {players.map((p, idx) => (
            <motion.div 
              key={p.id}
              layout
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5"
            >
              <div className="flex items-center gap-3">
                <div className="font-bold text-gray-500 w-4">{idx + 1}</div>
                <img src={p.avatar} className="w-10 h-10 rounded-full" />
                <span className="font-medium truncate max-w-[100px]">{p.name}</span>
              </div>
              <div className="font-bold text-ipl-accent">{p.score}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
