/**
 * 图形化控制-防盗告警-周界告警点位：园区周界固定点位与默认选中点。
 * 全区布防开关决定全部点位的布防覆盖，汇总由点位数据推导。
 */
import type { DefenseZoneSummary, GraphicalAlarmNode } from '../types/ibms';
import { summarizeDefenseZones } from './defenseZoneSummary';

export const DEFAULT_PERIMETER_ID = 'prm-02';

export const PERIMETER_NODES: GraphicalAlarmNode[] = [
  { id: 'prm-01', code: 'B01_F02_003_Canner_0035', name: '周界告警01', typeId: 'DTY_Aprow', x: 54.2, y: 5.2 },
  { id: 'prm-02', code: 'B01_F02_003_Canner_0036', name: '周界告警02', typeId: 'DTY_Aprow', x: 65.1, y: 12.1 },
  { id: 'prm-03', code: 'B01_F02_003_Canner_0037', name: '周界告警03', typeId: 'DTY_Aprow', x: 77.2, y: 20.8 },
  { id: 'prm-04', code: 'B01_F02_003_Canner_0038', name: '周界告警04', typeId: 'DTY_Aprow', x: 95.2, y: 31.2 },
  { id: 'prm-05', code: 'B01_F02_003_Canner_0039', name: '周界告警05', typeId: 'DTY_Aprow', x: 78.4, y: 47.5 },
  { id: 'prm-06', code: 'B01_F02_003_Canner_0040', name: '周界告警06', typeId: 'DTY_Aprow', x: 58.5, y: 68.2 },
  { id: 'prm-07', code: 'B01_F02_003_Canner_0041', name: '周界告警07', typeId: 'DTY_Aprow', x: 34.3, y: 89.5 },
  { id: 'prm-08', code: 'B01_F02_003_Canner_0042', name: '周界告警08', typeId: 'DTY_Aprow', x: 22.8, y: 66.2 },
  { id: 'prm-09', code: 'B01_F02_003_Canner_0043', name: '周界告警09', typeId: 'DTY_Aprow', x: 12.8, y: 44.0 },
  { id: 'prm-10', code: 'B01_F02_003_Canner_0044', name: '周界告警10', typeId: 'DTY_Aprow', x: 5.5, y: 29.1 },
  { id: 'prm-11', code: 'B01_F02_003_Canner_0045', name: '周界告警11', typeId: 'DTY_Aprow', x: 25.1, y: 19.2 },
  { id: 'prm-12', code: 'B01_F02_003_Canner_0046', name: '周界告警12', typeId: 'DTY_Aprow', x: 41.8, y: 12.0 },
];

/** 全区布防时全部点位计入已布防，撤防时为 0。 */
export function summarizePerimeter(isArmed: boolean): DefenseZoneSummary {
  return summarizeDefenseZones(PERIMETER_NODES.length, isArmed ? PERIMETER_NODES.length : 0);
}
