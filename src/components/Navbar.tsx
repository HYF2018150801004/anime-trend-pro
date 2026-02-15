"use strict";

import { PlayCircle, TrendingUp, Search, RefreshCw, Layers } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const [isUpdating, setIsUpdating] = useState(false);
  const router = useRouter();

  const handleRefresh = async () => {
    if (isUpdating) return;
    setIsUpdating(true);
    
    try {
      const res = await fetch('/api/update', { method: 'POST' });
      if (res.ok) {
        router.refresh(); 
      } else {
        alert('更新失败，请查看控制台日志');
      }
    } catch (error) {
      console.error('请求失败:', error);
    } finally {
      setTimeout(() => setIsUpdating(false), 1000);
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-indigo-600 p-1.5 text-white">
            <PlayCircle size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-900">次元剧场</span>
        </div>

        <div className="hidden items-center gap-8 md:flex text-zinc-600">
          <a href="/" className="flex items-center gap-1 text-sm font-medium text-indigo-600">
            <TrendingUp size={16} />
            今日热门
          </a>
          <button 
            onClick={() => document.getElementById('category-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-zinc-900"
          >
            <Layers size={16} />
            题材分类
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={handleRefresh}
            className={`flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition-all hover:bg-zinc-50 hover:text-indigo-600 ${isUpdating ? 'opacity-70 cursor-wait' : ''}`}
            disabled={isUpdating}
          >
            <RefreshCw size={14} className={isUpdating ? "animate-spin text-indigo-600" : ""} />
            {isUpdating ? '更新中...' : '刷新数据'}
          </button>

          <button className="text-zinc-400 transition-colors hover:text-zinc-600 cursor-pointer" onClick={() => alert('搜索功能开发中...')}>
            <Search size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
