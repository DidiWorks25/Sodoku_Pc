// ============================================
// AGENT DESIGNER - ANIMATION NOMBRE COMPLET
// ============================================

import { motion, AnimatePresence } from 'framer-motion';
import { type ThemeType } from '../themes';

interface NumberCompleteAnimationProps {
  number: number;
  theme: ThemeType;
  isVisible: boolean;
  onComplete: () => void;
}

export const NumberCompleteAnimation: React.FC<NumberCompleteAnimationProps> = ({
  number,
  theme,
  isVisible,
  onComplete,
}) => {
  const getAnimationContent = () => {
    switch (theme) {
      case 'fire':
        return (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: [0, 1.5, 1], rotate: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            onAnimationComplete={onComplete}
            className="relative"
          >
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 20px #ef4444, 0 0 40px #f97316',
                  '0 0 40px #ef4444, 0 0 80px #f97316',
                  '0 0 20px #ef4444, 0 0 40px #f97316',
                ]
              }}
              transition={{ duration: 0.5, repeat: 2 }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 flex items-center justify-center"
            >
              <span className="text-4xl font-bold text-white">{number}</span>
            </motion.div>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, x: 0, y: 0 }}
                animate={{ 
                  scale: [0, 1, 0],
                  x: Math.cos((i * Math.PI) / 4) * 60,
                  y: Math.sin((i * Math.PI) / 4) * 60,
                }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="absolute top-1/2 left-1/2 w-4 h-4 -ml-2 -mt-2 rounded-full bg-gradient-to-br from-yellow-400 to-red-500"
              />
            ))}
          </motion.div>
        );

      case 'ice':
        return (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
            onAnimationComplete={onComplete}
            className="relative"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, ease: 'linear' }}
              className="w-24 h-24 relative"
            >
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-1 h-12 -ml-0.5 -mt-12 origin-bottom"
                  style={{ 
                    rotate: `${i * 60}deg`,
                    background: 'linear-gradient(to bottom, rgba(200, 240, 255, 0.9), rgba(100, 200, 255, 0.3))'
                  }}
                />
              ))}
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="text-4xl font-bold text-cyan-200 drop-shadow-[0_0_10px_rgba(100,200,255,0.8)]">
                {number}
              </span>
            </motion.div>
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={`shard-${i}`}
                initial={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                animate={{ 
                  scale: 0,
                  x: (Math.random() - 0.5) * 150,
                  y: (Math.random() - 0.5) * 150,
                  opacity: 0,
                  rotate: Math.random() * 360,
                }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute top-1/2 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5"
                style={{
                  background: 'linear-gradient(135deg, #a5f3fc, #3b82f6)',
                  clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                }}
              />
            ))}
          </motion.div>
        );

      case 'summer':
        return (
          <motion.div
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: -50 }}
            transition={{ duration: 0.5, type: 'spring' }}
            onAnimationComplete={onComplete}
            className="relative"
          >
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 30px rgba(251, 191, 36, 0.5)',
                  '0 0 60px rgba(251, 191, 36, 0.8)',
                  '0 0 30px rgba(251, 191, 36, 0.5)',
                ]
              }}
              transition={{ duration: 1, repeat: 1 }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 via-orange-400 to-amber-500 flex items-center justify-center"
            >
              <span className="text-4xl font-bold text-white">{number}</span>
            </motion.div>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: [0, 1.5, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className="absolute top-1/2 left-1/2 w-32 h-1 -ml-16 -mt-0.5 origin-center"
                style={{ 
                  rotate: `${i * 30}deg`,
                  background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)'
                }}
              />
            ))}
          </motion.div>
        );

      case 'spring':
        return (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
            onAnimationComplete={onComplete}
            className="relative"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: 0 }}
                animate={{ scale: 1, rotate: i * 72 }}
                transition={{ delay: i * 0.1 }}
                className="absolute top-1/2 left-1/2 w-8 h-20 -ml-4 -mt-20 origin-bottom"
              >
                <div 
                  className="w-full h-full rounded-full"
                  style={{
                    background: `linear-gradient(to bottom, ${['#f472b6', '#ec4899', '#d946ef', '#c084fc', '#f9a8d4'][i]}, transparent)`,
                  }}
                />
              </motion.div>
            ))}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-300 to-amber-400 flex items-center justify-center relative z-10"
            >
              <span className="text-3xl font-bold text-white">{number}</span>
            </motion.div>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`petal-${i}`}
                initial={{ scale: 0, x: 0, y: 0 }}
                animate={{ 
                  scale: [0, 1, 0.5],
                  x: Math.cos((i * Math.PI) / 4) * 80,
                  y: Math.sin((i * Math.PI) / 4) * 80,
                }}
                transition={{ duration: 1, delay: 0.3 + i * 0.05 }}
                className="absolute top-1/2 left-1/2 w-4 h-4 -ml-2 -mt-2 rounded-full"
                style={{ background: ['#f472b6', '#ec4899', '#f9a8d4', '#fbcfe8'][i % 4] }}
              />
            ))}
          </motion.div>
        );

      case 'pokemon':
        return (
          <motion.div
            initial={{ scale: 0, rotate: -720 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 720 }}
            transition={{ duration: 0.6, type: 'spring' }}
            onAnimationComplete={onComplete}
            className="relative"
          >
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 0 0 rgba(239, 68, 68, 0.4)',
                  '0 0 0 20px rgba(239, 68, 68, 0)',
                ]
              }}
              transition={{ duration: 0.6, repeat: 2 }}
              className="w-24 h-24 rounded-full relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1/2 bg-red-500" />
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-white" />
              <div className="absolute top-1/2 left-0 w-full h-1 bg-black" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.3, repeat: 3 }}
                className="absolute top-1/2 left-1/2 w-8 h-8 -ml-4 -mt-4 rounded-full bg-white border-4 border-black flex items-center justify-center"
              >
                <div className="w-3 h-3 rounded-full bg-gray-300" />
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="text-3xl font-bold text-gray-800 drop-shadow-[0_0_5px_white]">{number}</span>
            </motion.div>
          </motion.div>
        );

      case 'dinosaur':
        return (
          <motion.div
            initial={{ scale: 0, y: 100 }}
            animate={{ scale: 1, y: [0, -20, 0] }}
            exit={{ scale: 0, y: -100 }}
            transition={{ duration: 0.5, type: 'spring' }}
            onAnimationComplete={onComplete}
            className="relative"
          >
            <motion.div
              animate={{ 
                textShadow: [
                  '0 0 10px #22c55e',
                  '0 0 30px #22c55e, 0 0 50px #16a34a',
                  '0 0 10px #22c55e',
                ]
              }}
              transition={{ duration: 0.5, repeat: 2 }}
              className="text-7xl"
            >
              🦖
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-green-600 text-white px-3 py-1 rounded-full text-xl font-bold"
            >
              {number}
            </motion.div>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, x: 0 }}
                animate={{ 
                  scale: [0, 1, 0],
                  x: (i - 2) * 30,
                  y: -40,
                }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="absolute bottom-0 left-1/2 text-2xl"
              >
                🦴
              </motion.div>
            ))}
          </motion.div>
        );

      case 'neon':
        return (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onAnimationComplete={onComplete}
            className="relative"
          >
            <motion.div
              animate={{ 
                filter: [
                  'hue-rotate(0deg) brightness(1)',
                  'hue-rotate(90deg) brightness(1.5)',
                  'hue-rotate(180deg) brightness(1)',
                  'hue-rotate(270deg) brightness(1.5)',
                  'hue-rotate(360deg) brightness(1)',
                ]
              }}
              transition={{ duration: 1, repeat: 1 }}
              className="w-24 h-24 rounded-lg border-4 border-fuchsia-500 bg-black/50 flex items-center justify-center"
              style={{
                boxShadow: '0 0 20px #d946ef, 0 0 40px #22d3ee, inset 0 0 20px rgba(217, 70, 239, 0.3)',
              }}
            >
              <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">
                {number}
              </span>
            </motion.div>
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.5, delay: i * 0.1, repeat: 2 }}
                className="absolute inset-0 border-2 rounded-lg"
                style={{
                  borderColor: i % 2 === 0 ? '#d946ef' : '#22d3ee',
                  transform: `scale(${1.2 + i * 0.2})`,
                }}
              />
            ))}
          </motion.div>
        );

      case 'magic':
        return (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
            onAnimationComplete={onComplete}
            className="relative"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, ease: 'linear' }}
              className="w-28 h-28 rounded-full border-4 border-dashed border-purple-400/50 absolute"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 2, ease: 'linear' }}
              className="w-24 h-24 rounded-full border-2 border-dotted border-pink-400/50 absolute top-2 left-2"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-amber-400 flex items-center justify-center relative z-10"
              style={{
                boxShadow: '0 0 30px rgba(168, 85, 247, 0.6), 0 0 60px rgba(236, 72, 153, 0.4)',
              }}
            >
              <span className="text-4xl font-bold text-white">{number}</span>
            </motion.div>
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 1, delay: i * 0.08 }}
                className="absolute top-1/2 left-1/2"
                style={{
                  transform: `rotate(${i * 30}deg) translateX(50px)`,
                }}
              >
                <span className="text-xl">✨</span>
              </motion.div>
            ))}
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        >
          {getAnimationContent()}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
