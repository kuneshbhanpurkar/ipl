import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Play, Users, LogIn, Loader2 } from 'lucide-react';
import { signInWithGoogle, auth } from '../services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

export default function Home() {
  const navigate = useNavigate();
  const [roomCode, setRoomCode] = useState('');
  const [user, setUser] = useState(auth.currentUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      const loggedInUser = await signInWithGoogle();
      setUser(loggedInUser);
    } catch (error) {
      console.error(error);
      alert('Login failed: ' + error.message);
    }
  };

  const handleCreateRoom = () => {
    if (!user) return alert('Please login first!');
    // In real app, call backend to create room and get ID
    const newRoomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/room/${newRoomId}`);
  };

  const handleJoinRoom = (e) => {
    e.preventDefault();
    if (!user) return alert('Please login first!');
    if (roomCode.trim()) {
      navigate(`/room/${roomCode.toUpperCase()}`);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-glow rounded-full blur-xl opacity-50"></div>
          <img src="https://upload.wikimedia.org/wikipedia/en/thumb/2/2b/Indian_Premier_League_Official_Logo.svg/1200px-Indian_Premier_League_Official_Logo.svg.png" alt="IPL Logo" className="w-32 h-32 relative z-10 object-contain mx-auto mb-4 drop-shadow-2xl" />
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-glow bg-clip-text text-transparent bg-gradient-to-r from-ipl-primary to-ipl-accent">
          CricTrivia 2026
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          The ultimate real-time multiplayer IPL cricket quiz game. Battle your friends, climb the leaderboard, and prove your cricket knowledge.
        </p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center h-24">
          <Loader2 className="w-8 h-8 text-ipl-primary animate-spin" />
        </div>
      ) : !user ? (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <button 
            onClick={handleLogin}
            className="glass-card flex items-center gap-3 px-8 py-4 rounded-2xl text-xl font-bold hover:bg-white/10 transition-colors border border-white/20"
          >
            <LogIn className="w-6 h-6 text-ipl-accent" />
            Login with Google to Play
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 rounded-3xl flex flex-col items-center text-center group cursor-pointer hover:border-ipl-primary/50 transition-colors"
            onClick={handleCreateRoom}
          >
            <div className="w-16 h-16 rounded-full bg-ipl-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-ipl-primary ml-1" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Create Room</h2>
            <p className="text-gray-400">Host a new game and invite your friends (Max 8 players).</p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8 rounded-3xl flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-ipl-accent/20 flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-ipl-accent" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Join Room</h2>
            <form onSubmit={handleJoinRoom} className="w-full flex flex-col gap-3">
              <input 
                type="text" 
                placeholder="Enter 6-digit code" 
                maxLength={6}
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-center uppercase tracking-widest font-mono focus:outline-none focus:border-ipl-accent"
              />
              <button 
                type="submit"
                disabled={!roomCode || roomCode.length < 3}
                className="w-full bg-gradient-to-r from-ipl-primary to-ipl-accent text-white font-bold py-3 rounded-xl disabled:opacity-50 hover:opacity-90 transition-opacity"
              >
                Join Game
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8 rounded-3xl flex flex-col items-center text-center group cursor-pointer hover:border-yellow-500/50 transition-colors md:col-span-2 lg:col-span-1"
            onClick={() => navigate('/leaderboard')}
          >
            <div className="w-16 h-16 rounded-full bg-yellow-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Trophy className="w-8 h-8 text-yellow-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Global Leaderboard</h2>
            <p className="text-gray-400">Check your rank and see the top players worldwide.</p>
          </motion.div>
        </div>
      )}
    </div>
  );
}
