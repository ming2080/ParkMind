/**
 * 能耗超标告警数据：能耗告警-能耗超标页的列表、查询过滤与统计。
 * 演示数据与 AlarmsView 内的记录口径一致，统计数字均由数据算出。
 */
import type { EnergyAlarm, EnergyAlarmQuery, EnergyAlarmSummary } from '../types/ibms';
import asianMaleImg from '../assets/images/asian_male_portrait_1794054874770.jpg';
import asianFemaleImg from '../assets/images/asian_female_portrait_1794054893192.jpg';
import asianGlassesImg from '../assets/images/asian_man_glasses_1794054909500.jpg';

export const INITIAL_ENERGY_ALARMS: EnergyAlarm[] = [
    { id: 'eng-1', code: 'ENG-20261106-001', type: '能耗超标告警', area: 'T1地下车库B1层', deviceName: 'B1照明回路智能电表', indicator: '电量 / 功率', realTimeEnergy: '185.5 kWh/h', threshold: '120.0 kWh/h', deviationPercent: '+54.6% (用电高峰跃升)', triggerTime: '2026-11-06 16:30', status: '未处理', snapshot: asianGlassesImg },
    { id: 'eng-2', code: 'ENG-20261106-002', type: '能耗超标告警', area: 'T2大楼3F核心机房', deviceName: '精密空调1#电量计量仪', indicator: '用电功率/负荷', realTimeEnergy: '320.0 kWh/h', threshold: '240.0 kWh/h', deviationPercent: '+33.3% (空调超额能耗)', triggerTime: '2026-11-06 14:15', status: '已处理', snapshot: asianFemaleImg },
    { id: 'eng-3', code: 'ENG-20261105-003', type: '能耗超标告警', area: 'B2冷机房冷水机组', deviceName: '1#冷水主机电力变送器', indicator: '三相总耗电量', realTimeEnergy: '580.2 kWh/h', threshold: '450.0 kWh/h', deviationPercent: '+28.9% (低能效运行)', triggerTime: '2026-11-05 17:00', status: '未处理', snapshot: asianMaleImg },
    { id: 'eng-4', code: 'ENG-20261105-004', type: '能耗超标告警', area: 'T3-1F员工食堂厨房', deviceName: '厨房燃气计量表02', indicator: '天然气流量', realTimeEnergy: '48.5 m³/h', threshold: '30.0 m³/h', deviationPercent: '+61.7% (燃气流量异跳)', triggerTime: '2026-11-05 11:40', status: '已处理', snapshot: asianGlassesImg },
    { id: 'eng-5', code: 'ENG-20261104-005', type: '能耗超标告警', area: '园区景观水系与喷泉', deviceName: '景观补水管道水表01', indicator: '自来水用水量', realTimeEnergy: '15.2 m³/h', threshold: '8.0 m³/h', deviationPercent: '+90.0% (潜水泵泄漏风险)', triggerTime: '2026-11-04 15:20', status: '已处理', snapshot: asianFemaleImg },
    { id: 'eng-6', code: 'ENG-20261104-006', type: '能耗超标告警', area: 'T1-4F办公区公共照明', deviceName: '4F照明支路电能表', indicator: '照明用电功率', realTimeEnergy: '95.4 kWh/h', threshold: '65.0 kWh/h', deviationPercent: '+46.8% (下班后未熄灯)', triggerTime: '2026-11-04 20:10', status: '未处理', snapshot: asianMaleImg },
    { id: 'eng-7', code: 'ENG-20261103-007', type: '能耗超标告警', area: 'T2-5F数据中心', deviceName: 'UPS后备电源输入计量', indicator: '视在功率/功因', realTimeEnergy: '210.0 kVA', threshold: '160.0 kVA', deviationPercent: '+31.25% (功因漂移过大)', triggerTime: '2026-11-03 16:05', status: '已处理', snapshot: asianGlassesImg },
    { id: 'eng-8', code: 'ENG-20261103-008', type: '能耗超标告警', area: 'B1生活加压泵房', deviceName: '2#水泵变频器电能表', indicator: '泵组用电量', realTimeEnergy: '142.0 kWh/h', threshold: '100.0 kWh/h', deviationPercent: '+42.0% (管网回水阀阻力大)', triggerTime: '2026-11-03 09:30', status: '已处理', snapshot: asianFemaleImg },
    { id: 'eng-9', code: 'ENG-20261102-009', type: '能耗超标告警', area: '园区室外路灯系统', deviceName: '太阳能/市电互补控制器', indicator: '市电补充耗电', realTimeEnergy: '88.0 kWh/h', threshold: '40.0 kWh/h', deviationPercent: '+120.0% (光伏电池阴雨欠压)', triggerTime: '2026-11-02 19:40', status: '未处理', snapshot: asianMaleImg },
    { id: 'eng-10', code: 'ENG-20261101-010', type: '能耗超标告警', area: '锅炉房蒸汽管线', deviceName: '高温蒸汽流量计', indicator: '蒸汽耗量', realTimeEnergy: '3.2 t/h', threshold: '2.2 t/h', deviationPercent: '+45.5% (疏水阀泄漏)', triggerTime: '2026-11-01 10:50', status: '已处理', snapshot: asianGlassesImg },
    { id: 'eng-11', code: 'ENG-20261031-011', type: '能耗超标告警', area: 'T3-3F芯片洁净车间', deviceName: '洁净空调机组总电表', indicator: '用电功率', realTimeEnergy: '410.0 kWh/h', threshold: '300.0 kWh/h', deviationPercent: '+36.6% (新风除湿高负荷)', triggerTime: '2026-10-31 16:55', status: '未处理', snapshot: asianFemaleImg },
    { id: 'eng-12', code: 'ENG-20261031-012', type: '能耗超标告警', area: 'B2地下车库智能充电桩区', deviceName: '直流快充桩分配电柜', indicator: '快充用电功率', realTimeEnergy: '520.0 kWh/h', threshold: '400.0 kWh/h', deviationPercent: '+30.0% (多车并发快充)', triggerTime: '2026-10-31 11:20', status: '已处理', snapshot: asianMaleImg },
    { id: 'eng-13', code: 'ENG-20261030-013', type: '能耗超标告警', area: 'T1-2F多功能宴会前厅', deviceName: '中央空调末端VRV电表', indicator: '冷量耗电比', realTimeEnergy: '135.0 kWh/h', threshold: '85.0 kWh/h', deviationPercent: '+58.8% (门窗开启冷气外泄)', triggerTime: '2026-10-30 17:40', status: '已处理', snapshot: asianGlassesImg },
    { id: 'eng-14', code: 'ENG-20261030-014', type: '能耗超标告警', area: '园区景观地下湖循环泵', deviceName: '循环潜水泵智能计量', indicator: '用电总功', realTimeEnergy: '75.0 kWh/h', threshold: '45.0 kWh/h', deviationPercent: '+66.7% (滤网过脏抗阻增大)', triggerTime: '2026-10-30 09:05', status: '未处理', snapshot: asianFemaleImg },
    { id: 'eng-15', code: 'ENG-20261029-015', type: '能耗超标告警', area: 'T2大楼全楼客梯组', deviceName: '电梯动力总配电表', indicator: '垂直交通耗电', realTimeEnergy: '280.0 kWh/h', threshold: '200.0 kWh/h', deviationPercent: '+40.0% (上下班客流爆发)', triggerTime: '2026-10-29 18:15', status: '已处理', snapshot: asianMaleImg },
    { id: 'eng-16', code: 'ENG-20261029-016', type: '能耗超标告警', area: '园区高压蒸汽管网', deviceName: '热力站蒸汽总计', indicator: '热能耗量', realTimeEnergy: '4.5 t/h', threshold: '3.0 t/h', deviationPercent: '+50.0% (管道保温层损坏)', triggerTime: '2026-10-29 08:50', status: '已处理', snapshot: asianGlassesImg },
    { id: 'eng-17', code: 'ENG-20261028-017', type: '能耗超标告警', area: 'T1-B1后勤烘干房', deviceName: '洗涤设备电量表', indicator: '热风烘干电功率', realTimeEnergy: '165.0 kWh/h', threshold: '110.0 kWh/h', deviationPercent: '+50.0% (烘干机满负荷长跑)', triggerTime: '2026-10-28 16:40', status: '未处理', snapshot: asianFemaleImg },
    { id: 'eng-18', code: 'ENG-20261028-018', type: '能耗超标告警', area: 'T3-1F大厅通体幕墙遮阳', deviceName: '电动遮阳帘电能表', indicator: '驱动电机用电', realTimeEnergy: '28.0 kWh/h', threshold: '12.0 kWh/h', deviationPercent: '+133.3% (机构卡阻高电流)', triggerTime: '2026-10-28 10:50', status: '已处理', snapshot: asianMaleImg },
    { id: 'eng-19', code: 'ENG-20261027-019', type: '能耗超标告警', area: '园区东南雨水泵站', deviceName: '防汛大功率潜排泵', indicator: '排涝电量', realTimeEnergy: '310.0 kWh/h', threshold: '200.0 kWh/h', deviationPercent: '+55.0% (暴雨防汛连续抽水)', triggerTime: '2026-10-27 15:35', status: '未处理', snapshot: asianGlassesImg },
    { id: 'eng-20', code: 'ENG-20261027-020', type: '能耗超标告警', area: 'T2-2F员工健身房', deviceName: '健身房配电箱电表', indicator: '照明与新风电量', realTimeEnergy: '85.0 kWh/h', threshold: '50.0 kWh/h', deviationPercent: '+70.0% (新风全速运行)', triggerTime: '2026-10-27 10:10', status: '已处理', snapshot: asianFemaleImg },
    { id: 'eng-21', code: 'ENG-20261026-021', type: '能耗超标告警', area: 'B1地下超市商业区', deviceName: '冷柜集中制冷电表', indicator: '冷柜制冷用电', realTimeEnergy: '240.0 kWh/h', threshold: '170.0 kWh/h', deviationPercent: '+41.2% (冷柜除霜周期延迟)', triggerTime: '2026-10-26 18:00', status: '已处理', snapshot: asianMaleImg },
    { id: 'eng-22', code: 'ENG-20261026-022', type: '能耗超标告警', area: 'T1-10F至15F高区办公', deviceName: '高区VRV空调外机电表', indicator: '空调制冷总功', realTimeEnergy: '390.0 kWh/h', threshold: '280.0 kWh/h', deviationPercent: '+39.3% (西晒严重超负荷)', triggerTime: '2026-10-26 12:20', status: '未处理', snapshot: asianGlassesImg },
    { id: 'eng-23', code: 'ENG-20261025-023', type: '能耗超标告警', area: '园区中央景观亮化工程', deviceName: '夜景灯光控制主柜', indicator: '亮化艺术用电', realTimeEnergy: '195.0 kWh/h', threshold: '120.0 kWh/h', deviationPercent: '+62.5% (节日全开模式)', triggerTime: '2026-10-25 19:15', status: '已处理', snapshot: asianFemaleImg },
    { id: 'eng-24', code: 'ENG-20261025-024', type: '能耗超标告警', area: 'T3-B2中水处理厂站', deviceName: '曝气风机智能计量', indicator: '风机运行电量', realTimeEnergy: '175.0 kWh/h', threshold: '125.0 kWh/h', deviationPercent: '+40.0% (污水溶解氧调控)', triggerTime: '2026-10-25 09:40', status: '未处理', snapshot: asianMaleImg },
    { id: 'eng-25', code: 'ENG-20261024-025', type: '能耗超标告警', area: 'T1-顶层多功能会议厅', deviceName: '舞台灯光与音响配电表', indicator: '演艺设备电量', realTimeEnergy: '145.0 kWh/h', threshold: '90.0 kWh/h', deviationPercent: '+61.1% (大型发布会备用彩排)', triggerTime: '2026-10-24 14:50', status: '已处理', snapshot: asianGlassesImg },
];

/**
 * 按触发日期区间、处理状态与关键字过滤能耗超标告警，并按触发时间倒序排列。
 * 关键字匹配监测区域、计量设备、告警编号、监测指标或超标偏离率（包含匹配）；任一条件为空/全部时该条件不过滤。
 */
export function filterEnergyAlarms(
  alarms: EnergyAlarm[],
  query: EnergyAlarmQuery,
): EnergyAlarm[] {
  const keyword = query.keyword.trim();
  return alarms
    .filter((alarm) => {
      const date = alarm.triggerTime.slice(0, 10);
      if (query.status !== '全部' && alarm.status !== query.status) return false;
      if (keyword && !alarm.area.includes(keyword) && !alarm.deviceName.includes(keyword) && !alarm.code.includes(keyword) && !alarm.indicator.includes(keyword) && !alarm.deviationPercent.includes(keyword)) return false;
      if (query.startDate && date < query.startDate) return false;
      if (query.endDate && date > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.triggerTime.localeCompare(a.triggerTime));
}

/** 由能耗超标告警列表汇总统计：告警总数、已处理数、未处理数与平均超标偏离率（解析偏离率百分比）。 */
export function summarizeEnergyAlarms(
  alarms: EnergyAlarm[],
): EnergyAlarmSummary {
  const deviationValues = alarms
    .map((alarm) => parseFloat(alarm.deviationPercent.replace('+', '')))
    .filter((value) => !Number.isNaN(value));
  return {
    total: alarms.length,
    handledCount: alarms.filter((alarm) => alarm.status === '已处理').length,
    unhandledCount: alarms.filter((alarm) => alarm.status === '未处理').length,
    avgDeviationPercent: deviationValues.length
      ? Math.round((deviationValues.reduce((sum, value) => sum + value, 0) / deviationValues.length) * 10) / 10
      : 0,
  };
}
