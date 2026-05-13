import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { Trophy, RotateCcw, User, Cpu, Hash, Star, Phone, Youtube, Facebook, Send } from 'lucide-react';
import { generateProblem, MathProblem } from '../lib/mathUtils';

const KNOT_WIDTH = 40;

// Custom Doppi Character Component for Kids
const DoppiCharacter = ({ color, pulling, side }: { color: string, pulling: boolean, side: 'left' | 'right' }) => (
  <motion.div 
    animate={{ 
      rotate: pulling ? (side === 'left' ? -15 : 15) : 0,
      scale: pulling ? 1.15 : 1,
      y: pulling ? [0, -5, 0] : [0, -2, 0]
    }}
    transition={{ repeat: Infinity, duration: 1.2 }}
    className="relative w-32 h-36 flex flex-col items-center"
  >
    {/* Doppi (Skullcap) */}
    <div className="absolute -top-2 z-20 w-16 h-8 bg-[#141414] rounded-t-xl flex items-center justify-around px-1.5 overflow-hidden ring-2 ring-white/20">
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className="w-1.5 h-1.5 bg-yellow-400 rounded-full opacity-90 shadow-sm" />
      ))}
    </div>
    
    {/* Head (Cuter) */}
    <div className="w-20 h-20 bg-[#FFE0B2] rounded-full z-10 border-4 border-[#141414] shadow-md relative overflow-hidden">
       {/* Friendly Eyes */}
       <div className={`absolute top-8 ${side === 'right' ? 'left-5' : 'right-5'} flex gap-4`}>
          <motion.div 
            animate={{ scaleY: [1, 0.1, 1] }} 
            transition={{ repeat: Infinity, duration: 3, times: [0, 0.1, 0.2] }}
            className="w-3 h-3 bg-[#141414] rounded-full" 
          />
          <motion.div 
            animate={{ scaleY: [1, 0.1, 1] }} 
            transition={{ repeat: Infinity, duration: 3, times: [0, 0.1, 0.2] }}
            className="w-3 h-3 bg-[#141414] rounded-full" 
          />
       </div>
       {/* Smile */}
       <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-6 h-3 border-b-4 border-[#141414] rounded-full" />
    </div>

    {/* Body */}
    <div className={`w-24 h-24 -mt-6 rounded-t-[3rem] border-4 border-[#141414] shadow-xl relative overflow-hidden`} style={{ backgroundColor: color }}>
       <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff, #fff 10px, transparent 10px, transparent 20px)' }} />
       {/* Arms pulling rope */}
       <motion.div 
         animate={{ x: pulling ? (side === 'left' ? 12 : -12) : 0 }}
         className={`absolute top-6 ${side === 'right' ? 'left-0' : 'right-0'} w-14 h-8 bg-[#FFE0B2] rounded-full border-4 border-[#141414]`} 
       />
    </div>
  </motion.div>
);

export default function TugOfWarGame() {
  const [position, setPosition] = useState(0); 
  const [leftProblem, setLeftProblem] = useState<MathProblem | null>(null);
  const [rightProblem, setRightProblem] = useState<MathProblem | null>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState<null | 'left' | 'right'>(null);
  const [leftFeedback, setLeftFeedback] = useState<null | 'correct' | 'wrong'>(null);
  const [rightFeedback, setRightFeedback] = useState<null | 'correct' | 'wrong'>(null);
  const [stars, setStars] = useState<{ id: number; x: number; y: number }[]>([]);

  // Initialize problems
  useEffect(() => {
    setLeftProblem(generateProblem());
    setRightProblem(generateProblem());
  }, []);

  const triggerStars = (side: 'left' | 'right') => {
    const newStars = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      x: (side === 'right' ? 1 : -1) * (Math.random() * 40 + 20),
      y: Math.random() * 40 - 20,
    }));
    setStars(newStars);
    setTimeout(() => setStars([]), 800);
  };

  const handleLeftAnswer = (choice: number) => {
    if (gameOver || !leftProblem) return;

    if (choice === leftProblem.answer) {
      triggerStars('left');
      setPosition(p => {
        const newPos = p - 18;
        if (newPos <= -100) setGameOver('left');
        return Math.max(-100, newPos);
      });
      setLeftFeedback('correct');
    } else {
      setPosition(p => Math.min(100, p + 8));
      setLeftFeedback('wrong');
    }

    setTimeout(() => {
      setLeftProblem(generateProblem(Math.floor(score / 4) + 1));
      setLeftFeedback(null);
    }, 500);
  };

  const handleRightAnswer = (choice: number) => {
    if (gameOver || !rightProblem) return;

    if (choice === rightProblem.answer) {
      setScore(s => s + 1);
      triggerStars('right');
      setPosition(p => {
        const newPos = p + 18;
        if (newPos >= 100) setGameOver('right');
        return Math.min(100, newPos);
      });
      setRightFeedback('correct');
    } else {
      setPosition(p => Math.max(-100, p - 8));
      setRightFeedback('wrong');
    }

    setTimeout(() => {
      setRightProblem(generateProblem(Math.floor(score / 4) + 1));
      setRightFeedback(null);
    }, 500);
  };

  const resetGame = () => {
    setPosition(0);
    setScore(0);
    setGameOver(null);
    setLeftProblem(generateProblem());
    setRightProblem(generateProblem());
    setLeftFeedback(null);
    setRightFeedback(null);
  };

  return (
    <div className="flex flex-col h-screen bg-[#FDFBF7] overflow-hidden font-sans">
      {/* Header */}
      <header className="p-6 flex justify-between items-center border-b-2 border-[#141414] bg-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#141414] text-white rounded-lg">
            <Hash className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-[#141414] uppercase italic">
            Arqon <span className="text-orange-500">Jangi</span>
          </h1>
        </div>
        <div className="flex items-center gap-8">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Sizning Bal</span>
            <span className="text-3xl font-black text-[#141414] flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-ping" />
              {score}
            </span>
          </div>
          <button 
            onClick={resetGame}
            className="group p-4 bg-white border-4 border-[#141414] rounded-2xl hover:bg-[#141414] hover:text-white transition-all active:translate-y-1 shadow-[4px_4px_0px_#141414] hover:shadow-none"
          >
            <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>
      </header>

      {/* Main Scene */}
      <main className="flex-1 relative flex flex-col items-center justify-start bg-[#FEF9EF] pt-16 overflow-y-auto">
        
        {/* Playful Stickers in background */}
        <div className="absolute top-10 left-10 text-4xl opacity-20 select-none">✏️</div>
        <div className="absolute top-20 right-20 text-4xl opacity-20 select-none rotate-12">🍎</div>
        <div className="absolute bottom-40 left-20 text-4xl opacity-20 select-none -rotate-12">📏</div>
        <div className="absolute bottom-20 right-10 text-4xl opacity-20 select-none rotate-45">✨</div>

        {/* Tug of War Area */}
        <div className="w-full max-w-5xl px-12 relative h-56 flex items-center mb-12">
          {/* Ground / Arena */}
          <div className="absolute inset-x-12 bottom-0 h-4 bg-emerald-500/10 rounded-full blur-xl" />

          {/* Rope (Thicker for kids) */}
          <div className="absolute w-full h-5 bg-[#795548] border-y-4 border-[#3E2723] shadow-2xl rounded-full flex items-center overflow-hidden">
             <div className="w-full h-full opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #FFF, #FFF 15px, transparent 15px, transparent 30px)' }} />
          </div>
          
          {/* Static Center Line (Guide) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 border-l-4 border-dashed border-gray-300/50 -translate-x-1/2 z-0" />

          {/* Middle Knot */}
          <motion.div 
            animate={{ x: (position * 4) }}
            transition={{ type: "spring", stiffness: 150, damping: 25 }}
            className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center z-30"
          >
            <div className="w-3 h-16 bg-[#D81B60] shadow-2xl rounded-full border border-white/20" />
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="px-4 py-1.5 bg-[#D81B60] text-white text-[10px] font-black rounded-full mt-3 shadow-xl whitespace-nowrap border-2 border-white/30"
            >
              MARKAZ
            </motion.div>
          </motion.div>

          {/* Teams Labels */}
          <div className="absolute -top-12 left-12 right-12 flex justify-between px-6">
            <div className="flex items-center gap-3 bg-indigo-500 text-white px-6 py-3 rounded-3xl font-black text-sm tracking-widest shadow-[0_4px_0_#312E81] border-4 border-[#141414]">
               KÕK JAMOASI ⚽
            </div>
            <div className="flex items-center gap-3 bg-yellow-400 text-[#141414] px-6 py-3 rounded-3xl font-black text-sm tracking-widest shadow-[0_4px_0_#92400E] border-4 border-[#141414]">
               SIZNING JAMOANGIZ 🚀
            </div>
          </div>

          {/* Players Visuals */}
          <div className="flex justify-between w-full z-10 h-full items-center">
            {/* Left Team (1 person) */}
            <motion.div animate={{ x: (position * 2.5) }} className="relative flex">
              <DoppiCharacter color="#6366F1" pulling={leftFeedback === 'correct'} side="left" />
              
              {/* Left Side Star Effect */}
              {leftFeedback === 'correct' && stars.map(star => (
                <motion.div
                  key={star.id}
                  initial={{ opacity: 1, x: 40, y: 40 }}
                  animate={{ opacity: 0, x: 40 + star.x * 2, y: 40 + star.y * 2, scale: 0 }}
                  className="absolute z-50 text-indigo-400 pointer-events-none"
                >
                  <Star fill="currentColor" size={24} />
                </motion.div>
              ))}
            </motion.div>

            {/* Right Team (1 person) */}
            <motion.div animate={{ x: (position * 2.5) }} className="relative flex">
              <DoppiCharacter color="#FFEB3B" pulling={rightFeedback === 'correct'} side="right" />
              
              {/* Right Side Star Effect */}
              {rightFeedback === 'correct' && stars.map(star => (
                <motion.div
                  key={star.id}
                  initial={{ opacity: 1, x: 40, y: 40 }}
                  animate={{ opacity: 0, x: 40 + star.x * 2, y: 40 + star.y * 2, scale: 0 }}
                  className="absolute z-50 text-yellow-500 pointer-events-none"
                >
                  <Star fill="currentColor" size={24} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Dual Problem Interface */}
        <div className="grid grid-cols-2 gap-8 sm:gap-16 w-full max-w-6xl px-12 mt-12 mb-12">
          
          {/* Left Problem Box */}
          <div className="flex flex-col items-center w-full">
            <div className={`
              w-full p-8 rounded-[4rem] border-8 transition-all relative min-h-[340px] flex flex-col justify-center
              ${leftFeedback === 'correct' ? 'bg-indigo-500 border-[#141414] translate-y-4 shadow-none' : 
                leftFeedback === 'wrong' ? 'bg-red-100 border-red-600 shadow-[15px_15px_0px_#EF4444]' :
                'bg-white border-[#141414] shadow-[15px_15px_0px_#141414]'}
            `}>
              {!gameOver ? (
                leftProblem && (
                  <div className="text-center space-y-10">
                    <span className={`text-[12px] font-black uppercase tracking-[0.4em] ${leftFeedback === 'correct' ? 'text-white' : 'text-indigo-400'}`}>
                       1-JAMOA SAVOLI 🔵
                    </span>
                    <motion.h3 
                      key={leftProblem.question}
                      initial={{ scale: 0.8 }} animate={{ scale: 1 }}
                      className={`text-7xl sm:text-9xl font-black ${leftFeedback === 'correct' ? 'text-white' : 'text-[#141414]'} tracking-tighter transition-all font-display`}
                    >
                      {leftProblem.question}
                    </motion.h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {leftProblem.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleLeftAnswer(opt)}
                          disabled={!!leftFeedback}
                          className={`
                            h-24 flex items-center justify-center text-5xl font-black rounded-[2.5rem] border-4 transition-all
                            ${leftFeedback === 'correct' && opt === leftProblem.answer ? 'bg-white text-indigo-600 border-indigo-600 animate-bounce' :
                              leftFeedback === 'wrong' ? 'opacity-20 grayscale border-gray-400' :
                              'bg-indigo-50 border-[#141414] hover:bg-indigo-500 hover:text-white shadow-[6px_6px_0px_#141414] hover:shadow-none active:scale-90'}
                          `}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                   <div className="text-9xl mb-6"> {gameOver === 'left' ? "🥇" : "😢"} </div>
                   <h4 className="text-6xl font-black uppercase tracking-tighter text-[#141414]">
                     {gameOver === 'left' ? "G'ALABA!" : "URINIB KO'R!"}
                   </h4>
                </div>
              )}
            </div>
            {!gameOver && (
              <motion.p 
                animate={{ scale: [1, 1.05, 1] }} 
                transition={{ repeat: Infinity, duration: 2.2 }}
                className="mt-6 text-sm font-black text-indigo-500 uppercase tracking-[0.2em] bg-white px-6 py-3 rounded-full shadow-md border-2 border-[#141414]"
              >
                1-Jamoa, javobni toping! 🧁
              </motion.p>
            )}
          </div>

          {/* Right Problem Box */}
          <div className="flex flex-col items-center w-full">
            <div className={`
              w-full p-8 rounded-[4rem] border-8 transition-all relative min-h-[340px] flex flex-col justify-center
              ${rightFeedback === 'correct' ? 'bg-yellow-400 border-[#141414] translate-y-4 shadow-none' : 
                rightFeedback === 'wrong' ? 'bg-red-100 border-red-600 shadow-[15px_15px_0px_#EF4444]' : 
                'bg-white border-[#141414] shadow-[15px_15px_0px_#141414]'}
            `}>
              
              {!gameOver ? (
                rightProblem && (
                  <div className="text-center space-y-10">
                    <span className={`text-[12px] font-black uppercase tracking-[0.4em] ${rightFeedback === 'correct' ? 'text-[#141414]' : 'text-orange-300'}`}>
                       2-JAMOA SAVOLI ✨
                    </span>
                    <motion.h3 
                      key={rightProblem.question}
                      initial={{ scale: 0.5, rotate: -5 }} animate={{ scale: 1, rotate: 0 }}
                      className={`text-7xl sm:text-9xl font-black ${rightFeedback === 'correct' ? 'text-[#141414]' : 'text-[#141414]'} tracking-tighter transition-all font-display`}
                    >
                      {rightProblem.question}
                    </motion.h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {rightProblem.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleRightAnswer(opt)}
                          disabled={!!rightFeedback}
                          className={`
                            h-24 flex items-center justify-center text-5xl font-black rounded-[2.5rem] border-4 transition-all
                            ${rightFeedback === 'correct' && opt === rightProblem.answer ? 'bg-white text-green-600 border-green-600 animate-bounce' :
                              rightFeedback === 'wrong' ? 'opacity-20 grayscale border-gray-400' :
                              'bg-[#FFF9C4] border-[#141414] hover:bg-yellow-400 hover:scale-105 shadow-[6px_6px_0px_#141414] hover:shadow-none active:scale-90'}
                          `}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              ) : (
                <motion.div 
                  initial={{ scale: 0.8, rotate: -5 }} animate={{ scale: 1, rotate: 0 }}
                  className="flex flex-col items-center justify-center py-6 text-center"
                >
                   <div className="text-9xl mb-6"> {gameOver === 'right' ? "🥇" : "😢"} </div>
                   <h4 className="text-6xl font-black uppercase tracking-tighter mb-6 text-[#141414]">
                     {gameOver === 'right' ? "BARAKALLA!" : "URINIB KO'R!"}
                   </h4>
                   <button 
                    onClick={resetGame} 
                    className="px-14 py-6 bg-[#141414] text-white rounded-[2.5rem] font-black text-2xl uppercase shadow-2xl hover:bg-emerald-500 transition-all hover:rotate-2 group"
                   >
                     YANA O'YNA <Star className="inline ml-2 group-hover:rotate-45 transition-transform" fill="currentColor" />
                   </button>
                </motion.div>
              )}
            </div>
            {!gameOver && (
              <motion.p 
                animate={{ scale: [1, 1.05, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-6 text-sm font-black text-orange-500 uppercase tracking-[0.2em] bg-white px-6 py-3 rounded-full shadow-md border-2 border-[#141414]"
              >
                2-Jamoa, javobni toping! 🍭
              </motion.p>
            )}
          </div>

        </div>
      </main>

      <footer className="p-8 bg-white border-t-4 border-[#141414] mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2">O'yin Muallifi</span>
            <div className="text-xl font-black text-[#141414]">Abdullayeva Nodira</div>
            <a href="tel:+998880232027" className="flex items-center gap-2 text-sm font-bold text-orange-500 hover:text-orange-600 mt-1 transition-colors">
              <Phone size={14} fill="currentColor" />
              +998-88-023-20-27
            </a>
          </div>

          <div className="flex flex-col items-center gap-4">
             <div className="flex gap-4">
                <a href="#" className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-md hover:-translate-y-1">
                  <span className="sr-only">Telegram</span>
                  <Send size={24} />
                </a>
                <a href="#" className="p-3 bg-red-100 text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all shadow-md hover:-translate-y-1">
                  <span className="sr-only">YouTube</span>
                  <Youtube size={24} />
                </a>
                <a href="#" className="p-3 bg-blue-100 text-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-md hover:-translate-y-1">
                  <span className="sr-only">Facebook</span>
                  <Facebook size={24} />
                </a>
             </div>
             <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
               Milliy Matematik Bellashuv &bull; 2026
             </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
