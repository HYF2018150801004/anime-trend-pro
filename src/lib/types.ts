export interface AnimeTrend {
  id: string;
  title: string;
  platform: string[];
  heat: string; // 热度，如 "98.5w" 或 "千万级"
  category: string[]; // 题材，如 ["热血", "修仙"]
  description: string; // 核心看点提炼
  tags: string[];
  lastUpdate: string; // ISO 日期
  status: "rising" | "stable" | "hot";
  targetAudience: string; // 受众画像
  coverImage: string; // 封面图 URL
  sourceUrl: string; // 来源详情链接
}

export interface TrendReport {
  date: string;
  trends: AnimeTrend[];
  weeklySummary: string;
}
