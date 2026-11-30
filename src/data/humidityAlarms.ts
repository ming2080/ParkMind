/**
 * 湿度异常告警数据：环境告警-湿度异常页的列表、查询过滤与统计。
 * 演示数据与 AlarmsView 内的湿度异常告警记录口径一致，统计数字均由数据算出。
 */
import type { HumidityAlarm, HumidityAlarmQuery, HumidityAlarmSummary } from '../types/ibms';
import asianMaleImg from '../assets/images/asian_male_portrait_1794054874770.jpg';
import asianFemaleImg from '../assets/images/asian_female_portrait_1794054893192.jpg';
import asianGlassesImg from '../assets/images/asian_man_glasses_1794054909500.jpg';

export const INITIAL_HUMIDITY_ALARMS: HumidityAlarm[] = [
    { id: 'hum-1', code: 'HUM-20261106-001', type: '湿度异常告警', deviceName: '精密湿度传感器01', location: 'T1-3F核心机房', measuredValue: '85% RH', threshold: '65% RH', anomalyItem: '高湿溢限', percentage: 85, triggerTime: '2026-11-06 15:30', status: '未处理', snapshot: asianFemaleImg },
    { id: 'hum-2', code: 'HUM-20261106-002', type: '湿度异常告警', deviceName: '温湿度变送器02', location: 'B1档案图书室', measuredValue: '82% RH', threshold: '60% RH', anomalyItem: '高湿溢限', percentage: 82, triggerTime: '2026-11-06 12:15', status: '已处理', snapshot: asianMaleImg },
    { id: 'hum-3', code: 'HUM-20261105-003', type: '湿度异常告警', deviceName: '管道湿敏探头01', location: 'T2-2F高压配电房', measuredValue: '22% RH', threshold: '35% RH', anomalyItem: '干燥缺湿', percentage: 22, triggerTime: '2026-11-05 16:40', status: '未处理', snapshot: asianGlassesImg },
    { id: 'hum-4', code: 'HUM-20261105-004', type: '湿度异常告警', deviceName: '机房加湿除湿一体机', location: 'T1-1F弱电总机房', measuredValue: '88% RH', threshold: '65% RH', anomalyItem: '高湿溢限', percentage: 88, triggerTime: '2026-11-05 10:05', status: '已处理', snapshot: asianFemaleImg },
    { id: 'hum-5', code: 'HUM-20261104-005', type: '湿度异常告警', deviceName: '环境多参数传感器', location: 'T3-4F实验室A', measuredValue: '18% RH', threshold: '30% RH', anomalyItem: '干燥缺湿', percentage: 18, triggerTime: '2026-11-04 14:22', status: '已处理', snapshot: asianMaleImg },
    { id: 'hum-6', code: 'HUM-20261104-006', type: '湿度异常告警', deviceName: '精密湿度传感器02', location: '地下泵房管道间', measuredValue: '91% RH', threshold: '70% RH', anomalyItem: '高湿溢限', percentage: 91, triggerTime: '2026-11-04 09:10', status: '未处理', snapshot: asianGlassesImg },
    { id: 'hum-7', code: 'HUM-20261103-007', type: '湿度异常告警', deviceName: '无线湿度监测节点', location: 'T1-5F展示大厅', measuredValue: '78% RH', threshold: '65% RH', anomalyItem: '高湿溢限', percentage: 78, triggerTime: '2026-11-03 17:00', status: '已处理', snapshot: asianFemaleImg },
    { id: 'hum-8', code: 'HUM-20261103-008', type: '湿度异常告警', deviceName: '通风空调湿度探针', location: 'T2-3F洁净车间', measuredValue: '20% RH', threshold: '40% RH', anomalyItem: '干燥缺湿', percentage: 20, triggerTime: '2026-11-03 11:45', status: '已处理', snapshot: asianMaleImg },
    { id: 'hum-9', code: 'HUM-20261102-009', type: '湿度异常告警', deviceName: '环境感应器05', location: 'B2层电缆隧道', measuredValue: '94% RH', threshold: '75% RH', anomalyItem: '高湿溢限', percentage: 94, triggerTime: '2026-11-02 13:20', status: '未处理', snapshot: asianGlassesImg },
    { id: 'hum-10', code: 'HUM-20261101-010', type: '湿度异常告警', deviceName: '智能湿敏报警节点', location: 'T3-1F大堂茶歇区', measuredValue: '76% RH', threshold: '65% RH', anomalyItem: '高湿溢限', percentage: 76, triggerTime: '2026-11-01 08:50', status: '已处理', snapshot: asianFemaleImg },
    { id: 'hum-11', code: 'HUM-20261031-011', type: '湿度异常告警', deviceName: '高压开关柜湿敏开关', location: '10kV变电所A柜', measuredValue: '86% RH', threshold: '60% RH', anomalyItem: '高湿溢限', percentage: 86, triggerTime: '2026-10-31 16:15', status: '未处理', snapshot: asianMaleImg },
    { id: 'hum-12', code: 'HUM-20261031-012', type: '湿度异常告警', deviceName: '精密空调湿敏探针', location: 'T2-3F机房', measuredValue: '24% RH', threshold: '35% RH', anomalyItem: '干燥缺湿', percentage: 24, triggerTime: '2026-10-31 10:40', status: '已处理', snapshot: asianGlassesImg },
    { id: 'hum-13', code: 'HUM-20261030-013', type: '湿度异常告警', deviceName: '库房湿度报警盒', location: 'T1-B1备件库房', measuredValue: '89% RH', threshold: '65% RH', anomalyItem: '高湿溢限', percentage: 89, triggerTime: '2026-10-30 17:30', status: '已处理', snapshot: asianFemaleImg },
    { id: 'hum-14', code: 'HUM-20261030-014', type: '湿度异常告警', deviceName: '通风管道湿敏变送器', location: 'T3-2F空调管道', measuredValue: '92% RH', threshold: '70% RH', anomalyItem: '高湿溢限', percentage: 92, triggerTime: '2026-10-30 08:55', status: '未处理', snapshot: asianMaleImg },
    { id: 'hum-15', code: 'HUM-20261029-015', type: '湿度异常告警', deviceName: '环境感应器08', location: 'T2-1F中控室', measuredValue: '21% RH', threshold: '35% RH', anomalyItem: '干燥缺湿', percentage: 21, triggerTime: '2026-10-29 19:10', status: '已处理', snapshot: asianGlassesImg },
    { id: 'hum-16', code: 'HUM-20261029-016', type: '湿度异常告警', deviceName: '水泵房环境湿度监测', location: 'B2主给水泵房', measuredValue: '96% RH', threshold: '75% RH', anomalyItem: '高湿溢限', percentage: 96, triggerTime: '2026-10-29 11:25', status: '已处理', snapshot: asianFemaleImg },
    { id: 'hum-17', code: 'HUM-20261028-017', type: '湿度异常告警', deviceName: '展示中心湿敏传感节点', location: 'T1-1F展览厅', measuredValue: '79% RH', threshold: '65% RH', anomalyItem: '高湿溢限', percentage: 79, triggerTime: '2026-10-28 15:50', status: '未处理', snapshot: asianMaleImg },
    { id: 'hum-18', code: 'HUM-20261028-018', type: '湿度异常告警', deviceName: '洁净车间湿度传感器03', location: 'T3-3F芯片试产间', measuredValue: '19% RH', threshold: '30% RH', anomalyItem: '干燥缺湿', percentage: 19, triggerTime: '2026-10-28 09:30', status: '已处理', snapshot: asianGlassesImg },
    { id: 'hum-19', code: 'HUM-20261027-019', type: '湿度异常告警', deviceName: '地库电缆沟湿度检测节点', location: 'B1电缆夹层', measuredValue: '93% RH', threshold: '70% RH', anomalyItem: '高湿溢限', percentage: 93, triggerTime: '2026-10-27 16:20', status: '未处理', snapshot: asianFemaleImg },
    { id: 'hum-20', code: 'HUM-20261027-020', type: '湿度异常告警', deviceName: '高压配电井湿度变送器', location: 'T1-4F强电井', measuredValue: '84% RH', threshold: '65% RH', anomalyItem: '高湿溢限', percentage: 84, triggerTime: '2026-10-27 10:15', status: '已处理', snapshot: asianMaleImg },
    { id: 'hum-21', code: 'HUM-20261026-021', type: '湿度异常告警', deviceName: '数据中心B区湿度传感器', location: 'T2-5F数据中心', measuredValue: '25% RH', threshold: '40% RH', anomalyItem: '干燥缺湿', percentage: 25, triggerTime: '2026-10-26 18:30', status: '已处理', snapshot: asianGlassesImg },
    { id: 'hum-22', code: 'HUM-20261026-022', type: '湿度异常告警', deviceName: '冷凝水集水盘探头', location: 'T1-B1空调机房', measuredValue: '95% RH', threshold: '75% RH', anomalyItem: '高湿溢限', percentage: 95, triggerTime: '2026-10-26 13:45', status: '未处理', snapshot: asianFemaleImg },
    { id: 'hum-23', code: 'HUM-20261025-023', type: '湿度异常告警', deviceName: '档案保管室湿度仪', location: 'T3-B1档案库室', measuredValue: '81% RH', threshold: '60% RH', anomalyItem: '高湿溢限', percentage: 81, triggerTime: '2026-10-25 17:10', status: '已处理', snapshot: asianMaleImg },
    { id: 'hum-24', code: 'HUM-20261025-024', type: '湿度异常告警', deviceName: '精密空调加湿罐检测', location: 'T1-3F机房加湿组', measuredValue: '17% RH', threshold: '30% RH', anomalyItem: '干燥缺湿', percentage: 17, triggerTime: '2026-10-25 09:05', status: '未处理', snapshot: asianGlassesImg },
    { id: 'hum-25', code: 'HUM-20261024-025', type: '湿度异常告警', deviceName: '员工休息室湿敏变送器', location: 'T2-2F休息大厅', measuredValue: '77% RH', threshold: '65% RH', anomalyItem: '高湿溢限', percentage: 77, triggerTime: '2026-10-24 14:40', status: '已处理', snapshot: asianFemaleImg },
];

/**
 * 按触发日期区间与关键字过滤湿度异常告警，并按触发时间倒序排列。
 * 关键字匹配设备名称、告警编号、设备位置或异常项（包含匹配）；任一条件为空时该条件不过滤。
 */
export function filterHumidityAlarms(
  alarms: HumidityAlarm[],
  query: HumidityAlarmQuery,
): HumidityAlarm[] {
  const keyword = query.keyword.trim();
  return alarms
    .filter((alarm) => {
      const date = alarm.triggerTime.slice(0, 10);
      if (keyword && !alarm.deviceName.includes(keyword) && !alarm.code.includes(keyword) && !alarm.location.includes(keyword) && !alarm.anomalyItem.includes(keyword)) return false;
      if (query.startDate && date < query.startDate) return false;
      if (query.endDate && date > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.triggerTime.localeCompare(a.triggerTime));
}

/** 由湿度异常告警列表汇总统计：告警总数、已处理数与未处理数。 */
export function summarizeHumidityAlarms(
  alarms: HumidityAlarm[],
): HumidityAlarmSummary {
  return {
    total: alarms.length,
    handledCount: alarms.filter((alarm) => alarm.status === '已处理').length,
    unhandledCount: alarms.filter((alarm) => alarm.status === '未处理').length,
  };
}
