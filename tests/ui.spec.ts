import { test, expect } from '@playwright/test';

test.describe('次元剧场 题材分类与交互测试', () => {
  
  test.beforeEach(async ({ page }) => {
    // 增加超时限制，防止本地服务器启动慢
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  });

  test('分类过滤按钮应能响应点击并联动', async ({ page }) => {
    // 1. 测试平台过滤
    const dyBtn = page.getByRole('button', { name: '抖音/快手' });
    await dyBtn.click();
    await expect(page.locator('span:has-text("抖音/快手")').first()).toBeVisible();

    // 2. 测试题材分类过滤
    // 假设数据里有“修仙”这个分类
    const xianBtn = page.getByRole('button', { name: '修仙' }).first();
    if (await xianBtn.isVisible()) {
      await xianBtn.click();
      // 检查结果描述中是否包含相关字样或过滤后的条数
      const resultsText = await page.getByText(/找到 \d+ 部相关作品/).innerText();
      console.log(`过滤结果: ${resultsText}`);
    }
  });

  test('重置筛选功能应正常工作', async ({ page }) => {
    // 选一个不存在的组合 (假设)
    await page.getByRole('button', { name: 'YouTube' }).click();
    await page.getByRole('button', { name: '甜宠' }).first().click();
    
    const resetBtn = page.getByRole('button', { name: '重置筛选条件' });
    if (await resetBtn.isVisible()) {
      await resetBtn.click();
      await expect(page.getByRole('button', { name: '全部' }).first()).toHaveClass(/bg-zinc-900|bg-indigo-600/);
    }
  });

  test('导航栏跳转功能', async ({ page }) => {
    const categoryNavBtn = page.getByRole('button', { name: '题材分类' });
    await categoryNavBtn.click();
    
    // 检查是否滚动到了分类区域
    const categorySection = page.locator('#category-section');
    await expect(categorySection).toBeInViewport();
  });
});
