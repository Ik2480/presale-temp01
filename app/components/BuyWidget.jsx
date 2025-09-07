"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const coins = ["USDT", "ETH", "BNB", "SOL", "BTC"];

export default function BuyWidget({ isOpen, onClose }) {
  const [amount, setAmount] = useState("");
  const [selectedCoin, setSelectedCoin] = useState(coins[0]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Draggable Modal */}
          <motion.div
            className="fixed z-50 w-80 p-6 rounded-2xl bg-[#0a0f2c] shadow-lg cursor-grab"
            style={{ top: "50%", left: "50%", translateX: "-50%", translateY: "-50%" }}
            drag
            dragMomentum={true}
            dragConstraints={{
              top: 0,
              left: 0,
              right: window.innerWidth - 320, // width + some buffer
              bottom: window.innerHeight - 200, // height + buffer
            }}
            dragElastic={0.2}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-[#00fff7]">Buy NOVA</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mb-4">
              <label className="text-gray-300 text-sm mb-1 block">Amount</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.0"
                className="w-full p-2 rounded-lg bg-[#1a0033] text-white placeholder-gray-500 outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="text-gray-300 text-sm mb-1 block">Pay with</label>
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
            </div>

            <button className="w-full bg-[#00fff7] hover:bg-[#00d1c1] text-[#0f172a] font-bold py-3 rounded-xl shadow-[0_0_20px_#00fff7] hover:shadow-[0_0_25px_#00d1c1] transition-all">
              Buy Now – Connect Wallet
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
