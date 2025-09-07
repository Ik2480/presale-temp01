'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: 'Presale', value: 30 },
  { name: 'Liquidity', value: 25 },
  { name: 'Team', value: 15 },
  { name: 'Marketing', value: 10 },
  { name: 'Staking', value: 10 },
  { name: 'Treasury', value: 10 },
];

const COLORS = ['#00fff7', '#ff4db8', '#8e44ad', '#f39c12', '#3498db', '#2ecc71'];

const stats = [
  { label: 'Total Supply', value: '1,000,000 NOVA' },
  { label: 'Presale Price', value: '$0.12' },
  { label: 'Listing Price', value: '$0.20' },
  { label: 'Blockchain', value: 'Ethereum' },
  { label: 'Liquidity Lock Duration', value: '6 Months' },
  { label: 'Audit Status', value: 'Pending' },
];

export default function Tokenomics() {
  const [activeIndex, setActiveIndex] = useState(null);

  const total = data.reduce((acc, cur) => acc + cur.value, 0);

  return (
    <section id= 'tokenomics' className="w-full py-16 px-8 md:px-20 bg-gradient-to-b from-[#0f172a] to-[#3b0d60] text-white">
      <h2 className="text-4xl md:text-5xl font-bold text-[#00fff7] mb-12 text-center">
        Tokenomics
      </h2>

      <div className="flex flex-col md:flex-row items-center md:space-x-12">
        {/* Left - Donut Chart */}
        <div className="flex-1 w-full h-80 md:h-96 mb-12 md:mb-0 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                activeIndex={activeIndex}
                activeShape={(props) => {
                  const { cx, cy, midAngle, outerRadius, fill, name, value } = props;
                  const RADIAN = Math.PI / 180;
                  const sin = Math.sin(-RADIAN * midAngle);
                  const cos = Math.cos(-RADIAN * midAngle);
                  const sx = cx + (outerRadius + 10) * cos;
                  const sy = cy + (outerRadius + 10) * sin;

                  return (
                    <motion.g
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      <path
                        d={props.path}
                        fill={fill}
                        stroke="#000000"
                        strokeWidth={2}
                      />
                      {/* Percentage + Label */}
                      <text
                        x={sx}
                        y={sy}
                        fill="white"
                        fontSize={14}
                        textAnchor={cos >= 0 ? 'start' : 'end'}
                        dominantBaseline="central"
                      >
                        {`${name}: ${(value / total * 100).toFixed(1)}%`}
                      </text>
                    </motion.g>
                  );
                }}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  display: 'none', // hide default tooltip
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Right - Stat Cards */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="bg-black/40 backdrop-blur-md rounded-xl p-6 shadow-lg cursor-pointer"
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px #00fff7' }}
            >
              <h4 className="text-sm text-gray-300 mb-2">{stat.label}</h4>
              <p className="text-lg md:text-xl font-bold text-[#00fff7]">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
