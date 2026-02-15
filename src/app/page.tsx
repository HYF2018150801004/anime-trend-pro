"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrendCard from "@/components/TrendCard";
import { TrendReport } from "@/lib/types";
import trendsData from "@/data/trends.json";
import { Sparkles, Filter } from "lucide-react";

export default function Home() {
  const data = trendsData as TrendReport;
  
  // 状态管理
  const [platformFilter, setPlatformFilter] = useState("全部");
  const [categoryFilter, setCategoryFilter] = useState("全部");

  // 动态提取所有题材标签
  const allCategories = useMemo(() => {
    const categories = new Set<string>();
    data.trends.forEach(item => {
      item.category.forEach(cat => categories.add(cat));
    });
    return ["全部", ...Array.from(categories)];
  }, [data]);

  // 过滤逻辑
  const filteredTrends = useMemo(() => {
    return data.trends.filter(item => {
      const matchPlatform = platformFilter === "全部" || item.platform.includes(platformFilter);
      const matchCategory = categoryFilter === "全部" || item.category.includes(categoryFilter);
      return matchPlatform && matchCategory;
    });
  }, [platformFilter, categoryFilter, data]);

  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      
      <main className="pb-24">
        <Hero 
          summary={data.weeklySummary} 
          date={data.date} 
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Section */}
          <div id="category-section" className="mb-10 space-y-6 border-b border-zinc-100 pb-8">
            
            {/* 平台筛选 */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 w-20">平台选择</span>
              <div className="flex flex-wrap gap-2">
                {["全部", "Bilibili", "抖音/快手", "YouTube"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setPlatformFilter(tag)}
                    className={`rounded-xl px-4 py-1.5 text-xs font-bold transition-all ${
                      platformFilter === tag 
                        ? "bg-zinc-900 text-white shadow-md" 
                        : "bg-zinc-50 border border-zinc-100 text-zinc-500 hover:bg-zinc-100"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* 题材分类筛选 */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 w-20">题材分类</span>
              <div className="flex flex-wrap gap-2">
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-xl px-4 py-1.5 text-xs font-bold transition-all ${
                      categoryFilter === cat 
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" 
                        : "bg-white border border-zinc-200 text-zinc-600 hover:border-indigo-200 hover:text-indigo-600"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Header */}
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-500">
              <Filter size={16} className="text-zinc-400" />
              找到 {filteredTrends.length} 部相关作品
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
              <Sparkles size={14} className="text-indigo-500" />
              数据最后同步: {data.date}
            </div>
          </div>

          {/* Grid */}
          {filteredTrends.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTrends.map((trend, index) => (
                <TrendCard key={trend.id} trend={trend} rank={index + 1} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-zinc-400 border-2 border-dashed border-zinc-50 rounded-3xl">
              <p className="text-lg font-medium">没找到符合条件的短剧</p>
              <button 
                onClick={() => { setPlatformFilter("全部"); setCategoryFilter("全部"); }} 
                className="mt-4 text-indigo-600 font-bold hover:underline"
              >
                重置筛选条件
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-zinc-50 py-12 bg-zinc-50/50">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-zinc-400">
            个人动漫短剧追踪工具 · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
