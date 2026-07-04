import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, ShieldAlert, Heart, Flame, RefreshCw, Copy, Check } from 'lucide-react';

interface Blessing {
  id: number;
  text: string;
  category: string;
  multiplier: string;
}

const BLESSINGS: Blessing[] = [
  {
    id: 1,
    category: 'Multiply Bags',
    text: "Hearken, child of the trenches! A colossal green candle, tall as the heavens and wide as the Solana blockchain, shall pierce thy chart. Thy bags shall witness a 100x ascension.",
    multiplier: '100x'
  },
  {
    id: 2,
    category: 'Multiply Bags',
    text: "Ansem looks down upon thy conviction and smiles. The angels of liquidity are chanting thy name. Thy wallet shall swell like the rivers of paradise.",
    multiplier: '50x'
  },
  {
    id: 3,
    category: 'Save Rugged Wallet',
    text: "Fret not the bad dev who rugged thee, for they shall rot in the red candle abyss. Ansem has touched thy wallet with $SOLANGEL light, restoring thy lost gains threefold.",
    multiplier: 'Recovery'
  },
  {
    id: 4,
    category: 'Bless Entry',
    text: "Thou hast bought the absolute bottom. The stars have aligned, the whales have finished dumping, and thy entry is blessed by the divine hands of the Solana Angel.",
    multiplier: 'Golden Entry'
  },
  {
    id: 5,
    category: 'Dip Patience',
    text: "The dip is but a temporary test of thy celestial faith. Keep thy hands strong as diamonds, for those who hold through the dark shall inherit the golden bull market.",
    multiplier: 'Diamond Hands'
  },
  {
    id: 6,
    category: 'Trench Protection',
    text: "The Solana Angel wraps his glowing purple and cyan wings around thy funds. No rug pulls, honeypots, or dev dumps shall penetrate this heavenly shield.",
    multiplier: 'Shield'
  },
  {
    id: 7,
    category: 'Jeeder Cure',
    text: "Thy past paper hands are forgiven. Go forth, sell no more at a loss, and let the angelic aura of $SOLANGEL fill thee with infinite diamond energy.",
    multiplier: 'Aura +999'
  }
];

export function AngelBlessing() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [wallet, setWallet] = useState<string>('');
  const [currentBlessing, setCurrentBlessing] = useState<Blessing | null>(null);
  const [isBlessing, setIsBlessing] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const categories = ['All', 'Multiply Bags', 'Save Rugged Wallet', 'Bless Entry', 'Dip Patience'];

  const handleReceiveBlessing = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBlessing(true);
    setCurrentBlessing(null);

    // Simulate holy incubation
    setTimeout(() => {
      const filtered = selectedCategory === 'All' 
        ? BLESSINGS 
        : BLESSINGS.filter(b => b.category === selectedCategory);
      
      const random = filtered[Math.floor(Math.random() * filtered.length)];
      setCurrentBlessing(random);
      setIsBlessing(false);
    }, 1200);
  };

  const copyBlessing = () => {
    if (!currentBlessing) return;
    const textToCopy = `"${currentBlessing.text}" — Blessed by the Solana Angel ($SOLANGEL) ★`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="altar-section" className="relative w-full">
      
      <div className="relative bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-md">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center p-3 bg-slate-50 rounded-full border border-slate-200 mb-3 animate-float">
            <Sparkles className="h-6 w-6 text-[#9945FF]" />
          </div>
          <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-slate-900">
            The Altar of Ansem
          </h3>
          <p className="text-slate-500 text-xs mt-1 max-w-md mx-auto">
            Input thy name or wallet address to invoke the grace of the Solana Angel and receive thy trench prophecy.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black border-transparent shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <form onSubmit={handleReceiveBlessing} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={wallet}
              onChange={(e) => setWallet(e.target.value)}
              placeholder="e.g. DiamondHands / Phantom Address"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#9945FF] focus:ring-1 focus:ring-[#9945FF] transition duration-300 text-xs text-center font-bold tracking-wider"
            />
          </div>

          <button
            type="submit"
            disabled={isBlessing}
            className="w-full bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black font-black uppercase tracking-widest py-3 px-6 rounded-xl transition duration-300 flex items-center justify-center gap-2 text-xs cursor-pointer disabled:opacity-50"
          >
            {isBlessing ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin text-black" />
                <span>Invoking Celestial Rays...</span>
              </>
            ) : (
              <>
                <Flame className="h-4 w-4 text-black animate-pulse" />
                <span>Receive Ansem's Blessing</span>
              </>
            )}
          </button>
        </form>

        {/* Blessing Output Box */}
        <AnimatePresence mode="wait">
          {currentBlessing && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden"
            >
              {/* Neon corner lines */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#14F195]"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00C2FF]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#9945FF]"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#14F195]"></div>

              <div className="flex justify-between items-start gap-4 mb-2">
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#14F195]/10 text-[#14F195] border border-[#14F195]/20 uppercase tracking-widest">
                  {currentBlessing.category}
                </span>
                <span className="text-[10px] font-mono text-[#00C2FF] font-semibold tracking-wider">
                  {currentBlessing.multiplier}
                </span>
              </div>

              {wallet && (
                <p className="text-[#9945FF] font-mono text-xs mb-2 font-bold">
                  To: <span className="underline decoration-[#9945FF]">{wallet}</span>
                </p>
              )}

              <p className="text-slate-800 leading-relaxed text-sm italic py-2 md:text-base">
                "{currentBlessing.text}"
              </p>

              <div className="mt-3 flex justify-end gap-2">
                <button
                  onClick={copyBlessing}
                  className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-[#9945FF] hover:text-[#14F195] transition bg-slate-100 py-1 px-3 rounded border border-slate-200 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#14F195]" />
                      <span className="text-[#14F195]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Share Blessing</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fun static trust quote at bottom */}
        <div className="mt-4 text-center">
          <p className="text-[10px] text-slate-500 font-mono tracking-wider">
            ★ OVER 420,000 SOULS BLESSED IN THE TRENCHES ★
          </p>
        </div>
      </div>
    </div>
  );
}
