/**
 * 驾驶舱楼宇空间业态类型：全域楼宇空间业态类型结构分析卡片。
 * 各业态面积与圆环半径均由以下数据给出；总面积、占比与圆环弧长均由数据算出，不再写死在视图里。
 */
import type { SpaceTypeStat } from '../types/ibms';

export const INITIAL_SPACE_TYPES: SpaceTypeStat[] = [
  { name: '出租空间', area: 3000, color: '#f97316', radius: 56 },
  { name: '驻户空间', area: 2500, color: '#8b5cf6', radius: 45 },
  { name: '公共空间', area: 1500, color: '#06b6d4', radius: 34 },
  { name: '其它空间', area: 3000, color: '#22c55e', radius: 23 },
];

/** 由各业态面积汇总总面积（m²）。 */
export function sumSpaceTypeArea(stats: SpaceTypeStat[]): number {
  return stats.reduce((sum, item) => sum + item.area, 0);
}

/** 由业态面积与总面积算出占比字符串（整数百分比）。 */
export function calcSpaceTypeShare(area: number, total: number): string {
  if (total <= 0) return '0%';
  return `${Math.round((area / total) * 100)}%`;
}

/** 由业态占比与圆环半径算出弧线 strokeDasharray（弧长 周长），保留一位小数。 */
export function calcSpaceTypeRingDash(item: SpaceTypeStat, total: number): string {
  const circumference = 2 * Math.PI * item.radius;
  if (total <= 0) return `0 ${circumference.toFixed(1)}`;
  const arc = (item.area / total) * circumference;
  return `${arc.toFixed(1)} ${circumference.toFixed(1)}`;
}
