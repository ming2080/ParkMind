/**
 * 液位告警数据：环境告警-液位告警页的列表、查询过滤与统计。
 * 演示数据与 AlarmsView 内的液位告警记录口径一致，统计数字均由数据算出。
 */
import type { LiquidLevelAlarm, LiquidLevelAlarmQuery, LiquidLevelAlarmSummary } from '../types/ibms';
import asianMaleImg from '../assets/images/asian_male_portrait_1794054874770.jpg';
import asianFemaleImg from '../assets/images/asian_female_portrait_1794054893192.jpg';
import asianGlassesImg from '../assets/images/asian_man_glasses_1794054909500.jpg';

export const INITIAL_LIQUID_LEVEL_ALARMS: LiquidLevelAlarm[] = [

    { id: 'liq-1', code: 'LIQ-20261106-001', type: '液位告警', deviceName: '消防水池超声波液位计', location: 'B2消防水泵房', measuredValue: '3.8m', safeThreshold: '1.8m - 3.2m', maxCapacity: '4.5m', fillPercent: 84, anomalyState: '高位溢水预警', triggerTime: '2026-11-06 16:40', status: '未处理', snapshot: asianFemaleImg },
    { id: 'liq-2', code: 'LIQ-20261106-002', type: '液位告警', deviceName: '生活水箱液位变送器', location: 'T1-屋顶水箱间', measuredValue: '0.4m', safeThreshold: '1.2m - 2.8m', maxCapacity: '3.0m', fillPercent: 13, anomalyState: '低位缺水预警', triggerTime: '2026-11-06 13:20', status: '已处理', snapshot: asianMaleImg },
    { id: 'liq-3', code: 'LIQ-20261105-003', type: '液位告警', deviceName: '集水井水位开关01', location: 'B2底板集水坑1#', measuredValue: '1.6m', safeThreshold: '0.3m - 1.0m', maxCapacity: '2.0m', fillPercent: 80, anomalyState: '集水井水满警戒', triggerTime: '2026-11-05 17:15', status: '未处理', snapshot: asianGlassesImg },
    { id: 'liq-4', code: 'LIQ-20261105-004', type: '液位告警', deviceName: '膨胀水箱液位控制器', location: 'T2-屋顶暖通机房', measuredValue: '2.5m', safeThreshold: '0.8m - 2.0m', maxCapacity: '2.8m', fillPercent: 89, anomalyState: '高液位溢流', triggerTime: '2026-11-05 09:50', status: '已处理', snapshot: asianFemaleImg },
    { id: 'liq-5', code: 'LIQ-20261104-005', type: '液位告警', deviceName: '污水池浮球液位计', location: '园区污水处理站', measuredValue: '4.2m', safeThreshold: '1.0m - 3.5m', maxCapacity: '5.0m', fillPercent: 84, anomalyState: '污水超限临界', triggerTime: '2026-11-04 15:10', status: '已处理', snapshot: asianMaleImg },
    { id: 'liq-6', code: 'LIQ-20261104-006', type: '液位告警', deviceName: '雨水池液位计02', location: 'B1景观水池旁', measuredValue: '2.9m', safeThreshold: '0.5m - 2.2m', maxCapacity: '3.5m', fillPercent: 82, anomalyState: '雨水积水过高', triggerTime: '2026-11-04 11:05', status: '未处理', snapshot: asianGlassesImg },
    { id: 'liq-7', code: 'LIQ-20261103-007', type: '液位告警', deviceName: '冷却塔水盘液位开关', location: 'T3-屋顶冷却塔', measuredValue: '0.2m', safeThreshold: '0.6m - 1.2m', maxCapacity: '1.5m', fillPercent: 13, anomalyState: '低位缺水预警', triggerTime: '2026-11-03 16:30', status: '已处理', snapshot: asianFemaleImg },
    { id: 'liq-8', code: 'LIQ-20261103-008', type: '液位告警', deviceName: '隔油池雷达液位计', location: 'T1-B1厨房隔油池', measuredValue: '1.8m', safeThreshold: '0.4m - 1.2m', maxCapacity: '2.0m', fillPercent: 90, anomalyState: '油脂液位满溢', triggerTime: '2026-11-03 08:40', status: '已处理', snapshot: asianMaleImg },
    { id: 'liq-9', code: 'LIQ-20261102-009', type: '液位告警', deviceName: '电缆沟水沉淀池探测器', location: 'B2高压电缆沟', measuredValue: '0.8m', safeThreshold: '0.0m - 0.2m', maxCapacity: '1.0m', fillPercent: 80, anomalyState: '电缆沟严重积水', triggerTime: '2026-11-02 14:00', status: '未处理', snapshot: asianGlassesImg },
    { id: 'liq-10', code: 'LIQ-20261101-010', type: '液位告警', deviceName: '软化水箱液位探针', location: '锅炉房水处理间', measuredValue: '0.3m', safeThreshold: '1.0m - 2.5m', maxCapacity: '3.0m', fillPercent: 10, anomalyState: '软水储备不足', triggerTime: '2026-11-01 10:15', status: '已处理', snapshot: asianFemaleImg },
    { id: 'liq-11', code: 'LIQ-20261031-011', type: '液位告警', deviceName: '高压电缆井潜水泵浮球', location: 'B2电缆夹层坑', measuredValue: '1.2m', safeThreshold: '0.2m - 0.5m', maxCapacity: '1.5m', fillPercent: 80, anomalyState: '集水满溢报警', triggerTime: '2026-10-31 16:50', status: '未处理', snapshot: asianMaleImg },
    { id: 'liq-12', code: 'LIQ-20261031-012', type: '液位告警', deviceName: '蓄冰冷槽液位指示器', location: 'B2制冷站蓄冰池', measuredValue: '4.8m', safeThreshold: '2.0m - 4.2m', maxCapacity: '5.0m', fillPercent: 96, anomalyState: '蓄冰融水高位', triggerTime: '2026-10-31 11:10', status: '已处理', snapshot: asianGlassesImg },
    { id: 'liq-13', code: 'LIQ-20261030-013', type: '液位告警', deviceName: '喷泉地下中速水箱', location: '园区中庭地库', measuredValue: '0.5m', safeThreshold: '1.5m - 3.0m', maxCapacity: '3.5m', fillPercent: 14, anomalyState: '补水欠压低位', triggerTime: '2026-10-30 17:25', status: '已处理', snapshot: asianFemaleImg },
    { id: 'liq-14', code: 'LIQ-20261030-014', type: '液位告警', deviceName: '冷凝水集水箱液位开关', location: 'T1-3F空调机房', measuredValue: '0.9m', safeThreshold: '0.1m - 0.5m', maxCapacity: '1.0m', fillPercent: 90, anomalyState: '凝结水排水不畅', triggerTime: '2026-10-30 09:15', status: '未处理', snapshot: asianMaleImg },
    { id: 'liq-15', code: 'LIQ-20261029-015', type: '液位告警', deviceName: '柴油发电机日用油箱位计', location: '柴油发电机房', measuredValue: '0.25m', safeThreshold: '0.5m - 1.2m', maxCapacity: '1.5m', fillPercent: 16, anomalyState: '燃油储存过低', triggerTime: '2026-10-29 18:40', status: '已处理', snapshot: asianGlassesImg },
    { id: 'liq-16', code: 'LIQ-20261029-016', type: '液位告警', deviceName: '消防喷淋补水箱液位计', location: 'T2-屋顶水箱间', measuredValue: '3.6m', safeThreshold: '1.8m - 3.0m', maxCapacity: '4.0m', fillPercent: 90, anomalyState: '溢流预警', triggerTime: '2026-10-29 08:30', status: '已处理', snapshot: asianFemaleImg },
    { id: 'liq-17', code: 'LIQ-20261028-017', type: '液位告警', deviceName: '地下二层污水集水坑03', location: 'B2卸货区后勤', measuredValue: '1.7m', safeThreshold: '0.3m - 1.0m', maxCapacity: '2.0m', fillPercent: 85, anomalyState: '污水满溢报警', triggerTime: '2026-10-28 15:55', status: '未处理', snapshot: asianMaleImg },
    { id: 'liq-18', code: 'LIQ-20261028-018', type: '液位告警', deviceName: '中水回用储存池液位', location: '污水处理机房', measuredValue: '0.6m', safeThreshold: '1.5m - 4.0m', maxCapacity: '4.5m', fillPercent: 13, anomalyState: '中水低位缺水', triggerTime: '2026-10-28 10:40', status: '已处理', snapshot: asianGlassesImg },
    { id: 'liq-19', code: 'LIQ-20261027-019', type: '液位告警', deviceName: '空调膨胀水箱液位传感器', location: 'T3-屋顶暖通房', measuredValue: '2.6m', safeThreshold: '0.8m - 2.0m', maxCapacity: '2.8m', fillPercent: 92, anomalyState: '高位溢水预警', triggerTime: '2026-10-27 16:30', status: '未处理', snapshot: asianFemaleImg },
    { id: 'liq-20', code: 'LIQ-20261027-020', type: '液位告警', deviceName: '厨余垃圾渗滤液收集槽', location: 'T1-B1垃圾站', measuredValue: '1.4m', safeThreshold: '0.2m - 0.8m', maxCapacity: '1.5m', fillPercent: 93, anomalyState: '渗滤液极高报警', triggerTime: '2026-10-27 11:00', status: '已处理', snapshot: asianMaleImg },
    { id: 'liq-21', code: 'LIQ-20261026-021', type: '液位告警', deviceName: '生活饮用水高位水箱', location: 'T2-顶层水箱', measuredValue: '0.5m', safeThreshold: '1.5m - 3.5m', maxCapacity: '4.0m', fillPercent: 12, anomalyState: '低位供水预警', triggerTime: '2026-10-26 19:20', status: '已处理', snapshot: asianGlassesImg },
    { id: 'liq-22', code: 'LIQ-20261026-022', type: '液位告警', deviceName: '室外消防水池2#组', location: '园区西侧地下室外', measuredValue: '4.1m', safeThreshold: '2.0m - 3.5m', maxCapacity: '4.5m', fillPercent: 91, anomalyState: '高位溢水预警', triggerTime: '2026-10-26 13:15', status: '未处理', snapshot: asianFemaleImg },
    { id: 'liq-23', code: 'LIQ-20261025-023', type: '液位告警', deviceName: '除盐水高位存储罐', location: '锅炉补水间', measuredValue: '0.4m', safeThreshold: '1.2m - 3.0m', maxCapacity: '3.2m', fillPercent: 12, anomalyState: '低位缺水预警', triggerTime: '2026-10-25 17:40', status: '已处理', snapshot: asianMaleImg },
    { id: 'liq-24', code: 'LIQ-20261025-024', type: '液位告警', deviceName: '车库防汛排涝集水井', location: 'B1坡道集水坑', measuredValue: '1.8m', safeThreshold: '0.4m - 1.2m', maxCapacity: '2.0m', fillPercent: 90, anomalyState: '排涝超水位预警', triggerTime: '2026-10-25 09:50', status: '未处理', snapshot: asianGlassesImg },
    { id: 'liq-25', code: 'LIQ-20261024-025', type: '液位告警', deviceName: '酸碱中和池液位探针', location: '实验室废水处理间', measuredValue: '2.3m', safeThreshold: '0.5m - 1.8m', maxCapacity: '2.5m', fillPercent: 92, anomalyState: '溢满报警', triggerTime: '2026-10-24 14:10', status: '已处理', snapshot: asianFemaleImg },
];

/**
 * 按触发日期区间与关键字过滤液位告警，并按触发时间倒序排列。
 * 关键字匹配设备名称、告警编号、设备位置或异常状态（包含匹配）；任一条件为空时该条件不过滤。
 */
export function filterLiquidLevelAlarms(
  alarms: LiquidLevelAlarm[],
  query: LiquidLevelAlarmQuery,
): LiquidLevelAlarm[] {
  const keyword = query.keyword.trim();
  return alarms
    .filter((alarm) => {
      const date = alarm.triggerTime.slice(0, 10);
      if (keyword && !alarm.deviceName.includes(keyword) && !alarm.code.includes(keyword) && !alarm.location.includes(keyword) && !alarm.anomalyState.includes(keyword)) return false;
      if (query.startDate && date < query.startDate) return false;
      if (query.endDate && date > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.triggerTime.localeCompare(a.triggerTime));
}

/** 由液位告警列表汇总统计：告警总数、已处理数与未处理数。 */
export function summarizeLiquidLevelAlarms(
  alarms: LiquidLevelAlarm[],
): LiquidLevelAlarmSummary {
  return {
    total: alarms.length,
    handledCount: alarms.filter((alarm) => alarm.status === '已处理').length,
    unhandledCount: alarms.filter((alarm) => alarm.status === '未处理').length,
  };
}
