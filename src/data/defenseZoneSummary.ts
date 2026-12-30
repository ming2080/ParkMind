/**
 * 图形化控制-防盗告警布防汇总：周界全区布防与入侵逐防区布防共用同一推导口径。
 */
import type { DefenseZoneSummary, GraphicalAlarmNode } from '../types/ibms';

/** 由节点总数与已布防数汇总布防覆盖情况。 */
export function summarizeDefenseZones(total: number, armedCount: number): DefenseZoneSummary {
  const armed = Math.max(0, Math.min(total, armedCount));
  return {
    total,
    armedCount: armed,
    disarmedCount: total - armed,
    armRate: total === 0 ? 0 : Math.round((armed / total) * 100),
  };
}

/** 逐防区布防汇总：按节点 id 读取布防状态计数。 */
export function summarizeZoneArmStates(
  nodes: GraphicalAlarmNode[],
  armStates: Record<string, boolean>,
): DefenseZoneSummary {
  return summarizeDefenseZones(
    nodes.length,
    nodes.filter((node) => armStates[node.id]).length,
  );
}
