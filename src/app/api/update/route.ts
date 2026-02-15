import { NextResponse } from 'next/server';
import { fetchLatestTrends, saveTrendsToFile } from '@/lib/fetcher';

export async function POST() {
  try {
    console.log('API 触发: 开始更新数据...');
    const data = await fetchLatestTrends();
    saveTrendsToFile(data);
    
    return NextResponse.json({ success: true, message: '数据更新成功', count: data.trends.length });
  } catch (error) {
    console.error('API 更新失败:', error);
    return NextResponse.json({ success: false, error: '更新失败' }, { status: 500 });
  }
}
