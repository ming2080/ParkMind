/**
 * 空气异常告警数据：环境告警-空气异常页的列表、查询过滤与统计。
 * 演示数据与 AlarmsView 内的空气异常告警记录口径一致，统计数字均由数据算出。
 */
import type { AirQualityAlarm, AirQualityAlarmQuery, AirQualityAlarmSummary } from '../types/ibms';
import asianMaleImg from '../assets/images/asian_male_portrait_1794054874770.jpg';
import asianFemaleImg from '../assets/images/asian_female_portrait_1794054893192.jpg';
import asianGlassesImg from '../assets/images/asian_man_glasses_1794054909500.jpg';

export const INITIAL_AIR_QUALITY_ALARMS: AirQualityAlarm[] = [

    { id: 'air-1', code: 'AIR-20261106-001', type: '空气异常告警', deviceName: '空气质量检测仪01', location: 'T1-B1地下车库A区', indicator: 'PM2.5 / CO', measuredValue: '185 μg/m³', threshold: '75 μg/m³', anomalyItem: '重度污染', standard: 'GB 3095-2012', triggerTime: '2026-11-06 17:10', status: '未处理', snapshot: asianGlassesImg },
    { id: 'air-2', code: 'AIR-20261106-002', type: '空气异常告警', deviceName: '二氧化碳传感器01', location: 'T2-3F阶梯报告厅', indicator: 'CO2浓度', measuredValue: '1450 ppm', threshold: '1000 ppm', anomalyItem: '浓度超标', standard: 'GB/T 18883', triggerTime: '2026-11-06 11:30', status: '已处理', snapshot: asianFemaleImg },
    { id: 'air-3', code: 'AIR-20261105-003', type: '空气异常告警', deviceName: 'VOC挥发物检测探头', location: 'T3-1F喷漆维修间', indicator: 'TVOC', measuredValue: '2.8 mg/m³', threshold: '0.6 mg/m³', anomalyItem: '剧毒/挥发过高', standard: 'GB/T 18883', triggerTime: '2026-11-05 15:00', status: '未处理', snapshot: asianMaleImg },
    { id: 'air-4', code: 'AIR-20261105-004', type: '空气异常告警', deviceName: '新风PM2.5检测仪', location: 'T1-4F办公大堂', indicator: 'PM2.5', measuredValue: '120 μg/m³', threshold: '75 μg/m³', anomalyItem: '轻度污染', standard: 'GB 3095-2012', triggerTime: '2026-11-05 08:45', status: '已处理', snapshot: asianGlassesImg },
    { id: 'air-5', code: 'AIR-20261104-005', type: '空气异常告警', deviceName: '甲醛高精度检测仪', location: 'T2-1F员工食堂', indicator: 'HCHO/甲醛', measuredValue: '0.22 mg/m³', threshold: '0.08 mg/m³', anomalyItem: '甲醛超标', standard: 'GB/T 18883', triggerTime: '2026-11-04 16:10', status: '已处理', snapshot: asianFemaleImg },
    { id: 'air-6', code: 'AIR-20261104-006', type: '空气异常告警', deviceName: '车库CO报警器02', location: 'B2下坡道汇流口', indicator: '一氧化碳CO', measuredValue: '48 ppm', threshold: '30 ppm', anomalyItem: 'CO浓度超标', standard: 'GBZ 2.1-2019', triggerTime: '2026-11-04 09:35', status: '未处理', snapshot: asianMaleImg },
    { id: 'air-7', code: 'AIR-20261103-007', type: '空气异常告警', deviceName: '室内环境监测站', location: 'T3-5F贵宾休息室', indicator: 'CO2浓度', measuredValue: '1280 ppm', threshold: '1000 ppm', anomalyItem: '通风不良', standard: 'GB/T 18883', triggerTime: '2026-11-03 14:15', status: '已处理', snapshot: asianGlassesImg },
    { id: 'air-8', code: 'AIR-20261103-008', type: '空气异常告警', deviceName: '有害气体检测仪', location: 'T1-2F化学实验室', indicator: 'NH3 / H2S', measuredValue: '18 ppm', threshold: '10 ppm', anomalyItem: '异味/氨气超标', standard: 'GBZ 2.1-2019', triggerTime: '2026-11-03 10:20', status: '已处理', snapshot: asianFemaleImg },
    { id: 'air-9', code: 'AIR-20261102-009', type: '空气异常告警', deviceName: '垃圾房空气检测仪', location: '园区西侧垃圾房', indicator: '臭气浓度', measuredValue: '35 OU', threshold: '20 OU', anomalyItem: '恶臭溢散', standard: 'GB 14554-93', triggerTime: '2026-11-02 16:50', status: '未处理', snapshot: asianMaleImg },
    { id: 'air-10', code: 'AIR-20261101-010', type: '空气异常告警', deviceName: '空气质量监测站03', location: 'T2-4F多功能厅', indicator: 'PM2.5', measuredValue: '98 μg/m³', threshold: '75 μg/m³', anomalyItem: '轻度污染', standard: 'GB 3095-2012', triggerTime: '2026-11-01 11:00', status: '已处理', snapshot: asianGlassesImg },
    { id: 'air-11', code: 'AIR-20261031-011', type: '空气异常告警', deviceName: '地下车库B1区CO检测探头', location: 'T2-B1地库中央', indicator: '一氧化碳CO', measuredValue: '55 ppm', threshold: '30 ppm', anomalyItem: 'CO浓度超标', standard: 'GBZ 2.1-2019', triggerTime: '2026-10-31 17:20', status: '未处理', snapshot: asianFemaleImg },
    { id: 'air-12', code: 'AIR-20261031-012', type: '空气异常告警', deviceName: '新风风管PM10监测', location: 'T1-3F空调机房', indicator: 'PM10', measuredValue: '160 μg/m³', threshold: '100 μg/m³', anomalyItem: '中度污染', standard: 'GB 3095-2012', triggerTime: '2026-10-31 10:10', status: '已处理', snapshot: asianMaleImg },
    { id: 'air-13', code: 'AIR-20261030-013', type: '空气异常告警', deviceName: '气味检测探针04', location: 'T1-B1餐饮后厨', indicator: '油烟/VOC', measuredValue: '3.1 mg/m³', threshold: '1.0 mg/m³', anomalyItem: '油烟溢散', standard: 'GB 18483-2001', triggerTime: '2026-10-30 18:40', status: '已处理', snapshot: asianGlassesImg },
    { id: 'air-14', code: 'AIR-20261030-014', type: '空气异常告警', deviceName: '大会议室二氧化碳节点', location: 'T3-1F学术报告厅', indicator: 'CO2浓度', measuredValue: '1580 ppm', threshold: '1000 ppm', anomalyItem: '缺氧/严重通风不良', standard: 'GB/T 18883', triggerTime: '2026-10-30 09:15', status: '未处理', snapshot: asianFemaleImg },
    { id: 'air-15', code: 'AIR-20261029-015', type: '空气异常告警', deviceName: '精密除尘过滤器差压传感器', location: 'T2-4F洁净室新风', indicator: '颗粒物/Dust', measuredValue: '110 μg/m³', threshold: '50 μg/m³', anomalyItem: '滤网堵塞污染', standard: 'GB 50073-2013', triggerTime: '2026-10-29 16:30', status: '已处理', snapshot: asianMaleImg },
    { id: 'air-16', code: 'AIR-20261029-016', type: '空气异常告警', deviceName: '化学试剂柜气体传感器', location: 'T3-4F实验室试剂间', indicator: '有机溶剂/TVOC', measuredValue: '4.2 mg/m³', threshold: '0.6 mg/m³', anomalyItem: '挥发物泄露', standard: 'GBZ 2.1-2019', triggerTime: '2026-10-29 10:05', status: '已处理', snapshot: asianGlassesImg },
    { id: 'air-17', code: 'AIR-20261028-017', type: '空气异常告警', deviceName: '员工办公区空气盒子02', location: 'T1-5F开放办公区', indicator: 'PM2.5', measuredValue: '92 μg/m³', threshold: '75 μg/m³', anomalyItem: '轻度污染', standard: 'GB 3095-2012', triggerTime: '2026-10-28 17:15', status: '未处理', snapshot: asianFemaleImg },
    { id: 'air-18', code: 'AIR-20261028-018', type: '空气异常告警', deviceName: '地下电缆沟气体监测节点', location: 'B2高压线缆通道', indicator: 'H2S / 硫化氢', measuredValue: '15 ppm', threshold: '6 ppm', anomalyItem: '有毒气体超标', standard: 'GBZ 2.1-2019', triggerTime: '2026-10-28 11:50', status: '已处理', snapshot: asianMaleImg },
    { id: 'air-19', code: 'AIR-20261027-019', type: '空气异常告警', deviceName: '污泥脱水房空气采集器', location: '污水处理站房', indicator: 'NH3 / 氨气', measuredValue: '25 ppm', threshold: '10 ppm', anomalyItem: '恶臭/氨气偏高', standard: 'GB 14554-93', triggerTime: '2026-10-27 14:35', status: '未处理', snapshot: asianGlassesImg },
    { id: 'air-20', code: 'AIR-20261027-020', type: '空气异常告警', deviceName: 'VIP大厅空气质检机', location: 'T1-1F贵宾接待厅', indicator: 'CO2', measuredValue: '1150 ppm', threshold: '1000 ppm', anomalyItem: '二氧化碳微超标', standard: 'GB/T 18883', triggerTime: '2026-10-27 08:20', status: '已处理', snapshot: asianFemaleImg },
    { id: 'air-21', code: 'AIR-20261026-021', type: '空气异常告警', deviceName: '车库B2斜坡一氧化碳检测仪', location: 'B2地库出口坡道', indicator: '一氧化碳CO', measuredValue: '62 ppm', threshold: '30 ppm', anomalyItem: 'CO浓度超标', standard: 'GBZ 2.1-2019', triggerTime: '2026-10-26 18:10', status: '已处理', snapshot: asianMaleImg },
    { id: 'air-22', code: 'AIR-20261026-022', type: '空气异常告警', deviceName: '新风机组PM2.5探针', location: 'T2-2F机房新风口', indicator: 'PM2.5', measuredValue: '135 μg/m³', threshold: '75 μg/m³', anomalyItem: '轻度污染', standard: 'GB 3095-2012', triggerTime: '2026-10-26 12:45', status: '未处理', snapshot: asianGlassesImg },
    { id: 'air-23', code: 'AIR-20261025-023', type: '空气异常告警', deviceName: '装修过渡区甲醛传感器', location: 'T3-2F改造办公室', indicator: 'HCHO/甲醛', measuredValue: '0.18 mg/m³', threshold: '0.08 mg/m³', anomalyItem: '甲醛超标', standard: 'GB/T 18883', triggerTime: '2026-10-25 16:05', status: '已处理', snapshot: asianFemaleImg },
    { id: 'air-24', code: 'AIR-20261025-024', type: '空气异常告警', deviceName: '多功能厅空气品质站', location: 'T1-4F演讲厅', indicator: 'CO2浓度', measuredValue: '1390 ppm', threshold: '1000 ppm', anomalyItem: '通风不良', standard: 'GB/T 18883', triggerTime: '2026-10-25 10:20', status: '未处理', snapshot: asianMaleImg },
    { id: 'air-25', code: 'AIR-20261024-025', type: '空气异常告警', deviceName: '地下柴发机房气体报警器', location: 'B2柴发房', indicator: 'NO2 / 二氧化氮', measuredValue: '8.5 mg/m³', threshold: '2.5 mg/m³', anomalyItem: '尾气污染超标', standard: 'GBZ 2.1-2019', triggerTime: '2026-10-24 15:10', status: '已处理', snapshot: asianGlassesImg },
];

/**
 * 按触发日期区间与关键字过滤空气异常告警，并按触发时间倒序排列。
 * 关键字匹配设备名称、告警编号、设备位置、检测指标或异常项（包含匹配）；任一条件为空时该条件不过滤。
 */
export function filterAirQualityAlarms(
  alarms: AirQualityAlarm[],
  query: AirQualityAlarmQuery,
): AirQualityAlarm[] {
  const keyword = query.keyword.trim();
  return alarms
    .filter((alarm) => {
      const date = alarm.triggerTime.slice(0, 10);
      if (keyword && !alarm.deviceName.includes(keyword) && !alarm.code.includes(keyword) && !alarm.location.includes(keyword) && !alarm.indicator.includes(keyword) && !alarm.anomalyItem.includes(keyword)) return false;
      if (query.startDate && date < query.startDate) return false;
      if (query.endDate && date > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.triggerTime.localeCompare(a.triggerTime));
}

/** 由空气异常告警列表汇总统计：告警总数、已处理数与未处理数。 */
export function summarizeAirQualityAlarms(
  alarms: AirQualityAlarm[],
): AirQualityAlarmSummary {
  return {
    total: alarms.length,
    handledCount: alarms.filter((alarm) => alarm.status === '已处理').length,
    unhandledCount: alarms.filter((alarm) => alarm.status === '未处理').length,
  };
}
