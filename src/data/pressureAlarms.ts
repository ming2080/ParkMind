/**
 * 压力告警数据：环境告警-压力告警页的列表、查询过滤与统计。
 * 演示数据与 AlarmsView 内的压力告警记录口径一致，统计数字均由数据算出。
 */
import type { PressureAlarm, PressureAlarmQuery, PressureAlarmSummary } from '../types/ibms';
import asianMaleImg from '../assets/images/asian_male_portrait_1794054874770.jpg';
import asianFemaleImg from '../assets/images/asian_female_portrait_1794054893192.jpg';
import asianGlassesImg from '../assets/images/asian_man_glasses_1794054909500.jpg';

export const INITIAL_PRESSURE_ALARMS: PressureAlarm[] = [
    { id: 'prs-1', code: 'PRS-20261106-001', type: '压力告警', deviceName: '消防喷淋压力表', location: 'T1-1F湿式报警阀', pipePressure: '1.25 MPa', safeRange: '0.60 - 0.90 MPa', systemTag: '消防喷淋管网', anomalyDetail: '管网超压爆管风险', triggerTime: '2026-11-06 16:20', status: '未处理', snapshot: asianGlassesImg },
    { id: 'prs-2', code: 'PRS-20261106-002', type: '压力告警', deviceName: '生活供水管压力传感器', location: 'B1变频供水泵房', pipePressure: '0.18 MPa', safeRange: '0.40 - 0.65 MPa', systemTag: '二次供水系统', anomalyDetail: '水压过低严重欠压', triggerTime: '2026-11-06 14:00', status: '已处理', snapshot: asianFemaleImg },
    { id: 'prs-3', code: 'PRS-20261105-003', type: '压力告警', deviceName: '冷冻水循环泵出口表', location: 'B2冷冻站主干管', pipePressure: '1.40 MPa', safeRange: '0.70 - 1.00 MPa', systemTag: '空调冷冻水循环', anomalyDetail: '供回水压差过大', triggerTime: '2026-11-05 15:50', status: '未处理', snapshot: asianMaleImg },
    { id: 'prs-4', code: 'PRS-20261105-004', type: '压力告警', deviceName: '消火栓管网末端传感器', location: 'T2-屋顶试验阀', pipePressure: '0.08 MPa', safeRange: '0.20 - 0.40 MPa', systemTag: '消火栓试水管网', anomalyDetail: '末端无压缺水', triggerTime: '2026-11-05 11:10', status: '已处理', snapshot: asianGlassesImg },
    { id: 'prs-5', code: 'PRS-20261104-005', type: '压力告警', deviceName: '蒸汽管道压力控制器', location: '锅炉房分汽缸', pipePressure: '0.85 MPa', safeRange: '0.30 - 0.60 MPa', systemTag: '锅炉蒸汽管网', anomalyDetail: '蒸汽超压告警', triggerTime: '2026-11-04 16:30', status: '已处理', snapshot: asianFemaleImg },
    { id: 'prs-6', code: 'PRS-20261104-006', type: '压力告警', deviceName: '燃气管道微压检测仪', location: 'T1-B1食堂燃气调压站', pipePressure: '12 kPa', safeRange: '3 - 8 kPa', systemTag: '园区天然气管线', anomalyDetail: '管道气压偏高', triggerTime: '2026-11-04 10:15', status: '未处理', snapshot: asianMaleImg },
    { id: 'prs-7', code: 'PRS-20261103-007', type: '压力告警', deviceName: '精密空调冷媒压力探针', location: '3F核心机房1#空调', pipePressure: '2.80 MPa', safeRange: '1.50 - 2.20 MPa', systemTag: '机房精密制冷', anomalyDetail: '冷媒高压保护', triggerTime: '2026-11-03 15:20', status: '已处理', snapshot: asianGlassesImg },
    { id: 'prs-8', code: 'PRS-20261103-008', type: '压力告警', deviceName: '雨水回收泵出口传感器', location: 'B2雨水泵房', pipePressure: '0.10 MPa', safeRange: '0.30 - 0.50 MPa', systemTag: '雨水回用系统', anomalyDetail: '泵吸入空转欠压', triggerTime: '2026-11-03 09:05', status: '已处理', snapshot: asianFemaleImg },
    { id: 'prs-9', code: 'PRS-20261102-009', type: '压力告警', deviceName: '气体灭火瓶组压力表', location: '1F配电室瓶组间', pipePressure: '3.1 MPa', safeRange: '4.0 - 4.5 MPa', systemTag: '七氟丙烷灭火瓶组', anomalyDetail: '灭火药剂泄漏欠压', triggerTime: '2026-11-02 14:40', status: '未处理', snapshot: asianMaleImg },
    { id: 'prs-10', code: 'PRS-20261101-010', type: '压力告警', deviceName: '定压补水装置压力开关', location: 'T3-屋顶暖通补水间', pipePressure: '0.12 MPa', safeRange: '0.25 - 0.45 MPa', systemTag: '暖通定压补水', anomalyDetail: '定压系统欠压', triggerTime: '2026-11-01 12:30', status: '已处理', snapshot: asianGlassesImg },
    { id: 'prs-11', code: 'PRS-20261031-011', type: '压力告警', deviceName: '高层生活加压管网变送器', location: 'T1-15F减压阀组', pipePressure: '0.85 MPa', safeRange: '0.35 - 0.60 MPa', systemTag: '高区给水系统', anomalyDetail: '减压阀故障超压', triggerTime: '2026-10-31 17:15', status: '未处理', snapshot: asianFemaleImg },
    { id: 'prs-12', code: 'PRS-20261031-012', type: '压力告警', deviceName: '冷却水循环泵进口压力表', location: 'B2冷却泵房', pipePressure: '0.05 MPa', safeRange: '0.15 - 0.35 MPa', systemTag: '暖通冷却水循环', anomalyDetail: '气蚀欠压风险', triggerTime: '2026-10-31 10:25', status: '已处理', snapshot: asianMaleImg },
    { id: 'prs-13', code: 'PRS-20261030-013', type: '压力告警', deviceName: '压缩空气总管压力计', location: 'T3-1F实验车间', pipePressure: '0.35 MPa', safeRange: '0.60 - 0.85 MPa', systemTag: '工业压缩空气', anomalyDetail: '空压管网严重欠压', triggerTime: '2026-10-30 16:40', status: '已处理', snapshot: asianGlassesImg },
    { id: 'prs-14', code: 'PRS-20261030-014', type: '压力告警', deviceName: '纯水系统反渗透入口表', location: '纯水处理机房', pipePressure: '1.80 MPa', safeRange: '0.90 - 1.40 MPa', systemTag: '纯水制备系统', anomalyDetail: '膜组件阻塞超压', triggerTime: '2026-10-30 08:50', status: '未处理', snapshot: asianFemaleImg },
    { id: 'prs-15', code: 'PRS-20261029-015', type: '压力告警', deviceName: '热交换站二次侧供水表', location: 'B1换热站', pipePressure: '0.75 MPa', safeRange: '0.30 - 0.50 MPa', systemTag: '采暖热力管网', anomalyDetail: '供热循环超压', triggerTime: '2026-10-29 19:05', status: '已处理', snapshot: asianMaleImg },
    { id: 'prs-16', code: 'PRS-20261029-016', type: '压力告警', deviceName: '室外消火栓环状管网表', location: '园区东门消火栓', pipePressure: '0.15 MPa', safeRange: '0.30 - 0.60 MPa', systemTag: '室外消防管网', anomalyDetail: '管网泄漏欠压', triggerTime: '2026-10-29 11:30', status: '已处理', snapshot: asianGlassesImg },
    { id: 'prs-17', code: 'PRS-20261028-017', type: '压力告警', deviceName: '真空吸引泵站负压表', location: 'T3-3F医疗实验区', pipePressure: '-0.02 MPa', safeRange: '-0.08 - -0.05 MPa', systemTag: '医用/实验负压系统', anomalyDetail: '负压抽吸不足', triggerTime: '2026-10-28 16:10', status: '未处理', snapshot: asianFemaleImg },
    { id: 'prs-18', code: 'PRS-20261028-018', type: '压力告警', deviceName: '太阳能热水循环泵出口表', location: 'T1-屋顶集热场', pipePressure: '0.55 MPa', safeRange: '0.20 - 0.40 MPa', systemTag: '太阳能热水管网', anomalyDetail: '管道堵塞高压', triggerTime: '2026-10-28 09:20', status: '已处理', snapshot: asianMaleImg },
    { id: 'prs-19', code: 'PRS-20261027-019', type: '压力告警', deviceName: '洁净室微正压差传感器', location: 'T3-4F无尘车间', pipePressure: '2 Pa', safeRange: '10 - 25 Pa', systemTag: '洁净室压差控制', anomalyDetail: '正压失衡外气倒灌', triggerTime: '2026-10-27 15:45', status: '未处理', snapshot: asianGlassesImg },
    { id: 'prs-20', code: 'PRS-20261027-020', type: '压力告警', deviceName: '高压细水雾灭火泵出口表', location: 'T2-3F档案室灭火站', pipePressure: '14.0 MPa', safeRange: '10.0 - 12.0 MPa', systemTag: '细水雾灭火系统', anomalyDetail: '细水雾管网超压', triggerTime: '2026-10-27 10:30', status: '已处理', snapshot: asianFemaleImg },
    { id: 'prs-21', code: 'PRS-20261026-021', type: '压力告警', deviceName: '变频供水高区出水表', location: 'T1-20F转换层', pipePressure: '0.22 MPa', safeRange: '0.45 - 0.70 MPa', systemTag: '超高层生活给水', anomalyDetail: '高区水压过低', triggerTime: '2026-10-26 18:40', status: '已处理', snapshot: asianMaleImg },
    { id: 'prs-22', code: 'PRS-20261026-022', type: '压力告警', deviceName: '水冷机组冷凝器压力表', location: 'B2冷机房', pipePressure: '1.95 MPa', safeRange: '1.20 - 1.60 MPa', systemTag: '冷水机组冷凝回路', anomalyDetail: '高压保护报警', triggerTime: '2026-10-26 12:10', status: '未处理', snapshot: asianGlassesImg },
    { id: 'prs-23', code: 'PRS-20261025-023', type: '压力告警', deviceName: '地下车库冲洗水管压变', location: 'B1保洁水嘴', pipePressure: '0.65 MPa', safeRange: '0.20 - 0.40 MPa', systemTag: '保洁水管网络', anomalyDetail: '管路冲高压力', triggerTime: '2026-10-25 16:25', status: '已处理', snapshot: asianFemaleImg },
    { id: 'prs-24', code: 'PRS-20261025-024', type: '压力告警', deviceName: '发电机组柴油供油管道表', location: '发电机房油泵间', pipePressure: '0.04 MPa', safeRange: '0.12 - 0.25 MPa', systemTag: '柴油发电机供油', anomalyDetail: '供油压力偏低', triggerTime: '2026-10-25 11:05', status: '未处理', snapshot: asianMaleImg },
    { id: 'prs-25', code: 'PRS-20261024-025', type: '压力告警', deviceName: '中水处理反洗过滤器表', location: '水处理站', pipePressure: '0.48 MPa', safeRange: '0.15 - 0.30 MPa', systemTag: '中水过滤管线', anomalyDetail: '滤芯截污压差过大', triggerTime: '2026-10-24 15:00', status: '已处理', snapshot: asianGlassesImg },
];

/**
 * 按触发日期区间与关键字过滤压力告警，并按触发时间倒序排列。
 * 关键字匹配设备名称、告警编号、设备位置、所属管线系统或压差风险说明（包含匹配）；任一条件为空时该条件不过滤。
 */
export function filterPressureAlarms(
  alarms: PressureAlarm[],
  query: PressureAlarmQuery,
): PressureAlarm[] {
  const keyword = query.keyword.trim();
  return alarms
    .filter((alarm) => {
      const date = alarm.triggerTime.slice(0, 10);
      if (keyword && !alarm.deviceName.includes(keyword) && !alarm.code.includes(keyword) && !alarm.location.includes(keyword) && !alarm.systemTag.includes(keyword) && !alarm.anomalyDetail.includes(keyword)) return false;
      if (query.startDate && date < query.startDate) return false;
      if (query.endDate && date > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.triggerTime.localeCompare(a.triggerTime));
}

/** 由压力告警列表汇总统计：告警总数、已处理数与未处理数。 */
export function summarizePressureAlarms(
  alarms: PressureAlarm[],
): PressureAlarmSummary {
  return {
    total: alarms.length,
    handledCount: alarms.filter((alarm) => alarm.status === '已处理').length,
    unhandledCount: alarms.filter((alarm) => alarm.status === '未处理').length,
  };
}
