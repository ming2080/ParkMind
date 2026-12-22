/**
 * 工单配置共享逻辑：工单管理-工单配置页三类派单规则的页签、查询过滤与统计。
 * 三类规则列表分别在 repairWorkOrderConfigs / inspectionWorkOrderConfigs /
 * alarmWorkOrderConfigs 数据模块中，本模块只放共用的过滤与汇总口径。
 */
import type { WorkOrderConfigItem, WorkOrderConfigSummary, WorkOrderConfigTab } from '../types/ibms';

/** 工单配置页签（顺序与页面展示一致） */
export const WORK_ORDER_CONFIG_TABS: WorkOrderConfigTab[] = ['维修工单', '巡检工单', '告警工单'];

/**
 * 按报修类型关键字过滤派单规则，并按更新时间倒序排列。
 * 关键字为空时不过滤，匹配报修类型或接单人。
 */
export function filterWorkOrderConfigs(
  configs: WorkOrderConfigItem[],
  keyword: string,
): WorkOrderConfigItem[] {
  const text = keyword.trim();
  return configs
    .filter((config) => !text || config.repairType.includes(text) || config.assignee.includes(text))
    .sort((a, b) => b.updateTime.localeCompare(a.updateTime));
}

/** 由派单规则汇总统计：规则总数与自动 / 手动派单数均按派单类型计数。 */
export function summarizeWorkOrderConfigs(configs: WorkOrderConfigItem[]): WorkOrderConfigSummary {
  return {
    total: configs.length,
    autoDispatch: configs.filter((config) => config.dispatchType === '自动').length,
    manualDispatch: configs.filter((config) => config.dispatchType === '手动').length,
  };
}
