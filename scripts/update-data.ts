import { fetchLatestTrends, saveTrendsToFile } from '../src/lib/fetcher';

async function main() {
  try {
    console.log('--- 开始每日数据更新任务 ---');
    const data = await fetchLatestTrends();
    saveTrendsToFile(data);
    console.log('--- 数据更新任务完成 ---');
  } catch (error) {
    console.error('任务失败:', error);
    process.exit(1);
  }
}

main();
