/**
 * 核心出租空间去化数据：驾驶舱「空间数据」页签的招商出租率。
 * 演示数据与 DashboardView 原写死数值口径一致，未出租面积、出租率与仪表盘弧长均由数据推导。
 */

import type { SpaceLease } from '../types/ibms';

export type { SpaceLease };

export const INITIAL_SPACE_LEASE: SpaceLease = {
  totalArea: 3000,
  leasedArea: 2400,
};

/** 未出租面积 = 总面积 - 已出租面积（不小于 0）。 */
export function calcUnleasedArea(lease: SpaceLease): number {
  return Math.max(lease.totalArea - lease.leasedArea, 0);
}

/** 出租率百分比（四舍五入到整数，总面积为 0 时为 0）。 */
export function calcLeaseRatePercent(lease: SpaceLease): number {
  if (lease.totalArea <= 0) return 0;
  return Math.round((lease.leasedArea / lease.totalArea) * 100);
}

/**
 * 240° 速度仪表盘进度弧的 strokeDasharray：
 * 全弧长约 150.8（半径 36 的 240° 弧），进度弧按出租率比例取长，
 * 与原写死值（80% 时 120.6）口径一致。
 */
export function calcLeaseGaugeDash(lease: SpaceLease): string {
  const fullArcLength = 150.8;
  const ratio = lease.totalArea > 0 ? lease.leasedArea / lease.totalArea : 0;
  const progress = Math.min(Math.max(ratio, 0), 1) * fullArcLength;
  return `${progress.toFixed(1)} 226.2`;
}
