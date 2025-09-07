'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const coins = ['USDT', 'ETH', 'BNB', 'SOL', 'BTC'];

export default function HowToBuySimulation() {
  const [widgetOpen, setWidgetOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('');
  const [selectedCoin, setSelectedCoin] = useState(coins[0]);
  const [completed, setCompleted] = useState(false);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Simulate processing
      setTimeout(() => {
        setCompleted(true);
      }, 2000);
    }
  };

  const resetWidget = () => {
    setStep(1);
    setAmount('');
    setSelectedCoin(coins[0]);
    setCompleted(false);
    setWidgetOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setWidgetOpen(true)}
        className="bg-[#00fff7] hover:bg-[#00d1c1] text-[#0f172a] font-bold py-3 px-6 rounded-xl shadow-[0_0_20px_#00fff7] hover:shadow-[0_0_25px_#00d1c1] transition-all"
      >
        Buy – NOVA
      </button>

      <AnimatePresence>
        {widgetOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Draggable Widget */}
            <motion.div
              className="fixed z-50 w-80 p-6 rounded-2xl bg-[#0a0f2c] shadow-lg cursor-grab"
              style={{ top: '50%', left: '50%', translateX: '-50%', translateY: '-50%' }}
              drag
              dragMomentum
              dragConstraints={{
                top: 0,
                left: 0,
                right: window.innerWidth - 320,
                bottom: window.innerHeight - 200,
              }}
              dragElastic={0.2}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-[#00fff7]">Buy NOVA</h2>
                <button onClick={resetWidget} className="text-gray-400 hover:text-white font-bold">
                  ✕
                </button>
              </div>

              {/* Step Content */}
              {!completed ? (
                <div>
                  {step === 1 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <p className="text-gray-300 mb-2">Step 1: Click "Buy NOVA" (already done!)</p>
                      <p className="text-white font-semibold">Ready to select your amount</p>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <p className="text-gray-300 mb-2">Step 2: Enter the amount and choose coin</p>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter number of tokens"
                        className="w-full p-2 mb-2 rounded-lg bg-[#1a0033] text-white placeholder-gray-500 outline-none"
                      />
                      <select
                        value={selectedCoin}
                        onChange={(e) => setSelectedCoin(e.target.value)}
                        className="w-full p-2 rounded-lg bg-[#1a0033] text-white outline-none"
                      >
                        {coins.map((coin) => (
                          <option key={coin} value={coin}>
                            {coin}
                          </option>
                        ))}
                      </select>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <p className="text-gray-300 mb-2">Step 3: Confirm your purchase</p>
                      <p className="text-white mb-2">
                        Amount: {amount || '0'} NOVA <br />
                        Pay with: {selectedCoin}
                      </p>
                    </motion.div>
                  )}

                  <button
                    onClick={handleNext}
                    className="w-full mt-4 bg-[#00fff7] hover:bg-[#00d1c1] text-[#0f172a] font-bold py-2 rounded-xl shadow-[0_0_20px_#00fff7] hover:shadow-[0_0_25px_#00d1c1] transition-all"
                  >
                    {step < 3 ? 'Next Step' : 'Buy Now – Connect Wallet'}
                  </button>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                  <p className="text-[#00fff7] text-lg font-bold mb-4">🎉 Purchase Simulated!</p>
                  <p className="text-white mb-4">
                    {amount || '0'} NOVA tokens "bought" with {selectedCoin}.
                  </p>
                  <button
                    onClick={resetWidget}
                    className="w-full bg-[#00fff7] hover:bg-[#00d1c1] text-[#0f172a] font-bold py-2 rounded-xl shadow-[0_0_20px_#00fff7] hover:shadow-[0_0_25px_#00d1c1] transition-all"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
