import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  Copy, 
  Check, 
  Flame, 
  ArrowRight, 
  ShieldCheck, 
  Coins, 
  ExternalLink, 
  Award, 
  Cloud, 
  Compass, 
  Sun,
  Menu,
  X
} from 'lucide-react';
import { AngelBlessing } from './components/AngelBlessing';
import { TrenchCalculator } from './components/TrenchCalculator';
import { SolanaSmokeBackground } from './components/SolanaSmokeBackground';

// The Shopify image URL provided by the user
const HERO_IMAGE_URL = 'https://cdn.shopify.com/s/files/1/0967/8087/8151/files/solangel.jpg?v=1783175236';
const CONTRACT_ADDRESS = 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';

export default function App() {
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStoryTab, setActiveStoryTab] = useState<'descent' | 'trenches' | 'bullmarket'>('descent');

  const handleCopyCA = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate simple stable stars for background animation
  const [stars, setStars] = useState<{ id: number; top: string; left: string; size: string; delay: string }[]>([]);
  useEffect(() => {
    const generatedStars = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      delay: `${Math.random() * 5}s`,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div className="min-h-screen bg-[#ffffff] text-slate-900 overflow-x-hidden relative selection:bg-[#9945FF] selection:text-white">
      
      {/* Solana Animated Smoke Background */}
      <SolanaSmokeBackground />
      
      {/* Editorial Glowing Backdrop Elements */}
      <div className="absolute top-0 left-0 right-0 h-[1000px] pointer-events-none overflow-hidden">
        {/* Huge Purple Glow */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#9945FF]/8 rounded-full blur-[160px] animate-pulse-glow"></div>
        {/* Huge Cyan/Green Glow */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#14F195]/8 rounded-full blur-[160px] animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Soft Floating Orbs Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-[#9945FF]/20 rounded-full animate-pulse"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDuration: '3s',
              animationDelay: star.delay,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 border-b border-slate-100 transition-all duration-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#9945FF] to-[#14F195] opacity-75 blur-sm group-hover:opacity-100 transition duration-300"></div>
              <img 
                src={HERO_IMAGE_URL} 
                alt="Solana Angel Logo" 
                className="relative h-11 w-11 rounded-full object-cover border-2 border-[#14F195] shadow-[0_0_15px_rgba(20,241,149,0.3)]"
              />
            </div>
            <div>
              <span className="text-xl md:text-2xl font-black tracking-tighter italic text-slate-900 block">
                SOL<span className="text-[#9945FF]">ANGEL</span>
              </span>
              <span className="text-[9px] font-mono text-[#9945FF] block tracking-widest uppercase">
                $SOLANGEL
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#story" className="text-xs uppercase tracking-widest font-bold text-slate-600 hover:text-[#9945FF] transition-colors">Story</a>
            <a href="#tokenomics" className="text-xs uppercase tracking-widest font-bold text-slate-600 hover:text-[#9945FF] transition-colors">Tokenomics</a>
            <a href="#altar" className="text-xs uppercase tracking-widest font-bold text-slate-600 hover:text-[#9945FF] transition-colors">Blessings Altar</a>
            <a href="#how-to-buy" className="text-xs uppercase tracking-widest font-bold text-slate-600 hover:text-[#9945FF] transition-colors">How To Buy</a>
          </nav>

          {/* Social Icons & Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="https://t.me/SolanaAngelTelegram" /* Dynamic placeholder for Telegram */
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center hover:bg-slate-200 transition-all text-slate-700"
              title="Telegram"
            >
              <Send className="w-5 h-5 fill-current" />
            </a>
            <a 
              href="#how-to-buy"
              className="px-6 py-2 bg-gradient-to-r from-[#9945FF] to-[#14F195] rounded-full text-black font-black uppercase text-xs tracking-tighter hover:opacity-90 transition-all"
            >
              Buy $SOLANGEL
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <a 
              href="https://t.me/SolanaAngelTelegram"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-slate-100 text-[#9945FF] rounded-lg border border-slate-200"
            >
              <Send className="h-4 w-4 fill-current" />
            </a>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-black bg-slate-100 rounded-lg border border-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <a 
                href="#story" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-semibold text-slate-700 hover:text-[#9945FF] py-2"
              >
                Story
              </a>
              <a 
                href="#tokenomics" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-semibold text-slate-700 hover:text-[#9945FF] py-2"
              >
                Tokenomics
              </a>
              <a 
                href="#altar" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-semibold text-slate-700 hover:text-[#9945FF] py-2"
              >
                Blessings Altar
              </a>
              <a 
                href="#how-to-buy" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-semibold text-slate-700 hover:text-[#9945FF] py-2"
              >
                How To Buy
              </a>
              <div className="pt-4 border-t border-slate-100 flex gap-4">
                <a 
                  href="https://t.me/SolanaAngelTelegram" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold rounded-xl text-center border border-slate-200 text-sm flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4 fill-current text-[#9945FF]" />
                  Telegram
                </a>
              </div>
              <a 
                href="#how-to-buy"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center py-3 bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black font-black rounded-xl text-sm"
              >
                BUY $SOLANGEL NOW
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Text Content (7 Columns on large screens) */}
            <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
              
              {/* Badges / Glow Headers */}
              <div className="self-center lg:self-start mb-6 inline-flex items-center gap-2 px-3 py-1 bg-[#9945FF]/10 border border-[#9945FF]/20 rounded-full">
                <span className="w-2 h-2 bg-[#9945FF] rounded-full animate-pulse"></span>
                <span className="text-[#9945FF] text-[10px] font-bold uppercase tracking-widest">The Trenches Have Been Saved</span>
              </div>

              {/* Main Title - Huge Editorial Aesthetic Typography */}
              <h1 className="text-5xl sm:text-7xl md:text-[110px] leading-[0.85] font-black uppercase italic tracking-tighter mb-8 text-slate-900">
                THE<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9945FF] to-[#14F195]">SOLANA</span><br />
                ANGEL
              </h1>

              {/* Caption */}
              <div className="max-w-xl mx-auto lg:mx-0">
                <p className="text-lg md:text-xl font-light text-slate-600 leading-relaxed mb-8 italic">
                  When the trenches grew dark and the rugs grew heavy, Ansem descended from the heavens. Like a divine prophet, he blessed the SOL ecosystem, bringing forth the golden age of the bull market.
                </p>

                {/* Contract Address Interactive Panel */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between mb-8 shadow-sm">
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Contract Address (CA)</span>
                    <span className="font-mono text-xs sm:text-sm text-[#9945FF] font-bold truncate max-w-[200px] sm:max-w-sm">{CONTRACT_ADDRESS}</span>
                  </div>
                  <button
                    onClick={handleCopyCA}
                    className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200 text-slate-800 cursor-pointer"
                    title="Copy Contract"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#14F195]" />
                    ) : (
                      <Copy className="h-4 w-4 opacity-70 hover:opacity-100" />
                    )}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://t.me/SolanaAngelTelegram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 bg-[#14F195] hover:bg-[#10cb7c] text-black font-black uppercase text-xs tracking-widest rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-md shadow-[#14F195]/20 cursor-pointer"
                >
                  <Send className="h-4 w-4 fill-current" />
                  Join Telegram
                </a>
                <a
                  href="#altar"
                  className="w-full sm:w-auto px-8 py-4 bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-800 font-black uppercase text-xs tracking-widest rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Flame className="h-4 w-4 text-[#9945FF] animate-pulse" />
                  Altar Of Blessings
                </a>
              </div>

              {/* Trusted Indicators */}
              <div className="pt-8 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-[10px] font-mono tracking-widest text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#9945FF]" />
                  <span>100% COMMUNITY RENAISSANCE</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#14F195]" />
                  <span>LP TOKENS IMMOLATED</span>
                </div>
              </div>

            </div>

            {/* Hero Image Section (5 Columns on large screens) */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none"></div>

              <div className="w-full max-w-md aspect-square rounded-3xl border border-slate-200 overflow-hidden relative group shadow-[0_0_50px_rgba(153,69,255,0.08)] p-1 bg-slate-50">
                <img 
                  src={HERO_IMAGE_URL} 
                  alt="SolAngel Hero Illustration" 
                  className="w-full h-full object-cover rounded-2xl grayscale-[5%] group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float sticker details */}
                <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col gap-2 p-4 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-md">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-2xl font-black italic tracking-tight text-slate-900">$SOLANGEL</div>
                      <div className="text-[10px] text-[#9945FF] font-bold tracking-widest uppercase">Divine Utility Token</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-slate-900">0/0 TAX</div>
                      <div className="text-[9px] text-slate-500 uppercase tracking-widest">Liquidity Burned</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Spinning circular badge from the Editorial theme */}
              <div className="absolute -top-10 -right-10 w-40 h-40 border border-slate-200 rounded-full hidden md:flex items-center justify-center animate-[spin_20s_linear_infinite] pointer-events-none z-20 bg-white/95 shadow-md">
                <div className="w-[150px] text-[8px] text-[#9945FF] font-black uppercase tracking-[0.35em] text-center leading-relaxed">
                  ★ HEAVENLY ALPHA ★ DIVINE GAINS ★ ANSEM BLESSINGS ★
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="bg-slate-50 py-4 border-y border-slate-100 overflow-hidden relative">
        <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] gap-12 text-sm font-mono tracking-widest text-slate-700">
          <span>★ THE SOLANA ANGEL $SOLANGEL ★</span>
          <span className="text-[#9945FF]">● ANSEM SAVED THE TRENCHES</span>
          <span>● BULL MARKET IS REBORN</span>
          <span className="text-[#00C2FF]">● 0% TAX BLESSINGS</span>
          <span>● MULTIPLY THY BAGS</span>
          <span className="text-[#9945FF]">● CONTRACT RENOUNCED</span>
          <span>★ SOLANGEL TO THE HEAVENS ★</span>
          <span className="text-[#9945FF]">● DEFI PROPHET ANSEM LIVES</span>
          <span>● RUG PULL SHIELD ACTIVE</span>
          <span className="text-[#00C2FF]">● NO TAXES ALWAYS PURE</span>
        </div>
      </div>

      {/* Story Section - The Prophecy of Ansem */}
      <section id="story" className="py-24 relative bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#9945FF] font-mono text-[10px] tracking-[0.2em] uppercase block mb-3">
              THE GOLDEN CHRONICLES
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-slate-900">
              THE CELESTIAL PROPHECY
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Beautiful tabs representing different chapters of the legend */}
            <div className="lg:col-span-5 space-y-4">
              <button
                onClick={() => setActiveStoryTab('descent')}
                className={`w-full text-left p-6 rounded-xl border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                  activeStoryTab === 'descent' 
                    ? 'bg-slate-50 border-[#9945FF] shadow-sm' 
                    : 'bg-slate-50/50 border-slate-100 hover:bg-slate-100'
                }`}
              >
                <div className="p-2 bg-[#9945FF]/10 text-[#9945FF] rounded-lg mt-1 font-bold">I</div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 uppercase tracking-wider">The Divine Descent</h4>
                  <p className="text-xs text-slate-500 mt-1">Ansem leaves the heavenly heights to survey the devastated lands.</p>
                </div>
              </button>

              <button
                onClick={() => setActiveStoryTab('trenches')}
                className={`w-full text-left p-6 rounded-xl border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                  activeStoryTab === 'trenches' 
                    ? 'bg-slate-50 border-[#00C2FF] shadow-sm' 
                    : 'bg-slate-50/50 border-slate-100 hover:bg-slate-100'
                }`}
              >
                <div className="p-2 bg-[#00C2FF]/10 text-[#00C2FF] rounded-lg mt-1 font-bold">II</div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 uppercase tracking-wider">The Salvation</h4>
                  <p className="text-xs text-slate-500 mt-1">Shattering rug-pull demons and blessing weary degen spirits.</p>
                </div>
              </button>

              <button
                onClick={() => setActiveStoryTab('bullmarket')}
                className={`w-full text-left p-6 rounded-xl border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                  activeStoryTab === 'bullmarket' 
                    ? 'bg-slate-50 border-[#14F195] shadow-sm' 
                    : 'bg-slate-50/50 border-slate-100 hover:bg-slate-100'
                }`}
              >
                <div className="p-2 bg-[#14F195]/10 text-[#14F195] rounded-lg mt-1 font-bold">III</div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 uppercase tracking-wider">The Bull Run Era</h4>
                  <p className="text-xs text-slate-500 mt-1">The return of divine multiplier green candles and global euphoria.</p>
                </div>
              </button>
            </div>

            {/* Right side: Detailed tab visual card with matching gradient effect */}
            <div className="lg:col-span-7">
              <div className="relative bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-md overflow-hidden min-h-[360px] flex flex-col justify-between">
                
                {/* Visual back glow reflecting the active tab colors */}
                <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] opacity-10 transition-all duration-700 ${
                  activeStoryTab === 'descent' ? 'bg-[#9945FF]' :
                  activeStoryTab === 'trenches' ? 'bg-[#00C2FF]' : 'bg-[#14F195]'
                }`}></div>

                <div>
                  <AnimatePresence mode="wait">
                    {activeStoryTab === 'descent' && (
                      <motion.div
                        key="descent"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                      >
                        <span className="text-xs font-mono text-[#9945FF] tracking-widest uppercase">Chapter I: The Call of the Heaven</span>
                        <h3 className="text-2xl md:text-3xl font-black italic tracking-tighter text-slate-900 uppercase">The Descent from the Cyber Skies</h3>
                        <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                          The Solana trenches were a wasteland. Pure red candles burned down our dreams, and despair cast a deep shadow over every trading terminal. Devs rugged, and the faith of holders faltered.
                        </p>
                        <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                          Suddenly, the heavens split open. <span className="text-[#9945FF] font-semibold">Ansem, the Trench Savior</span>, descended. Blessed with magnificent glowing wings of neon violet and mint-cyan light, and wearing a floating halo of pure Solana frequency, he set foot in our chats.
                        </p>
                      </motion.div>
                    )}

                    {activeStoryTab === 'trenches' && (
                      <motion.div
                        key="trenches"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                      >
                        <span className="text-xs font-mono text-[#00C2FF] tracking-widest uppercase">Chapter II: Defeating the Jeet Army</span>
                        <h3 className="text-2xl md:text-3xl font-black italic tracking-tighter text-slate-900 uppercase">Cleansing the Red Abyss</h3>
                        <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                          With a powerful wave of his hands, Ansem banned the shadow rugged developers and locked the liquidity pools of righteous tokens. He spoke in absolute prophecies, showing us the true path of conviction.
                        </p>
                        <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                          "Fret not, thy brothers and sisters. For I have blessed this network. We do not fear the dip; we build the monuments of the future," he declared. Instantly, a celestial green light emerged, banishing the rugs and bad actors.
                        </p>
                      </motion.div>
                    )}

                    {activeStoryTab === 'bullmarket' && (
                      <motion.div
                        key="bullmarket"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                      >
                        <span className="text-xs font-mono text-[#14F195] tracking-widest uppercase">Chapter III: The Great Realization</span>
                        <h3 className="text-2xl md:text-3xl font-black italic tracking-tighter text-slate-900 uppercase">The Golden Era Has Returned</h3>
                        <p className="text-slate-600 leading-relaxed text-sm md:text-base font-light">
                          Thanks to the supreme presence of the Solana Angel, a new dawn of prosperity has risen. Global charts are radiating celestial light. The 1000x multiplier is no longer a fable—it is a promise for the faithful.
                        </p>
                        <p className="text-[#9945FF] leading-relaxed text-sm md:text-base font-semibold italic">
                          $SOLANGEL is Ansem's ultimate manifestation. By holding this sacred coin, thou art holding a piece of the angelic shield that guides us straight to the celestial moon.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Micro Action Button at the end of story */}
                <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center text-xs">
                  <span className="font-mono text-slate-500">Scroll down to receive thy holy blessing</span>
                  <a href="#altar" className="text-[#9945FF] hover:text-[#14F195] font-bold flex items-center gap-1 transition">
                    Go to Altar <ArrowRight className="h-3 w-3" />
                  </a>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Hub Section: Altar and Calculator */}
      <section id="altar" className="py-24 relative bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#00C2FF] font-mono text-[10px] tracking-[0.2em] uppercase block mb-3">
              THE CELESTIAL PORTAL
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-slate-900">
              ENGAGE WITH ANSEM'S SHRINE
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AngelBlessing />
            <TrenchCalculator />
          </div>

        </div>
      </section>

      {/* Tokenomics Section */}
      <section id="tokenomics" className="py-24 relative overflow-hidden border-t border-slate-100 bg-white">
        
        {/* Background glow specific to this section */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#14F195]/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#9945FF] font-mono text-[10px] tracking-[0.2em] uppercase block mb-3">
              THE CELESTIAL METRICS
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-slate-900">
              DIVINE TOKENOMICS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 relative overflow-hidden group hover:border-[#9945FF]/40 transition duration-300 shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 text-[#9945FF] mb-4">
                <Coins className="h-6 w-6" />
              </div>
              <span className="block text-xs font-mono text-slate-500 uppercase tracking-widest">Total Supply</span>
              <h3 className="text-2xl font-black font-mono text-slate-900 mt-1">1,000,000,000</h3>
              <p className="text-xs text-slate-500 mt-2">
                1 Billion $SOLANGEL tokens in eternal circulation. No mint authority, no sneaky dev tokens.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 relative overflow-hidden group hover:border-[#00C2FF]/40 transition duration-300 shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 text-[#00C2FF] mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="block text-xs font-mono text-slate-500 uppercase tracking-widest">Transaction Tax</span>
              <h3 className="text-2xl font-black font-mono text-slate-900 mt-1">0% TAXES</h3>
              <p className="text-xs text-slate-500 mt-2">
                Fully tax-free transactions. Transfer thy coins freely with no earthly friction or hidden fees.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 relative overflow-hidden group hover:border-[#14F195]/40 transition duration-300 shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 text-[#14F195] mb-4">
                <Flame className="h-6 w-6 animate-pulse" />
              </div>
              <span className="block text-xs font-mono text-slate-500 uppercase tracking-widest">Liquidity Status</span>
              <h3 className="text-2xl font-black font-mono text-slate-900 mt-1">100% BURNED</h3>
              <p className="text-xs text-slate-500 mt-2">
                Liquidity tokens have been permanently immolated to the fire gods. The rugs have been completely abolished.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 relative overflow-hidden group hover:border-[#9945FF]/40 transition duration-300 shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 text-[#00C2FF] mb-4">
                <Award className="h-6 w-6" />
              </div>
              <span className="block text-xs font-mono text-slate-500 uppercase tracking-widest">Ownership Contract</span>
              <h3 className="text-2xl font-black font-mono text-slate-900 mt-1">RENOUNCED</h3>
              <p className="text-xs text-slate-500 mt-2">
                Contract ownership is safely renounced, belonging to the eternal community of Solana Angels forever.
              </p>
            </div>

          </div>

          {/* Golden Quote Banner */}
          <div className="mt-12 max-w-4xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center shadow-sm">
            <p className="italic text-slate-700 text-sm md:text-base font-medium">
              "Thou shalt not tax the believers. Thou shalt burn the pools of liquidity. Thus, the bull shall thrive." <br />
              <span className="font-mono text-xs text-[#9945FF] not-italic tracking-widest block mt-2 uppercase font-black">
                — ANSEM'S TRENCH MANIFESTO, VERSE I
              </span>
            </p>
          </div>

        </div>
      </section>

      {/* How To Buy (How to Ascend) */}
      <section id="how-to-buy" className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#00C2FF] font-mono text-[10px] tracking-[0.2em] uppercase block mb-3">
              THE ASCENSION PATHWAY
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-slate-900">
              HOW TO SECURE SOLANGEL
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Step 1 */}
            <div className="relative group border-t border-slate-200 pt-6">
              <div className="space-y-3">
                <span className="font-mono text-4xl font-black text-[#9945FF] opacity-50 block">01</span>
                <h4 className="text-lg font-bold text-slate-900 uppercase tracking-wider">Forge a Wallet</h4>
                <p className="text-xs text-slate-600">
                  Download Phantom, Solflare, or thy preferred Solana wallet from the app store or as a browser extension. Set up thy private keys securely.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group border-t border-slate-200 pt-6">
              <div className="space-y-3">
                <span className="font-mono text-4xl font-black text-[#00C2FF] opacity-50 block">02</span>
                <h4 className="text-lg font-bold text-slate-900 uppercase tracking-wider">Gather Solana</h4>
                <p className="text-xs text-slate-600">
                  Purchase Solana ($SOL) on Coinbase, Binance, or thy chosen gateway. Transfer the $SOL into thy newly forged digital wallet.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group border-t border-slate-200 pt-6">
              <div className="space-y-3">
                <span className="font-mono text-4xl font-black text-[#14F195] opacity-50 block">03</span>
                <h4 className="text-lg font-bold text-slate-900 uppercase tracking-wider">Visit Dexes</h4>
                <p className="text-xs text-slate-600">
                  Navigate to jup.ag or raydium.io. Connect thy wallet and paste the sacred contract address <span className="text-[#9945FF] font-mono font-bold break-all">{CONTRACT_ADDRESS}</span>.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative group border-t border-slate-200 pt-6">
              <div className="space-y-3">
                <span className="font-mono text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#14F195] to-[#9945FF] block">04</span>
                <h4 className="text-lg font-bold text-slate-900 uppercase tracking-wider">Ascend to Heaven</h4>
                <p className="text-xs text-slate-600">
                  Swap thy $SOL for $SOLANGEL. Set thy slippage to standard tolerances, confirm the swap, and hold with eternal conviction.
                </p>
              </div>
            </div>

          </div>

          {/* Social and Dex Screener Buttons */}
          <div className="mt-16 flex flex-wrap justify-center gap-4">
            <a 
              href="https://raydium.io" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-6 py-3 bg-slate-50 hover:bg-[#9945FF]/10 rounded-xl text-xs font-mono font-bold text-slate-800 border border-slate-200 flex items-center gap-2 transition cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              SWAP ON RAYDIUM
            </a>
            <a 
              href="https://jup.ag" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-6 py-3 bg-slate-50 hover:bg-[#00C2FF]/10 rounded-xl text-xs font-mono font-bold text-slate-800 border border-slate-200 flex items-center gap-2 transition cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              SWAP ON JUPITER
            </a>
            <a 
              href="https://dexscreener.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-6 py-3 bg-slate-50 hover:bg-[#14F195]/10 rounded-xl text-xs font-mono font-bold text-slate-800 border border-slate-200 flex items-center gap-2 transition cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              VIEW DEXSCREENER
            </a>
          </div>

        </div>
      </section>

      {/* Disclaimer Modal / Banner */}
      <section className="py-12 border-t border-slate-100 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-[10px] sm:text-xs text-slate-600 leading-relaxed max-w-3xl mx-auto">
            <span className="text-slate-800 font-bold uppercase block mb-1">Disclaimer of the Heavens</span>
            $SOLANGEL is a pure memecoin born out of cultural admiration and trench nostalgia. It has no intrinsic value, no formal team, and no financial return guarantees. The story of Ansem's descent is a legendary parody. Do not invest funds thou cannot afford to return to the earth. Hold responsibly.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            
            {/* Brand footer logo */}
            <div className="flex items-center justify-center md:justify-start gap-3">
              <img 
                src={HERO_IMAGE_URL} 
                alt="Solana Angel Footer Logo" 
                className="h-9 w-9 rounded-full object-cover border border-[#9945FF]"
              />
              <div>
                <span className="text-lg font-black tracking-tighter italic text-slate-900 block">SOL<span className="text-[#9945FF]">ANGEL</span></span>
                <span className="text-[10px] font-mono text-[#9945FF] block tracking-wider">$SOLANGEL</span>
              </div>
            </div>

            {/* Quick links */}
            <div className="text-xs font-mono text-slate-500 space-x-6">
              <a href="#story" className="hover:text-[#9945FF] transition">Story</a>
              <a href="#tokenomics" className="hover:text-[#9945FF] transition">Tokenomics</a>
              <a href="#altar" className="hover:text-[#9945FF] transition">Altar</a>
              <a href="#how-to-buy" className="hover:text-[#9945FF] transition">Ascend</a>
            </div>

            {/* Social handles and copy */}
            <div className="flex items-center gap-3">
              <a 
                href="https://t.me/SolanaAngelTelegram" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center hover:bg-[#9945FF]/10 hover:text-[#9945FF] transition-all text-slate-800"
              >
                <Send className="w-4 h-4 fill-current" />
              </a>
            </div>

          </div>

          {/* Deep copyright details */}
          <div className="mt-12 pt-8 border-t border-slate-100 text-center">
            <p className="text-[10px] text-slate-500 font-mono">
              © 2026 THE SOLANA ANGEL ($SOLANGEL). CREATED FOR THE DIAMOND-HAND TRENCH LEGENDS. BLESSED BE THE BULL RUN.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
