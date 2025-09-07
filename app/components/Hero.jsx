'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

// Coins array for dropdown
const coins = ["USDT", "ETH", "BNB", "SOL", "BTC"];

function BuyWidget({ onClose }) {
  const [amount, setAmount] = useState('');
  const [selectedCoin, setSelectedCoin] = useState(coins[0]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-black/50"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Draggable Modal */}
        <motion.div
          className="fixed z-50 w-80 p-6 rounded-2xl bg-[#0a0f2c] shadow-lg cursor-grab"
          style={{ top: '50%', left: '50%', translateX: '-50%', translateY: '-50%' }}
          drag
          dragMomentum={true}
          dragElastic={0.2}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[#00fff7]">Buy NOVA</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white font-bold">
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
      </motion.div>
    </AnimatePresence>
  );
}

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [metrics, setMetrics] = useState({ price: 0.12, sold: 0, total: 1000000 });
  const [widgetOpen, setWidgetOpen] = useState(false);

  const presaleEnd = new Date().getTime() + 5 * 24 * 60 * 60 * 1000; // 5 days

  // Countdown
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = presaleEnd - now;
      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / (1000 * 60)) % 60),
          seconds: Math.floor((distance / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Token sale progress
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => {
        const sold = Math.min(prev.sold + Math.floor(Math.random() * 1000), prev.total);
        return { ...prev, sold };
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const progressPercent = ((metrics.sold / metrics.total) * 100).toFixed(2);

  const chartData = {
    labels: Array.from({ length: 10 }, (_, i) => i + 1),
    datasets: [
      {
        data: Array.from({ length: 10 }, () => Math.random() * 100),
        borderColor: '#00fff7',
        backgroundColor: 'rgba(0,255,247,0.2)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
  };

  return (
    <section className="w-full min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 bg-gradient-to-b from-[#0f172a] to-[#3b0d60] relative">
      {/* Left Side */}
      <motion.div
        className="flex-1 text-center md:text-left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-[#00fff7] mb-4">
          NOVA Token Presale
        </h1>
        <p className="text-lg md:text-2xl text-pink-400 mb-8">
          Get early access to the next-gen crypto revolution.
        </p>

        {/* Metrics */}
        <div className="flex flex-col md:flex-row md:space-x-12 mb-8 text-white">
          <motion.div className="mb-4 md:mb-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <p className="text-sm text-gray-300">Current Price</p>
            <motion.p className="text-2xl font-bold text-[#00fff7]">{metrics.price.toFixed(2)}</motion.p>
          </motion.div>

          <motion.div className="mb-4 md:mb-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <p className="text-sm text-gray-300">Tokens Sold</p>
            <motion.p className="text-2xl font-bold text-pink-400">
              {metrics.sold.toLocaleString()} / {metrics.total.toLocaleString()}
            </motion.p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <p className="text-sm text-gray-300">% Progress</p>
            <p className="text-2xl font-bold text-[#00fff7]">{progressPercent}%</p>
          </motion.div>
        </div>

        {/* Countdown */}
        <div className="flex space-x-4 mb-8 justify-center md:justify-start">
          {['days', 'hours', 'minutes', 'seconds'].map((unit) => (
            <div key={unit} className="text-center">
              <p className="text-3xl font-bold text-[#00fff7]">{timeLeft[unit]}</p>
              <p className="text-sm text-gray-300">{unit.toUpperCase()}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => setWidgetOpen(true)}
          className="bg-[#00fff7] hover:bg-[#00d1c1] text-[#0f172a] font-bold py-3 px-8 rounded-xl shadow-[0_0_20px_#00fff7] hover:shadow-[0_0_25px_#00d1c1] transition-all"
        >
          Buy – NOVA
        </button>
      </motion.div>

      {/* Right Side - Sparkline */}
      <motion.div className="flex-1 mt-12 md:mt-0 w-full">
        <div className="w-full h-64 sm:h-80 md:h-96">
          <Line data={chartData} options={chartOptions} />
        </div>
      </motion.div>

      {/* Presale Widget Modal */}
      <AnimatePresence>
        {widgetOpen && <BuyWidget onClose={() => setWidgetOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
