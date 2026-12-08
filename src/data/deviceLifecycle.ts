/**
 * 驾驶舱设备运行役龄：设备运行役龄与健康评估卡片。
 * 各分类役龄、柱高段数均由以下数据给出；平均役龄、设计寿命占比与役龄评估均由数据算出，不再写死在视图里。
 */
import type { DeviceLifecycleStat, DeviceLifecycleSummary } from '../types/ibms';

/** 设备设计寿命基准（年），役龄柱共 24 段、每段对应 4 个月。 */
export const BASELINE_LIFESPAN_YEARS = 8;

/** 役龄柱段数上限。 */
export const TOTAL_LIFECYCLE_SEGMENTS = 24;

export const INITIAL_DEVICE_LIFECYCLE: DeviceLifecycleStat[] = [
  { name: '人行闸机', years: 8, months: 0, segments: 24, totalSegments: 24, color: '#06b6d4' },
  { name: '车行闸机', years: 4, months: 0, segments: 14, totalSegments: 24, color: '#06b6d4' },
  { name: '周界入侵...', years: 3, months: 2, segments: 10, totalSegments: 24, color: '#06b6d4' },
  { name: '摄像头', years: 3, months: 2, segments: 10, totalSegments: 24, color: '#06b6d4' },
  { name: '门禁', years: 3, months: 2, segments: 10, totalSegments: 24, color: '#06b6d4' },
  { name: '其它', years: 3, months: 2, segments: 10, totalSegments: 24, color: '#06b6d4' },
];

/** 由役龄段数与段数上限算出柱高百分比（0–100）。 */
export function calcLifecycleHeightPercent(item: DeviceLifecycleStat): number {
  if (item.totalSegments <= 0) return 0;
  return Math.min(100, Math.round((item.segments / item.totalSegments) * 100));
}

/** 把役龄格式化为「X年Y月」，供卡片柱顶展示。 */
export function formatDeviceLifecycleDuration(item: DeviceLifecycleStat): string {
  return `${item.years}年${item.months}月`;
}

/** 由各分类役龄汇总：平均役龄、占设计寿命比例与役龄评估。 */
export function summarizeDeviceLifecycle(
  stats: DeviceLifecycleStat[],
): DeviceLifecycleSummary {
  if (stats.length === 0) {
    return { averageYears: 0, averageMonths: 0, averageShare: 0, health: '良好' };
  }
  const totalMonths = stats.reduce((sum, item) => sum + item.years * 12 + item.months, 0);
  const averageMonthsTotal = totalMonths / stats.length;
  const averageYears = Math.floor(averageMonthsTotal / 12);
  const averageMonths = Math.round(averageMonthsTotal % 12);
  const averageShare = averageMonthsTotal / (BASELINE_LIFESPAN_YEARS * 12);
  return {
    averageYears,
    averageMonths,
    averageShare,
    health: averageShare <= 0.6 ? '良好' : '关注',
  };
}
