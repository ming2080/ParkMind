/**
 * 驾驶舱统计数据：核心感知设备分类分布与空间网格告警多发区排行。
 * 占比、排行名次与条形比例均由以下数据算出，不再写死在视图里。
 */
import type { DeviceCategoryStat, SpatialAlarmRanking } from '../types/ibms';

export const INITIAL_DEVICE_CATEGORY_STATS: DeviceCategoryStat[] = [
  { name: '摄像头', count: 1545, color: '#06b6d4' },
  { name: '门禁', count: 456, color: '#3b82f6' },
  { name: '空气质量感应器', count: 546, color: '#8b5cf6' },
  { name: '温湿度感应器', count: 320, color: '#ec4899' },
  { name: '车行闸机', count: 210, color: '#eab308' },
  { name: '人行闸机', count: 130, color: '#22c55e' },
  { name: '周界入侵主机', count: 170, color: '#f97316' },
  { name: '其它', count: 150, color: '#64748b' },
];

export const INITIAL_SPATIAL_ALARM_RANKINGS: SpatialAlarmRanking[] = [
  { location: 'T1-2F', count: 28 },
  { location: 'T1-3F', count: 26 },
  { location: 'T1-4F', count: 21 },
  { location: 'T1-5F', count: 16 },
  { location: 'T1-6F', count: 12 },
  { location: 'T3-2F', count: 8 },
  { location: 'T2-2F', count: 6 },
  { location: 'T2-5F', count: 5 },
  { location: 'T3-7F', count: 5 },
  { location: 'T3-1F', count: 4 },
];

/** 由设备分类列表汇总设备总数。 */
export function sumDeviceCategoryCount(stats: DeviceCategoryStat[]): number {
  return stats.reduce((sum, item) => sum + item.count, 0);
}

/** 由分类台数与总数算出占比字符串，保留一位小数。 */
export function calcDeviceCategoryShare(count: number, total: number): string {
  if (total <= 0) return '0.0%';
  return `${((count / total) * 100).toFixed(1)}%`;
}

/** 按告警次数倒序排列空间网格排行，名次由排序位置得出。 */
export function sortSpatialAlarmRankings(
  rankings: SpatialAlarmRanking[],
): SpatialAlarmRanking[] {
  return [...rankings].sort((a, b) => b.count - a.count);
}

/** 取空间网格排行中的最大告警次数，作为条形比例的基准。 */
export function maxSpatialAlarmCount(rankings: SpatialAlarmRanking[]): number {
  if (rankings.length === 0) return 1;
  return Math.max(...rankings.map((item) => item.count));
}
