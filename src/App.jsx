import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const ProposalPage = () => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({
    top: 'auto',
    left: 'auto',
    position: 'static',
  });

  const handleAccept = () => {
    setIsAccepted(true);
    triggerConfetti();
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = {
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      zIndex: 0,
    };

    const randomInRange = (min, max) =>
      Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: {
          x: randomInRange(0.1, 0.3),
          y: Math.random() - 0.2,
        },
      });

      confetti({
        ...defaults,
        particleCount,
        origin: {
          x: randomInRange(0.7, 0.9),
          y: Math.random() - 0.2,
        },
      });
    }, 250);
  };

  // No button stays around the center of the screen
  const moveNoButton = () => {
    const buttonWidth = 128;
    const buttonHeight = 52;

    // Keep the button within the central 60% area of the screen
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const rangeX = Math.min(window.innerWidth * 0.3, 250);
    const rangeY = Math.min(window.innerHeight * 0.25, 180);

    const randomX =
      centerX +
      (Math.random() * 2 - 1) * rangeX -
      buttonWidth / 2;

    const randomY =
      centerY +
      (Math.random() * 2 - 1) * rangeY -
      buttonHeight / 2;

    // Extra safety so it never touches the screen edges
    const safeX = Math.max(
      20,
      Math.min(randomX, window.innerWidth - buttonWidth - 20)
    );

    const safeY = Math.max(
      20,
      Math.min(randomY, window.innerHeight - buttonHeight - 20)
    );

    setNoButtonPosition({
      position: 'fixed',
      left: `${safeX}px`,
      top: `${safeY}px`,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-300 overflow-hidden relative">

      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-50">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>

        <div className="absolute top-10 right-10 w-32 h-32 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>

        <div className="absolute -bottom-8 left-20 w-32 h-32 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl border border-white/50 text-center max-w-md mx-4 z-10"
      >
        {!isAccepted ? (
          <>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600 mb-6 py-2">
                Will You Be Mine? 💖
              </h1>
            </motion.div>

            <p className="text-gray-600 text-lg mb-8 font-medium">
              You make my world brighter, my days happier,
              and my heart a little fuller. So... will you be
              the most beautiful part of my story? ❤️
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative h-20">

              {/* Yes Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAccept}
                className="px-8 py-3 bg-gradient-to-r from-green-400 to-green-600 text-white font-bold rounded-full shadow-lg hover:shadow-green-400/50 transition-all text-xl w-32"
              >
                Yes! 🥰
              </motion.button>

              {/* No Button */}
              <motion.button
                onMouseEnter={moveNoButton}
                onTouchStart={moveNoButton}
                style={noButtonPosition}
                className={`px-8 py-3 bg-gradient-to-r from-red-400 to-red-600 text-white font-bold rounded-full shadow-lg text-xl w-32 z-50 select-none touch-none ${
                  noButtonPosition.position === 'fixed'
                    ? 'transition-none'
                    : ''
                }`}
                onClick={(e) => e.preventDefault()}
              >
                No 😢
              </motion.button>

            </div>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: 'spring',
              stiffness: 200,
            }}
          >
            <h1 className="text-5xl font-extrabold text-pink-600 mb-4">
              Yaaay! 🎉
            </h1>

            <p className="text-2xl text-gray-700 font-semibold">
              Welcome to the most beautiful chapter of my life. ❤️
            </p>

            <div className="mt-6 text-6xl animate-bounce">
              💑
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ProposalPage;
