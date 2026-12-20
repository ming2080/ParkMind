/**
 * 室内照明回路数据：设备自控-智慧照明-室内照明页的回路列表与统计。
 * 演示数据与 AutomationView 内的室内照明回路记录口径一致，统计数字均由数据算出。
 */

import type { IndoorLight, IndoorLightFilter, IndoorLightSummary } from '../types/ibms';

export type { IndoorLight, IndoorLightFilter, IndoorLightSummary };

export const INITIAL_INDOOR_LIGHTS: IndoorLight[] = [
  { id: 'l-1', name: '1号楼 1层大堂智能照明回路', brightness: 85, power: true, mode: '自动' },
  { id: 'l-2', name: '1号楼 2层办公区走廊照明', brightness: 70, power: true, mode: '定时' },
  { id: 'l-3', name: '2号楼 1层接待大厅艺术吊灯', brightness: 90, power: true, mode: '手动' },
  { id: 'l-4', name: '2号楼 2层会议室恒照度回路', brightness: 60, power: true, mode: '自动' },
  { id: 'l-5', name: '3号楼 地下车库行车道应急照明', brightness: 100, power: true, mode: '常亮' },
  { id: 'l-6', name: '1号楼 3层高管会议室调光回路', brightness: 75, power: true, mode: '自动' },
  { id: 'l-7', name: '2号楼 3层员工餐厅照明回路', brightness: 80, power: true, mode: '定时' },
  { id: 'l-8', name: '3号楼 1层展厅艺术射灯回路', brightness: 95, power: true, mode: '手动' },
  { id: 'l-9', name: '园区中央连廊景观照明回路', brightness: 85, power: true, mode: '光控' },
  { id: 'l-10', name: '地下车库停车位区域照明回路', brightness: 50, power: true, mode: '雷达感应' },
];

/** 由室内照明回路列表汇总统计：回路总数、已开启数与已开启回路平均亮度。 */
export function summarizeIndoorLights(lights: IndoorLight[]): IndoorLightSummary {
  const poweredOn = lights.filter((light) => light.power);
  const avgBrightness = poweredOn.length > 0
    ? Math.round(poweredOn.reduce((sum, light) => sum + light.brightness, 0) / poweredOn.length)
    : 0;
  return {
    total: lights.length,
    poweredOn: poweredOn.length,
    avgBrightness,
  };
}

/** 室内照明控制模式选项：由回路数据去重推导，首项为「全部」。 */
export function listIndoorLightModes(lights: IndoorLight[]): string[] {
  return ['全部', ...Array.from(new Set(lights.map((light) => light.mode)))];
}

/** 按关键字（名称/模式）、控制模式与开关状态真实过滤室内照明回路。 */
export function filterIndoorLights(lights: IndoorLight[], filter: IndoorLightFilter): IndoorLight[] {
  const keyword = (filter.keyword ?? '').trim();
  return lights.filter((light) => {
    if (keyword && !light.name.includes(keyword) && !light.mode.includes(keyword)) return false;
    if (filter.mode && filter.mode !== '全部' && light.mode !== filter.mode) return false;
    if (filter.power === '已开启' && !light.power) return false;
    if (filter.power === '已关闭' && light.power) return false;
    return true;
  });
}
