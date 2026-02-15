import React from 'react';
import { AnimeTrend } from '../lib/types';
import Badge from './Badge';
import { Flame, ArrowUpRight, Play } from 'lucide-react';

interface TrendCardProps {
  trend: AnimeTrend;
  rank: number;
}

const TrendCard = ({ trend, rank }: TrendCardProps) => {
  const isBilibili = trend.platform.includes("Bilibili");

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-100 bg-white p-2 transition-all hover:border-indigo-100 hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]">
      {/* Cover Image Area */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-50">
        <div className="absolute top-3 left-3 z-20 flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-sm font-bold text-zinc-900 shadow-sm backdrop-blur-md">
          {rank}
        </div>
        
        {/* Image Container */}
        <div className="flex h-full w-full items-center justify-center transition-transform duration-700 group-hover:scale-105">
          {trend.coverImage ? (
            <img 
              src={trend.coverImage} 
              alt={trend.title} 
              className="h-full w-full object-cover" 
              referrerPolicy={isBilibili ? "no-referrer" : "strict-origin-when-cross-origin"}
              key={trend.coverImage} // 强制 React 在链接变化时重装图片
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-zinc-300">
              <Play size={28} fill="currentColor" />
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-60">Preview</span>
            </div>
          )}
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 right-3 z-20">
          {trend.status === 'hot' && <Badge variant="hot"><Flame size={10} className="mr-1" />爆火</Badge>}
          {trend.status === 'rising' && <Badge variant="rising"><ArrowUpRight size={10} className="mr-1" />上升</Badge>}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {trend.platform.map(p => (
            <Badge key={p} variant="indigo">{p}</Badge>
          ))}
        </div>
        
        <h3 className="mb-2 text-base font-bold text-zinc-900 line-clamp-1">{trend.title}</h3>
        <p className="mb-4 text-xs text-zinc-500 line-clamp-2 leading-relaxed">
          {trend.description}
        </p>

        <div className="flex items-center justify-between border-t border-zinc-50 pt-4">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">当前热度</span>
            <span className="text-sm font-bold text-indigo-600">{trend.heat}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">受众</span>
            <span className="text-xs font-semibold text-zinc-700">{trend.targetAudience}</span>
          </div>
        </div>
      </div>
      
      <a 
        href={trend.sourceUrl || "#"} 
        className="absolute inset-0 z-10"
      />
    </div>
  );
};

export default TrendCard;
