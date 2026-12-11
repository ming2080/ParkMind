/**
 * 图形化控制-室外照明回路数据：智慧照明-景观照明与泛光照明页的回路节点。
 * 节点坐标与默认状态与原型截图一致；初始开关状态与统计数字均由以下数据算出。
 */
import type { FloodLightingNode, LandscapeLightingNode, OutdoorLightingSummary } from '../types/ibms';

export const LANDSCAPE_LIGHTING_NODES: LandscapeLightingNode[] = [
  { id: 'll-01', name: '室外景观照明01', code: 'B01_F02_003_Canner_00036', typeId: 'DTY_Aprow', x: 56.8, y: 19.4, faultAlarm: 0, manualAuto: 0, defaultState: '开' },
  { id: 'll-02', name: '室外景观照明02', code: 'B01_F02_003_Canner_00037', typeId: 'DTY_Aprow', x: 46.8, y: 23.4, faultAlarm: 0, manualAuto: 0, defaultState: '开' },
  { id: 'll-03', name: '室外景观照明03', code: 'B01_F02_003_Canner_00038', typeId: 'DTY_Aprow', x: 31.8, y: 29.5, faultAlarm: 0, manualAuto: 0, defaultState: '开' },
  { id: 'll-04', name: '室外景观照明04', code: 'B01_F02_003_Canner_00039', typeId: 'DTY_Aprow', x: 20.3, y: 34.3, faultAlarm: 0, manualAuto: 0, defaultState: '开' },
  { id: 'll-05', name: '室外景观照明05', code: 'B01_F02_003_Canner_00040', typeId: 'DTY_Aprow', x: 26.0, y: 44.5, faultAlarm: 0, manualAuto: 0, defaultState: '开' },
  { id: 'll-06', name: '室外景观照明06', code: 'B01_F02_003_Canner_00041', typeId: 'DTY_Aprow', x: 31.8, y: 54.2, faultAlarm: 0, manualAuto: 0, defaultState: '开' },
  { id: 'll-07', name: '室外景观照明07', code: 'B01_F02_003_Canner_00042', typeId: 'DTY_Aprow', x: 36.8, y: 63.8, faultAlarm: 0, manualAuto: 0, defaultState: '开' },
  { id: 'll-08', name: '室外景观照明08', code: 'B01_F02_003_Canner_00043', typeId: 'DTY_Aprow', x: 42.8, y: 73.0, faultAlarm: 0, manualAuto: 0, defaultState: '开' },
  { id: 'll-09', name: '室外景观照明09', code: 'B01_F02_003_Canner_00044', typeId: 'DTY_Aprow', x: 56.4, y: 61.8, faultAlarm: 0, manualAuto: 0, defaultState: '关' },
  { id: 'll-10', name: '室外景观照明10', code: 'B01_F02_003_Canner_00045', typeId: 'DTY_Aprow', x: 76.5, y: 45.8, faultAlarm: 0, manualAuto: 0, defaultState: '关' },
  { id: 'll-11', name: '室外景观照明11', code: 'B01_F02_003_Canner_00046', typeId: 'DTY_Aprow', x: 87.8, y: 36.5, faultAlarm: 0, manualAuto: 0, defaultState: '关' },
  { id: 'll-12', name: '室外景观照明12', code: 'B01_F02_003_Canner_00047', typeId: 'DTY_Aprow', x: 76.8, y: 30.2, faultAlarm: 0, manualAuto: 0, defaultState: '关' },
  { id: 'll-13', name: '室外景观照明13', code: 'B01_F02_003_Canner_00048', typeId: 'DTY_Aprow', x: 69.2, y: 25.8, faultAlarm: 0, manualAuto: 0, defaultState: '关' },
  { id: 'll-14', name: '室外景观照明14', code: 'B01_F02_003_Canner_00049', typeId: 'DTY_Aprow', x: 63.5, y: 22.8, faultAlarm: 0, manualAuto: 0, defaultState: '关' },
];

export const FLOOD_LIGHTING_NODES: FloodLightingNode[] = [
  { id: 'fl-01', name: '室外泛光照明01', code: 'B01_F02_003_Canner_00036', typeId: 'DTY_Aprow', x: 47.5, y: 61.2, defaultBmsMode: 0, defaultNightStatus: 0, desc: '南区1号主厂房立面泛光' },
  { id: 'fl-02', name: '室外泛光照明02', code: 'B01_F02_003_Canner_00037', typeId: 'DTY_Aprow', x: 53.6, y: 27.2, defaultBmsMode: 0, defaultNightStatus: 0, desc: '北区综合车间泛光' },
  { id: 'fl-03', name: '室外泛光照明03', code: 'B01_F02_003_Canner_00038', typeId: 'DTY_Aprow', x: 59.4, y: 31.8, defaultBmsMode: 0, defaultNightStatus: 0, desc: '东北仓储厂房泛光' },
  { id: 'fl-04', name: '室外泛光照明04', code: 'B01_F02_003_Canner_00039', typeId: 'DTY_Aprow', x: 70.8, y: 38.6, defaultBmsMode: 0, defaultNightStatus: 0, desc: '智能物流中心立面泛光' },
  { id: 'fl-05', name: '室外泛光照明05', code: 'B01_F02_003_Canner_00040', typeId: 'DTY_Aprow', x: 58.8, y: 47.8, defaultBmsMode: 0, defaultNightStatus: 0, desc: '中心环岛景观泛光' },
  { id: 'fl-06', name: '室外泛光照明06', code: 'B01_F02_003_Canner_00041', typeId: 'DTY_Aprow', x: 38.0, y: 53.0, defaultBmsMode: 0, defaultNightStatus: 0, desc: '西侧测试车间泛光' },
  { id: 'fl-07', name: '室外泛光照明07', code: 'B01_F02_003_Canner_00042', typeId: 'DTY_Aprow', x: 31.5, y: 44.0, defaultBmsMode: 0, defaultNightStatus: 0, desc: '西北装配中心泛光' },
];

/** 由景观照明回路默认状态推导初始开关状态（不再在视图里写死 14 条映射）。 */
export function buildLandscapeSwitchStates(
  nodes: LandscapeLightingNode[] = LANDSCAPE_LIGHTING_NODES,
): Record<string, '开' | '关'> {
  return Object.fromEntries(nodes.map((node) => [node.id, node.defaultState]));
}

/** 由回路数据汇总室外照明统计：景观回路总数/已开启/已关闭与泛光回路总数。 */
export function summarizeOutdoorLighting(
  landscapeNodes: LandscapeLightingNode[],
  landscapeSwitchStates: Record<string, '开' | '关'>,
  floodNodes: FloodLightingNode[],
): OutdoorLightingSummary {
  const landscapeOn = landscapeNodes.filter(
    (node) => (landscapeSwitchStates[node.id] ?? node.defaultState) === '开',
  ).length;
  return {
    landscapeTotal: landscapeNodes.length,
    landscapeOn,
    landscapeOff: landscapeNodes.length - landscapeOn,
    floodTotal: floodNodes.length,
  };
}
