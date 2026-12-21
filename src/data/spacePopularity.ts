/**
 * 空间单元通行人气数据：驾驶舱「空间数据」页签的本月通行热度排名。
 * 演示数据与 DashboardView 原内联排名口径一致，名次与楼栋选项均由数据推导。
 */

import type { SpacePopularityRow } from '../types/ibms';

export type { SpacePopularityRow };

export const INITIAL_SPACE_POPULARITY: SpacePopularityRow[] = [
  { room: '1001室', building: 'T1', count: 125 },
  { room: '1002室', building: 'T1', count: 121 },
  { room: '1003室', building: 'T1', count: 89 },
  { room: '1004室', building: 'T1', count: 88 },
  { room: '1005室', building: 'T1', count: 87 },
  { room: '1006室', building: 'T1', count: 56 },
];

/** 按通行次数降序排列并推导名次（同次数保持原顺序）。 */
export function rankSpacePopularity(
  rows: SpacePopularityRow[],
): Array<SpacePopularityRow & { rank: number }> {
  return [...rows]
    .sort((a, b) => b.count - a.count)
    .map((row, index) => ({ ...row, rank: index + 1 }));
}

/** 楼栋筛选选项：由人气数据去重推导，首项为「全部」。 */
export function listSpacePopularityBuildings(rows: SpacePopularityRow[]): string[] {
  return ['全部', ...Array.from(new Set(rows.map((row) => row.building)))];
}

/** 按楼栋真实过滤人气记录，保留全量名次；全部时返回全部。 */
export function filterSpacePopularityByBuilding(
  rows: Array<SpacePopularityRow & { rank: number }>,
  building: string,
): Array<SpacePopularityRow & { rank: number }> {
  if (building === '全部') return rows;
  return rows.filter((row) => row.building === building);
}
