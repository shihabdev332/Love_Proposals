import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const ProposalPage = () => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ top: 'auto', left: 'auto', position: 'static' });

  // "Yes" বাটনে ক্লিক করলে এই ফাংশনটি কল হবে
  const handleAccept = () => {
    setIsAccepted(true);
    triggerConfetti();
  };

  // কনফেটি ইফেক্ট
  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  // "No" বাটনের উপর মাউস নিলে সেটি র‍্যান্ডম পজিশনে চলে যাবে
  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * (window.innerWidth - 100));
    const randomY = Math.floor(Math.random() * (window.innerHeight - 50));

    setNoButtonPosition({
      position: 'fixed',
      left: `${randomX}px`,
      top: `${randomY}px`,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-300 overflow-hidden relative">
      {/* ব্যাকগ্রাউন্ড ডেকোরেশন */}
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
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600 mb-6 py-2">
                Will you be mine? 💖
              </h1>
            </motion.div>
            
            <p className="text-gray-600 text-lg mb-8 font-medium">
             আমার জীবনের সবচেয়ে সুন্দর অধ্যায়টি তোমাকে দিয়ে শুরু করতে চাই। তুমি কি রাজি?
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
             {/* No Button */}
<motion.button
  onMouseEnter={moveNoButton}
  onTouchStart={moveNoButton} // মোবাইলে টাচ করার সাথে সাথেই সরে যাবে
  style={noButtonPosition}
  className={`px-8 py-3 bg-gradient-to-r from-red-400 to-red-600 text-white font-bold rounded-full shadow-lg transition-all text-xl w-32 z-50 select-none touch-none ${
    noButtonPosition.position === 'fixed' ? 'transition-none' : ''
  }`}
  // ক্লিক বা ট্যাপ ইভেন্ট প্রিভেন্ট করা হয়েছে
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
            transition={{ type: "spring", stiffness: 200 }}
          >
            <h1 className="text-5xl font-extrabold text-pink-600 mb-4">
              Yaaay! 🎉
            </h1>
            <p className="text-2xl text-gray-700 font-semibold">
              আমার জীবনে তোমাকে স্বাগতম! ❤️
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