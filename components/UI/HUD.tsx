
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { Heart, Zap, Trophy, MapPin, Diamond, Rocket, ArrowUpCircle, Shield, Activity, PlusCircle, Play, School, Info } from 'lucide-react';
import { useStore } from '../../store';
import { GameStatus, BRAND_COLORS, ShopItem, RUN_SPEED_BASE, TARGET_WORD } from '../../types';
import { audio } from '../System/Audio';

// Available Shop Items
const SHOP_ITEMS: ShopItem[] = [
    {
        id: 'DOUBLE_JUMP',
        name: 'DOUBLE JUMP',
        description: 'Jump again in mid-air. Essential for high obstacles.',
        cost: 1000,
        icon: ArrowUpCircle,
        oneTime: true
    },
    {
        id: 'MAX_LIFE',
        name: 'MAX LIFE UP',
        description: 'Permanently adds a heart slot and heals you.',
        cost: 1500,
        icon: Activity
    },
    {
        id: 'HEAL',
        name: 'REPAIR KIT',
        description: 'Restores 1 Life point instantly.',
        cost: 1000,
        icon: PlusCircle
    },
    {
        id: 'IMMORTAL',
        name: 'IMMORTALITY',
        description: 'Unlock Ability: Press Space/Tap to be invincible for 5s.',
        cost: 3000,
        icon: Shield,
        oneTime: true
    }
];

const ShopScreen: React.FC = () => {
    const { score, buyItem, closeShop, hasDoubleJump, hasImmortality } = useStore();
    const [items, setItems] = useState<ShopItem[]>([]);

    useEffect(() => {
        let pool = SHOP_ITEMS.filter(item => {
            if (item.id === 'DOUBLE_JUMP' && hasDoubleJump) return false;
            if (item.id === 'IMMORTAL' && hasImmortality) return false;
            return true;
        });

        pool = pool.sort(() => 0.5 - Math.random());
        setItems(pool.slice(0, 3));
    }, []);

    return (
        <div className="absolute inset-0 bg-black/90 z-[100] text-white pointer-events-auto backdrop-blur-md overflow-y-auto">
             <div className="flex flex-col items-center justify-center min-h-full py-8 px-4">
                 <h2 className="text-3xl md:text-4xl font-black text-pink-500 mb-2 font-cyber tracking-widest text-center">BKASH STORE</h2>
                 <div className="flex items-center text-white mb-6 md:mb-8">
                     <span className="text-base md:text-lg mr-2">AVAILABLE BALANCE:</span>
                     <span className="text-xl md:text-2xl font-bold">{score.toLocaleString()}</span>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl w-full mb-8">
                     {items.map(item => {
                         const Icon = item.icon;
                         const canAfford = score >= item.cost;
                         return (
                             <div key={item.id} className="bg-gray-900/80 border border-pink-700/50 p-4 md:p-6 rounded-xl flex flex-col items-center text-center hover:border-pink-500 transition-colors">
                                 <div className="bg-gray-800 p-3 md:p-4 rounded-full mb-3 md:mb-4">
                                     <Icon className="w-6 h-6 md:w-8 md:h-8 text-pink-500" />
                                 </div>
                                 <h3 className="text-lg md:text-xl font-bold mb-2">{item.name}</h3>
                                 <p className="text-gray-400 text-xs md:text-sm mb-4 h-10 md:h-12 flex items-center justify-center">{item.description}</p>
                                 <button 
                                    onClick={() => buyItem(item.id as any, item.cost)}
                                    disabled={!canAfford}
                                    className={`px-4 md:px-6 py-2 rounded font-bold w-full text-sm md:text-base ${canAfford ? 'bg-gradient-to-r from-pink-600 to-rose-600 hover:brightness-110' : 'bg-gray-700 cursor-not-allowed opacity-50'}`}
                                 >
                                     {item.cost} POINTS
                                 </button>
                             </div>
                         );
                     })}
                 </div>

                 <button 
                    onClick={closeShop}
                    className="flex items-center px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold text-lg md:text-xl rounded hover:scale-105 transition-all shadow-[0_0_20px_rgba(226,19,110,0.4)]"
                 >
                     RESUME PAYMENT RUN <Play className="ml-2 w-5 h-5" fill="white" />
                 </button>
             </div>
        </div>
    );
};

export const HUD: React.FC = () => {
  const { score, lives, maxLives, collectedLetters, status, level, restartGame, startGame, gemsCollected, distance, isImmortalityActive, speed } = useStore();
  const [showInstructions, setShowInstructions] = useState(false);
  const target = TARGET_WORD;

  const containerClass = "absolute inset-0 pointer-events-none flex flex-col justify-between p-4 md:p-8 z-50";

  if (status === GameStatus.SHOP) {
      return <ShopScreen />;
  }

  if (status === GameStatus.MENU) {
      if (showInstructions) {
          return (
             <div className="absolute inset-0 bg-black/90 z-[100] text-white pointer-events-auto backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
                 <div className="max-w-lg w-full bg-gray-900 border border-pink-500 rounded-2xl p-6 md:p-8 shadow-[0_0_40px_rgba(226,19,110,0.3)] animate-in zoom-in-95 duration-300 my-auto">
                     <div className="flex items-center justify-center mb-6">
                         <Info className="w-10 h-10 text-pink-500 mr-3" />
                         <h2 className="text-3xl font-black text-white font-cyber tracking-wider">HOW TO PLAY</h2>
                     </div>
                     
                     <div className="space-y-4 mb-8 text-pink-100/90 text-sm md:text-base">
                         <div className="flex items-start">
                             <div className="bg-pink-900/50 p-2 rounded mr-3 mt-1"><ArrowUpCircle className="w-5 h-5 text-pink-400" /></div>
                             <div>
                                 <strong className="text-pink-400 block mb-1">JUMP THE LINES</strong>
                                 Avoid waiting in queues by jumping over red tape barriers.
                             </div>
                         </div>
                         <div className="flex items-start">
                             <div className="bg-pink-900/50 p-2 rounded mr-3 mt-1"><Shield className="w-5 h-5 text-pink-400" /></div>
                             <div>
                                 <strong className="text-pink-400 block mb-1">DODGE OBSTACLES</strong>
                                 Avoid ATMs, crowded counters, and other cash-related hassles.
                             </div>
                         </div>
                         <div className="flex items-start">
                             <div className="bg-pink-900/50 p-2 rounded mr-3 mt-1"><Trophy className="w-5 h-5 text-pink-400" /></div>
                             <div>
                                 <strong className="text-pink-400 block mb-1">COLLECT 'b-K-a-s-h'</strong>
                                 Gather the letters to level up and gain speed!
                             </div>
                         </div>
                     </div>
                     
                     <button 
                         onClick={() => { setShowInstructions(false); startGame(); }}
                         className="w-full py-4 bg-gradient-to-r from-pink-600 to-rose-600 text-white font-black text-xl rounded-lg hover:scale-105 transition-all shadow-lg"
                     >
                         LET'S GO!
                     </button>
                 </div>
             </div>
          );
      }

      return (
          <div className="absolute inset-0 flex items-center justify-center z-[100] bg-black/80 backdrop-blur-sm p-4 pointer-events-auto">
              <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(226,19,110,0.2)] border border-pink-500/30 animate-in zoom-in-95 duration-500">
                
                <div className="relative w-full bg-gray-900">
                     <img 
                      src="assets/landingpage.png" 
                      alt="Game Cover" 
                      className="w-full h-auto block grayscale brightness-50 contrast-125"
                     />
                     
                     <div className="absolute inset-0 bg-gradient-to-t from-pink-900/90 via-black/30 to-transparent"></div>
                     
                     <div className="absolute inset-0 flex flex-col justify-end items-center p-6 pb-8 text-center z-10">
                        <h1 className="text-3xl md:text-5xl font-black text-white mb-2 drop-shadow-[0_0_10px_#E2136E]">SKIP THE LINE</h1>
                        <p className="text-pink-200 text-sm mb-6">Avoid cash obstacles. Pay fees seamlessly.</p>
                        
                        <button 
                          onClick={() => { audio.init(); setShowInstructions(true); }}
                          className="w-full group relative px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-black text-xl rounded-xl hover:bg-white/20 transition-all shadow-[0_0_20px_rgba(226,19,110,0.3)] hover:shadow-[0_0_30px_rgba(226,19,110,0.5)] hover:border-pink-400 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-pink-600/60 to-rose-600/60 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            <span className="relative z-10 tracking-widest flex items-center justify-center">
                                START RUN <Play className="ml-2 w-5 h-5 fill-white" />
                            </span>
                        </button>

                        <p className="text-pink-400/60 text-[10px] md:text-xs font-mono mt-3 tracking-wider">
                            [ ARROWS / SWIPE TO MOVE ]
                        </p>
                     </div>
                </div>
              </div>
          </div>
      );
  }

  if (status === GameStatus.GAME_OVER) {
      return (
          <div className="absolute inset-0 bg-black/95 z-[100] text-white pointer-events-auto backdrop-blur-sm overflow-y-auto flex items-center justify-center">
              <div className="flex flex-col items-center justify-center max-w-xl w-full p-8 border border-pink-500/30 rounded-2xl bg-gray-900/50">
                <h1 className="text-4xl md:text-5xl font-black text-white mb-4 text-center">RUN ENDED</h1>
                
                <div className="bg-pink-600/20 p-6 rounded-xl border border-pink-500/50 mb-8 w-full text-center">
                    <School className="w-12 h-12 text-pink-500 mx-auto mb-3" />
                    <p className="text-lg md:text-xl text-pink-100 font-medium leading-relaxed">
                        You know what, instead of running around and facing obstacles...
                    </p>
                    <p className="text-xl md:text-2xl text-white font-bold mt-4 animate-pulse">
                         Simply use bKash to pay Education fees from your home and Skip the lines.
                    </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 w-full mb-8">
                    <div className="bg-gray-800 p-4 rounded-lg text-center">
                        <div className="text-xs text-gray-400">SCORE</div>
                        <div className="text-xl font-bold">{score.toLocaleString()}</div>
                    </div>
                     <div className="bg-gray-800 p-4 rounded-lg text-center">
                        <div className="text-xs text-gray-400">DISTANCE</div>
                        <div className="text-xl font-bold">{Math.floor(distance)} M</div>
                    </div>
                </div>

                <button 
                  onClick={() => { audio.init(); restartGame(); }}
                  className="px-10 py-4 bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold text-xl rounded-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(226,19,110,0.4)] w-full"
                >
                    TRY AGAIN
                </button>
              </div>
          </div>
      );
  }

  if (status === GameStatus.VICTORY) {
    return (
        <div className="absolute inset-0 bg-gradient-to-b from-pink-900/90 to-black/95 z-[100] text-white pointer-events-auto backdrop-blur-md overflow-y-auto">
            <div className="flex flex-col items-center justify-center min-h-full py-8 px-4">
                <Rocket className="w-16 h-16 md:w-24 md:h-24 text-white mb-4 animate-bounce drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]" />
                <h1 className="text-3xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-200 to-pink-500 mb-6 font-cyber text-center leading-tight">
                    PAYMENT SUCCESSFUL
                </h1>
                
                 <div className="bg-pink-600/20 p-6 md:p-8 rounded-xl border border-pink-500/50 mb-8 max-w-2xl text-center shadow-[0_0_30px_rgba(226,19,110,0.2)]">
                    <School className="w-12 h-12 md:w-16 md:h-16 text-pink-500 mx-auto mb-4" />
                    <p className="text-lg md:text-2xl text-pink-100 font-medium leading-relaxed">
                        You have avoided all lines and hassles!
                    </p>
                    <p className="text-xl md:text-3xl text-white font-bold mt-4">
                         Simply use bKash to pay Education fees from your home and Skip the lines.
                    </p>
                </div>
                
                <div className="bg-black/40 p-6 rounded-xl border border-white/10 w-full max-w-md mb-8">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-400">FINAL SCORE</span>
                        <span className="text-2xl font-bold text-pink-500">{score.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-gray-400">DISTANCE RUN</span>
                        <span className="text-xl font-bold text-white">{Math.floor(distance)} M</span>
                     </div>
                </div>

                <button 
                  onClick={() => { audio.init(); restartGame(); }}
                  className="px-8 md:px-12 py-4 md:py-5 bg-white text-pink-600 font-black text-lg md:text-xl rounded hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] tracking-widest"
                >
                    PLAY AGAIN
                </button>
            </div>
        </div>
    );
  }

  return (
    <div className={containerClass}>
        {/* Top Bar */}
        <div className="flex justify-between items-start w-full">
            <div className="flex flex-col">
                <div className="text-3xl md:text-5xl font-bold text-white drop-shadow-[0_0_10px_#E2136E] font-cyber">
                    {score.toLocaleString()}
                </div>
            </div>
            
            <div className="flex space-x-1 md:space-x-2">
                {[...Array(maxLives)].map((_, i) => (
                    <Heart 
                        key={i} 
                        className={`w-6 h-6 md:w-8 md:h-8 ${i < lives ? 'text-pink-500 fill-pink-500' : 'text-gray-800 fill-gray-800'} drop-shadow-[0_0_5px_#E2136E]`} 
                    />
                ))}
            </div>
        </div>
        
        <div className="absolute top-5 left-1/2 transform -translate-x-1/2 text-sm md:text-lg text-pink-200 font-bold tracking-wider font-mono bg-pink-900/50 px-3 py-1 rounded-full border border-pink-500/30 backdrop-blur-sm z-50">
            LEVEL {level} <span className="text-pink-300 text-xs md:text-sm">/ 3</span>
        </div>

        {isImmortalityActive && (
             <div className="absolute top-24 left-1/2 transform -translate-x-1/2 text-yellow-400 font-bold text-xl md:text-2xl animate-pulse flex items-center drop-shadow-[0_0_10px_gold]">
                 <Shield className="mr-2 fill-yellow-400" /> IMMORTAL
             </div>
        )}

        {/* BKASH Collection Status */}
        <div className="absolute top-16 md:top-24 left-1/2 transform -translate-x-1/2 flex space-x-2 md:space-x-3">
            {target.map((char, idx) => {
                const isCollected = collectedLetters.includes(idx);
                const color = BRAND_COLORS[idx];

                return (
                    <div 
                        key={idx}
                        style={{
                            borderColor: isCollected ? color : 'rgba(255, 255, 255, 0.2)',
                            color: isCollected ? '#000000' : 'rgba(255, 255, 255, 0.5)',
                            boxShadow: isCollected ? `0 0 20px ${color}` : 'none',
                            backgroundColor: isCollected ? color : 'rgba(0, 0, 0, 0.6)'
                        }}
                        className={`w-8 h-10 md:w-10 md:h-12 flex items-center justify-center border-2 font-black text-lg md:text-xl font-cyber rounded-lg transform transition-all duration-300`}
                    >
                        {char}
                    </div>
                );
            })}
        </div>

        {/* Bottom Overlay */}
        <div className="w-full flex justify-end items-end">
             <div className="flex items-center space-x-2 text-pink-400 opacity-70">
                 <Zap className="w-4 h-4 md:w-6 md:h-6 animate-pulse" />
                 <span className="font-mono text-base md:text-xl">SPEED {Math.round((speed / RUN_SPEED_BASE) * 100)}%</span>
             </div>
        </div>
    </div>
  );
};
