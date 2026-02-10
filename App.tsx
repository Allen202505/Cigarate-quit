
import React, { useState, useEffect, useCallback } from 'react';
import { Card, Inset, Button, CircleButton } from './components/NeumorphicUI';
import { UserStats, MotivationalMessage } from './types';
import { getMotivationalQuote } from './services/geminiService';

const App: React.FC = () => {
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('zenquit_stats');
    return saved ? JSON.parse(saved) : {
      startDate: null,
      lastCheckInDate: null,
      dailyCigarettes: 10,
      pricePerPack: 25,
      cigarettesPerPack: 20
    };
  });

  const [quote, setQuote] = useState<MotivationalMessage>({
    text: "开始你的清爽生活，就在此刻。",
    author: "ZenQuit"
  });

  const [isLoadingQuote, setIsLoadingQuote] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('zenquit_stats', JSON.stringify(stats));
  }, [stats]);

  // Calculate days passed
  const calculateDays = () => {
    if (!stats.startDate) return 0;
    const start = new Date(stats.startDate).getTime();
    const now = new Date().getTime();
    const diff = now - start;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  };

  const daysPassed = calculateDays();

  // Check if already checked in today
  const isCheckedInToday = () => {
    if (!stats.lastCheckInDate) return false;
    const lastCheck = new Date(stats.lastCheckInDate);
    const today = new Date();
    return (
      lastCheck.getDate() === today.getDate() &&
      lastCheck.getMonth() === today.getMonth() &&
      lastCheck.getFullYear() === today.getFullYear()
    );
  };

  // Load quote on mount or when days change
  const fetchQuote = useCallback(async () => {
    setIsLoadingQuote(true);
    const newQuote = await getMotivationalQuote(daysPassed);
    setQuote(newQuote);
    setIsLoadingQuote(false);
  }, [daysPassed]);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  const handleStart = () => {
    const now = new Date().toISOString();
    setStats(prev => ({ 
      ...prev, 
      startDate: now,
      lastCheckInDate: now // First day auto check-in
    }));
  };

  const handleCheckIn = () => {
    if (isCheckedInToday()) return;
    setStats(prev => ({
      ...prev,
      lastCheckInDate: new Date().toISOString()
    }));
  };

  const handleRelapse = () => {
    if (window.confirm("确认要重新开始吗？诚实面对是成功的第一步。")) {
      const now = new Date().toISOString();
      setStats(prev => ({ 
        ...prev, 
        startDate: now,
        lastCheckInDate: now
      }));
    }
  };

  const moneySaved = (daysPassed * (stats.dailyCigarettes / stats.cigarettesPerPack) * stats.pricePerPack).toFixed(2);
  const avoidedCount = daysPassed * stats.dailyCigarettes;

  const checkedIn = isCheckedInToday();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 pb-12">
      {/* Header */}
      <div className="w-full max-w-md mb-8 flex justify-between items-center">
        <h1 className="text-2xl font-light tracking-widest text-gray-500 uppercase">ZenQuit</h1>
        <CircleButton onClick={() => alert("打卡功能：每天点击一次‘今日无烟’，记录您的坚持。")}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </CircleButton>
      </div>

      {/* Main Counter Card */}
      <Card className="w-full max-w-md mb-8 aspect-square flex flex-col items-center justify-center relative overflow-hidden">
        {!stats.startDate ? (
          <div className="text-center">
            <p className="text-gray-400 mb-6">准备好迎接全新的自己了吗？</p>
            <Button onClick={handleStart} className="text-lg px-10 py-4 bg-green-50 text-green-600 border border-green-100">
              开启戒烟之旅
            </Button>
          </div>
        ) : (
          <>
            <div className="text-center mb-4">
              <span className="text-8xl font-bold text-gray-700 block mb-2">{daysPassed}</span>
              <span className="text-gray-400 tracking-widest uppercase text-sm">已戒烟天数</span>
            </div>
            
            <div className="flex gap-4 mt-6 w-full px-4">
              <Inset className="flex-1 flex flex-col items-center justify-center py-4">
                <span className="text-gray-400 text-[10px] mb-1 uppercase">节省金额</span>
                <span className="text-gray-600 font-semibold text-sm">¥{moneySaved}</span>
              </Inset>
              <Inset className="flex-1 flex flex-col items-center justify-center py-4">
                <span className="text-gray-400 text-[10px] mb-1 uppercase">少抽根数</span>
                <span className="text-gray-600 font-semibold text-sm">{avoidedCount} 支</span>
              </Inset>
            </div>
          </>
        )}
      </Card>

      {/* Check-in Button */}
      {stats.startDate && (
        <div className="w-full max-w-md mb-8 flex flex-col items-center">
          {checkedIn ? (
            <Inset className="w-full py-6 flex items-center justify-center gap-3 text-green-600 opacity-80">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium tracking-wide">今日已打卡，做得好！</span>
            </Inset>
          ) : (
            <button 
              onClick={handleCheckIn}
              className="neu-button w-full py-6 rounded-2xl flex items-center justify-center gap-3 text-gray-600 hover:text-gray-800 transition-all active:scale-[0.99]"
            >
              <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
              </div>
              <span className="font-semibold tracking-wider">今日无烟 · 打卡</span>
            </button>
          )}
        </div>
      )}

      {/* Motivation Section */}
      {stats.startDate && (
        <div className="w-full max-w-md mb-8">
          <Card className="p-8 italic text-center">
            {isLoadingQuote ? (
              <div className="animate-pulse flex flex-col items-center">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ) : (
              <>
                <p className="text-gray-600 text-lg mb-4 leading-relaxed">“{quote.text}”</p>
                <p className="text-gray-400 text-sm">— {quote.author}</p>
              </>
            )}
          </Card>
        </div>
      )}

      {/* Controls */}
      {stats.startDate && (
        <div className="w-full max-w-md flex justify-center gap-6 mt-4">
          <button 
            onClick={handleRelapse} 
            className="text-gray-400 hover:text-red-400 text-xs tracking-widest uppercase transition-colors"
          >
            我不小心复吸了 (重置)
          </button>
        </div>
      )}

      {/* Footer Decoration */}
      <div className="mt-auto pt-12 text-gray-300 text-[10px] tracking-[0.3em] uppercase">
        Stay Pure • Stay Strong
      </div>
    </div>
  );
};

export default App;
