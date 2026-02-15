import React from 'react';
import { Calendar, Sparkles } from 'lucide-react';

interface HeroProps {
  summary: string;
  date: string;
}

const Hero = ({ summary, date }: HeroProps) => {
  return (
    <div className="relative mt-16 overflow-hidden pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-24 bg-white">
      {/* Subtle Background Accent */}
      <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-50/50 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-1.5 text-xs font-bold text-zinc-600">
            <Calendar size={14} />
            <span>{date} 趋势周报</span>
          </div>
          
          <h1 className="mb-6 max-w-4xl text-4xl font-black tracking-tight text-zinc-900 sm:text-6xl">
            每日动漫 <span className="text-indigo-600">热门短剧</span> 追踪
          </h1>
          
          <div className="relative mb-8 max-w-2xl">
            <p className="text-lg leading-8 text-zinc-500">
              {summary}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
