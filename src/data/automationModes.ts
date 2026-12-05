/**
 * 组合式空调模式与周期计划数据：设备自控-暖通空调-组合式空调页的模式卡片与周期计划表。
 * 演示数据与 AutomationView 内的模式与周期计划记录口径一致，统计数字均由数据算出。
 */
import type { AutomationMode, CyclePlan, CyclePlanQuery, CyclePlanSummary } from '../types/ibms';

export const INITIAL_AUTOMATION_MODES: AutomationMode[] = [
  { id: 'mode-1', name: '节假日模式', isDefault: true, desc: '节假日期间低负荷变频节能运行' },
  { id: 'mode-2', name: '模式二', isDefault: false, desc: '春秋过渡季舒适性温湿度调节' },
  { id: 'mode-3', name: '模式三', isDefault: false, desc: '夏季大客流高峰强冷自控模式' },
];

export const INITIAL_CYCLE_PLANS: CyclePlan[] = [
  { id: 'plan-01', name: '周期计划01 - 晨间预冷启动', startTime: '2026-11-06 06:30:00', endTime: '2026-11-06 08:30:12', checked: false },
  { id: 'plan-02', name: '周期计划02 - 上午标准办公工况', startTime: '2026-11-06 08:30:00', endTime: '2026-11-06 12:00:15', checked: false },
  { id: 'plan-03', name: '周期计划03 - 午间节能恒温运行', startTime: '2026-11-06 12:00:00', endTime: '2026-11-06 13:30:00', checked: false },
  { id: 'plan-04', name: '周期计划04 - 下午高效新风调节', startTime: '2026-11-06 13:30:00', endTime: '2026-11-06 18:00:20', checked: false },
  { id: 'plan-05', name: '周期计划05 - 傍晚过渡换气排风', startTime: '2026-11-06 18:00:00', endTime: '2026-11-06 20:00:10', checked: false },
  { id: 'plan-06', name: '周期计划06 - 夜间深度节能降耗', startTime: '2026-11-06 20:00:00', endTime: '2026-11-07 06:00:00', checked: false },
  { id: 'plan-07', name: '周期计划07 - 地下车库CO2联动换气', startTime: '2026-11-06 07:00:00', endTime: '2026-11-06 22:00:00', checked: false },
  { id: 'plan-08', name: '周期计划08 - 会议中心专场空调预约', startTime: '2026-11-06 14:00:00', endTime: '2026-11-06 16:30:00', checked: false },
  { id: 'plan-09', name: '周期计划09 - 数据机房恒温精密保障', startTime: '2026-11-06 00:00:00', endTime: '2026-11-06 23:59:59', checked: false },
  { id: 'plan-10', name: '周期计划10 - 周末自适应轮换新风', startTime: '2026-11-08 09:00:00', endTime: '2026-11-08 18:00:00', checked: false },
];

/**
 * 按关键字过滤周期计划。
 * 关键字匹配计划名称（包含匹配）；为空时不过滤。
 */
export function filterCyclePlans(
  plans: CyclePlan[],
  query: CyclePlanQuery,
): CyclePlan[] {
  const keyword = query.keyword.trim();
  return plans.filter((plan) => {
    if (keyword && !plan.name.includes(keyword)) return false;
    return true;
  });
}

/** 由周期计划列表汇总统计：计划总数、已勾选数与未勾选数。 */
export function summarizeCyclePlans(plans: CyclePlan[]): CyclePlanSummary {
  return {
    total: plans.length,
    checked: plans.filter((plan) => plan.checked).length,
    unchecked: plans.filter((plan) => !plan.checked).length,
  };
}
