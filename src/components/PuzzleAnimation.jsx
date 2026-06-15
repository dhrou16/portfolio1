import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

function PuzzleAnimation({ onComplete }) {
  const [pieces, setPieces] = useState([]);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const newPieces = [];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        newPieces.push({ id: `${row}-${col}`, row, col });
      }
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPieces(newPieces);
  }, []);

  useEffect(() => {
    if (completed && onComplete) {
      setTimeout(onComplete, 500);
    }
  }, [completed, onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-darker flex items-center justify-center">
      <div className="relative w-80 h-80">
        <AnimatePresence>
          {pieces.map((piece) => (
            <motion.div
              key={piece.id}
              initial={{ opacity: 0, scale: 0, x: piece.col * -100, y: piece.row * -100 }}
              animate={{ opacity: 1, scale: 1, x: piece.col * 20, y: piece.row * 20 }}
              transition={{ duration: 0.6, delay: piece.row * piece.col * 0.1, type: 'spring', stiffness: 100 }}
              onClick={() => setCompleted(true)}
              className="absolute w-20 h-20 bg-gold/20 border-2 border-gold rounded-lg cursor-pointer hover:bg-gold/40 hover:scale-110 transition-all duration-300 flex items-center justify-center"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-gold font-bold text-xl"
              >
                {piece.row + 1}
              </motion.span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: completed ? 1 : 0, scale: completed ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="text-6xl font-bold text-gold">انستا فارم</div>
        </motion.div>
      </div>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: completed ? 0 : 1 }}
        className="absolute bottom-10 text-gold text-lg"
      >
        اضغط على القطع لاكتمال المشهد...
      </motion.p>
    </div>
  );
}

export default PuzzleAnimation;