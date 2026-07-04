import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Coins, TrendingUp, Compass, Award } from 'lucide-react';

export function TrenchCalculator() {
  const [solAmount, setSolAmount] = useState<number>(1);
  const [multiplier, setMultiplier] = useState<number>(100);

  // Hardcode a fun rate: e.g. 1 SOL = 5,000,000 $SOLANGEL
  const RATE_PER_SOL = 5000000;
  const tokenAmount = solAmount * RATE_PER_SOL;

  // Potential price values
  const currentEstUsdPrice = 0.00003; // Mock placeholder price for fun Calculations
  const totalTokens = tokenAmount;
  const initialValueUsd = solAmount * 150; // Mock 1 SOL = $150 USD
  const targetValueUsd = initialValueUsd * multiplier;

  const getCelestialRank = (mult: number) => {
    if (mult < 10) return { rank: "Trench Pleb", desc: "A minor blessing. Thou art testing the heavenly waters.", icon: "★" };
    if (mult < 50) return { rank: "Ascending Cloud Walker", desc: "Thou hast risen above the basic gravity of jeets.", icon: "★★" };
    if (mult < 500) return { rank: "Trench Saint", desc: "Your faith in Ansem's halo shines brighter than a 1000-watt green candle.", icon: "★★★" };
    return { rank: "Seraphim Elite (Seated Next to Ansem)", desc: "Absolute legendary degen status. Fully ascended to crypto paradise.", icon: "★★★★" };
  };

  const celestialRank = getCelestialRank(multiplier);

  return (
    <div className="relative w-full">
      
      <div className="relative bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <Calculator className="h-5 w-5 text-slate-900" />
          </div>
          <div>
            <h4 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-slate-900">
              Trench Ascension Calculator
            </h4>
            <p className="text-xs text-slate-500">
              Calculate thy divine holdings as $SOLANGEL ascends to the heavens.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-[#9945FF] uppercase tracking-wider mb-2 font-bold">
                Solana Investment (SOL)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={solAmount}
                  onChange={(e) => setSolAmount(Math.max(0.1, parseFloat(e.target.value) || 0))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-slate-900 font-mono focus:outline-none focus:border-[#9945FF] transition duration-300 text-sm"
                />
                <Coins className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-mono text-[#9945FF] uppercase tracking-wider font-bold">
                  Celestial Multiplier
                </label>
                <span className="text-sm font-bold text-[#9945FF] font-mono">{multiplier}x</span>
              </div>
              <input
                type="range"
                min="2"
                max="1000"
                value={multiplier}
                onChange={(e) => setMultiplier(parseInt(e.target.value))}
                className="w-full accent-[#9945FF] bg-slate-100 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>2x (Jeet Floor)</span>
                <span>100x (Holy)</span>
                <span>1000x (Heaven)</span>
              </div>
            </div>
          </div>

          {/* Outputs */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  Thy $SOLANGEL Bag size
                </span>
                <span className="text-2xl font-extrabold text-slate-900 tracking-tight font-mono">
                  {totalTokens.toLocaleString()}
                </span>
                <span className="text-[10px] text-[#9945FF] font-bold block uppercase tracking-widest mt-1">
                  $SOLANGEL Tokens
                </span>
              </div>

              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  Potential Value (Est. $150 SOL)
                </span>
                <span className="text-xl font-extrabold text-slate-900 font-mono block">
                  ${targetValueUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
                <span className="text-[10px] text-slate-500 block">
                  Initial Value: ${initialValueUsd.toLocaleString()} USD
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <span className="text-xl text-[#9945FF] font-bold">{celestialRank.icon}</span>
                <div>
                  <span className="block text-xs font-bold text-[#00C2FF] uppercase tracking-wider">
                    {celestialRank.rank}
                  </span>
                  <p className="text-[11px] text-slate-500 leading-tight">
                    {celestialRank.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
