import React, { useState, useEffect } from 'react';
import { Terminal, Shield, Wifi, Radio } from 'lucide-react';

const SystemTelemetry = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' IST'
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden lg:flex fixed bottom-6 left-6 z-40 items-center gap-4 px-4 py-2.5 rounded-full editorial-card border border-white/10 text-xs font-mono text-zinc-400 shadow-2xl">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#d4ff32] animate-pulse" />
        <span className="text-white font-medium">SYS: ONLINE</span>
      </div>

      <span className="w-px h-3.5 bg-white/10" />

      <span>19.1383° N, 77.3210° E</span>

      <span className="w-px h-3.5 bg-white/10" />

      <span className="text-zinc-200">{time || 'UTC+05:30'}</span>

      <span className="w-px h-3.5 bg-white/10" />

      <span className="text-[#d4ff32]">ACCEPTING WORK</span>
    </div>
  );
};

export default SystemTelemetry;
