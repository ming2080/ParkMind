/**
 * 异常告警数据：设备告警-异常告警页的列表、查询过滤与统计。
 * 演示数据与 AlarmsView 内的记录口径一致，统计数字均由数据算出。
 */
import type { AbnormalAlarm, AbnormalAlarmQuery, AbnormalAlarmSummary } from '../types/ibms';
import asianMaleImg from '../assets/images/asian_male_portrait_1794054874770.jpg';
import asianFemaleImg from '../assets/images/asian_female_portrait_1794054893192.jpg';
import asianGlassesImg from '../assets/images/asian_man_glasses_1794054909500.jpg';

export const INITIAL_ABNORMAL_ALARMS: AbnormalAlarm[] = [
    { id: 'abn-1', code: 'ABN-20261106-001', type: '异常告警', deviceName: '2#冷冻水循环泵', location: 'B2冷站机房', paramItem: '电机轴承振动', measuredDeviation: '7.8 mm/s (上限 4.5 mm/s)', healthScore: '62% (轴承磨损异响)', triggerTime: '2026-11-06 15:45', status: '未处理', snapshot: asianGlassesImg },
    { id: 'abn-2', code: 'ABN-20261106-002', type: '异常告警', deviceName: '1#变压器绕组测温仪', location: '10kV变电所', paramItem: 'A相绕组温度', measuredDeviation: '108°C (警戒 90°C)', healthScore: '70% (负荷偏高超温)', triggerTime: '2026-11-06 12:00', status: '已处理', snapshot: asianFemaleImg },
    { id: 'abn-3', code: 'ABN-20261105-003', type: '异常告警', deviceName: 'T1-4F送风机', location: 'T1-4F空调机房', paramItem: '风机皮带张力/转速', measuredDeviation: '转速衰减 18% (打滑)', healthScore: '68% (皮带松弛需紧固)', triggerTime: '2026-11-05 16:10', status: '未处理', snapshot: asianMaleImg },
    { id: 'abn-4', code: 'ABN-20261105-004', type: '异常告警', deviceName: '二次供水加压泵', location: 'B1生活水泵房', paramItem: '泵体工作三相电流', measuredDeviation: '三相电流不平衡度 14%', healthScore: '75% (叶片轻微缠绕)', triggerTime: '2026-11-05 10:45', status: '已处理', snapshot: asianGlassesImg },
    { id: 'abn-5', code: 'ABN-20261104-005', type: '异常告警', deviceName: 'B1高压电容补偿柜', location: '高压配电室', paramItem: '电容器运行温度/电容', measuredDeviation: '电容衰减 22% (谐波大)', healthScore: '65% (需更换电容单元)', triggerTime: '2026-11-04 14:30', status: '已处理', snapshot: asianFemaleImg },
    { id: 'abn-6', code: 'ABN-20261104-006', type: '异常告警', deviceName: '1#客梯曳引机', location: 'T2大楼顶层机房', paramItem: '曳引轮减速箱油温', measuredDeviation: '油温 78°C (正常 <60°C)', healthScore: '58% (润滑油老化劣质)', triggerTime: '2026-11-04 09:15', status: '未处理', snapshot: asianMaleImg },
    { id: 'abn-7', code: 'ABN-20261103-007', type: '异常告警', deviceName: '屋顶冷却塔风机01', location: 'T3屋顶', paramItem: '风机叶片动平衡', measuredDeviation: '振动超标 6.2 mm/s', healthScore: '72% (叶片积垢配重偏)', triggerTime: '2026-11-03 16:40', status: '已处理', snapshot: asianGlassesImg },
    { id: 'abn-8', code: 'ABN-20261103-008', type: '异常告警', deviceName: '柴油发电机组蓄电池', location: '柴油发电机房', paramItem: '启动电池内阻', measuredDeviation: '内阻升高 35% (充不进)', healthScore: '52% (电池寿命濒临极限)', triggerTime: '2026-11-03 10:50', status: '已处理', snapshot: asianFemaleImg },
    { id: 'abn-9', code: 'ABN-20261102-009', type: '异常告警', deviceName: '弱电机房UPS后备电源', location: 'T1-3F弱电中心', paramItem: '浮充电压/单体温升', measuredDeviation: '3#单体电压偏低 11.2V', healthScore: '60% (单体电池损坏)', triggerTime: '2026-11-02 15:10', status: '未处理', snapshot: asianMaleImg },
    { id: 'abn-10', code: 'ABN-20261101-010', type: '异常告警', deviceName: '中央空调电子膨胀阀', location: 'B1空调主机', paramItem: '阀门开度反馈偏差', measuredDeviation: '开度反馈漂移 15%', healthScore: '78% (步进电机老化)', triggerTime: '2026-11-01 11:20', status: '已处理', snapshot: asianGlassesImg },
    { id: 'abn-11', code: 'ABN-20261031-011', type: '异常告警', deviceName: '3#排烟风机轴承箱', location: 'T2-B2排烟机房', paramItem: '轴承运行温度', measuredDeviation: '油温 85°C (正常 <65°C)', healthScore: '61% (缺失润滑干磨)', triggerTime: '2026-10-31 16:30', status: '未处理', snapshot: asianFemaleImg },
    { id: 'abn-12', code: 'ABN-20261031-012', type: '异常告警', deviceName: '高压开关柜铜排母线', location: '10kV变电所3#柜', paramItem: '红外接头温升差', measuredDeviation: '温差 32°C (接触电阻大)', healthScore: '66% (螺栓松动氧化)', triggerTime: '2026-10-31 10:15', status: '已处理', snapshot: asianMaleImg },
    { id: 'abn-13', code: 'ABN-20261030-013', type: '异常告警', deviceName: '生活加压泵2#水泵', location: 'B1给水泵房', paramItem: '机械密封泄漏率', measuredDeviation: '泄漏滴答 40滴/min', healthScore: '55% (机封动静环磨损)', triggerTime: '2026-10-30 17:10', status: '已处理', snapshot: asianGlassesImg },
    { id: 'abn-14', code: 'ABN-20261030-014', type: '异常告警', deviceName: '2#冷水机组蒸发器', location: 'B2冷站', paramItem: '蒸发器端温差', measuredDeviation: '端温差 4.2°C (正常 <1.5°C)', healthScore: '64% (铜管结垢需清洗)', triggerTime: '2026-10-30 08:35', status: '未处理', snapshot: asianFemaleImg },
    { id: 'abn-15', code: 'ABN-20261029-015', type: '异常告警', deviceName: 'T1-屋顶空调冷却塔', location: 'T1-屋顶平台', paramItem: '减速箱齿轮噪声震动', measuredDeviation: '噪声 88dB (超标 15dB)', healthScore: '59% (齿轮崩齿磨损)', triggerTime: '2026-10-29 18:45', status: '已处理', snapshot: asianMaleImg },
    { id: 'abn-16', code: 'ABN-20261029-016', type: '异常告警', deviceName: '变频二次供水泵3#泵', location: 'T3-B1水泵房', paramItem: '逆变模块散热片温度', measuredDeviation: '散热片 92°C (风扇停转)', healthScore: '50% (散热风扇堵转)', triggerTime: '2026-10-29 09:10', status: '已处理', snapshot: asianGlassesImg },
    { id: 'abn-17', code: 'ABN-20261028-017', type: '异常告警', deviceName: '柴油发电机曲轴箱', location: '柴发机房', paramItem: '机油压力与黏度', measuredDeviation: '油压 0.18MPa (偏低)', healthScore: '63% (机油稀释或泵磨损)', triggerTime: '2026-10-28 16:00', status: '未处理', snapshot: asianFemaleImg },
    { id: 'abn-18', code: 'ABN-20261028-018', type: '异常告警', deviceName: '消防喷淋增压稳压泵', location: 'T2-屋顶消防间', paramItem: '稳压泵启动频率', measuredDeviation: '启动 12次/h (正常 <3次)', healthScore: '67% (稳压罐气囊微漏)', triggerTime: '2026-10-28 10:25', status: '已处理', snapshot: asianMaleImg },
    { id: 'abn-19', code: 'ABN-20261027-019', type: '异常告警', deviceName: 'DALI智能控制网关', location: 'T1-5F强电井', paramItem: '总线通讯误码率', measuredDeviation: '误码率 5.8% (信号衰减)', healthScore: '74% (屏蔽接地不良)', triggerTime: '2026-10-27 15:05', status: '未处理', snapshot: asianGlassesImg },
    { id: 'abn-20', code: 'ABN-20261027-020', type: '异常告警', deviceName: '污水提升泵1#泵', location: 'B2污泥坑', paramItem: '电机绝缘电阻', measuredDeviation: '绝缘电阻 1.2MΩ (正常 >5MΩ)', healthScore: '53% (电机绕组受潮)', triggerTime: '2026-10-27 10:40', status: '已处理', snapshot: asianFemaleImg },
    { id: 'abn-21', code: 'ABN-20261026-021', type: '异常告警', deviceName: 'T3-1F排风机机组', location: 'T3-1F风机房', paramItem: '风机叶轮静平衡', measuredDeviation: '偏心震动 8.2 mm/s', healthScore: '60% (叶片油污结垢)', triggerTime: '2026-10-26 17:50', status: '已处理', snapshot: asianMaleImg },
    { id: 'abn-22', code: 'ABN-20261026-022', type: '异常告警', deviceName: '纯水设备高压柱塞泵', location: '实验室水站', paramItem: '柱塞密封漏水量', measuredDeviation: '渗漏增加 25%', healthScore: '69% (密封圈老化)', triggerTime: '2026-10-26 11:15', status: '未处理', snapshot: asianGlassesImg },
    { id: 'abn-23', code: 'ABN-20261025-023', type: '异常告警', deviceName: '冷凝水循环泵1#泵', location: 'B1空调机房', paramItem: '联轴器对中偏差', measuredDeviation: '径向跳动 0.25mm', healthScore: '65% (橡胶垫胶圈磨损)', triggerTime: '2026-10-25 16:40', status: '已处理', snapshot: asianFemaleImg },
    { id: 'abn-24', code: 'ABN-20261025-024', type: '异常告警', deviceName: '地库扶梯无感调速器', location: 'B1-B2自动扶梯', paramItem: '变频器散热风扇转速', measuredDeviation: '转速降低 40%', healthScore: '56% (轴承含尘老化)', triggerTime: '2026-10-25 09:30', status: '未处理', snapshot: asianMaleImg },
    { id: 'abn-25', code: 'ABN-20261024-025', type: '异常告警', deviceName: '锅炉补水脱盐软化器', location: 'B2锅炉房', paramItem: '出水硬度指标', measuredDeviation: '硬度 0.08mmol/L (超标)', healthScore: '71% (树脂失效需再生)', triggerTime: '2026-10-24 14:15', status: '已处理', snapshot: asianGlassesImg },
];

/**
 * 按触发日期区间、处理状态与关键字过滤异常告警，并按触发时间倒序排列。
 * 关键字匹配预警设备、告警编号、位置、监测参数、偏离度或健康度（包含匹配）；任一条件为空/全部时该条件不过滤。
 */
export function filterAbnormalAlarms(
  alarms: AbnormalAlarm[],
  query: AbnormalAlarmQuery,
): AbnormalAlarm[] {
  const keyword = query.keyword.trim();
  return alarms
    .filter((alarm) => {
      const date = alarm.triggerTime.slice(0, 10);
      if (query.status !== '全部' && alarm.status !== query.status) return false;
      if (keyword && !alarm.deviceName.includes(keyword) && !alarm.code.includes(keyword) && !alarm.location.includes(keyword) && !alarm.paramItem.includes(keyword) && !alarm.measuredDeviation.includes(keyword) && !alarm.healthScore.includes(keyword)) return false;
      if (query.startDate && date < query.startDate) return false;
      if (query.endDate && date > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.triggerTime.localeCompare(a.triggerTime));
}

/** 由异常告警列表汇总统计：告警总数、已处理数、未处理数与平均健康度（解析健康度百分比）。 */
export function summarizeAbnormalAlarms(
  alarms: AbnormalAlarm[],
): AbnormalAlarmSummary {
  const healthValues = alarms
    .map((alarm) => parseInt(alarm.healthScore, 10))
    .filter((value) => !Number.isNaN(value));
  return {
    total: alarms.length,
    handledCount: alarms.filter((alarm) => alarm.status === '已处理').length,
    unhandledCount: alarms.filter((alarm) => alarm.status === '未处理').length,
    avgHealthScore: healthValues.length
      ? Math.round(healthValues.reduce((sum, value) => sum + value, 0) / healthValues.length)
      : 0,
  };
}
