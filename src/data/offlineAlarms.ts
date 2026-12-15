/**
 * 离线告警数据：设备告警-离线告警页的列表、查询过滤与统计。
 * 演示数据与 AlarmsView 内的离线告警记录口径一致，统计数字均由数据算出。
 */
import type { OfflineAlarm, OfflineAlarmQuery, OfflineAlarmSummary } from '../types/ibms';
import asianMaleImg from '../assets/images/asian_male_portrait_1794054874770.jpg';
import asianFemaleImg from '../assets/images/asian_female_portrait_1794054893192.jpg';
import asianGlassesImg from '../assets/images/asian_man_glasses_1794054909500.jpg';

export const INITIAL_OFFLINE_ALARMS: OfflineAlarm[] = [
    { id: 'off-1', code: 'OFF-20261106-001', type: '离线告警', deviceName: '3F弱电间交换机02', location: 'T1-3F弱电井', ipAddress: '192.168.10.45', duration: '离线 45 分钟', cause: '心跳丢包/端口异常断开', triggerTime: '2026-11-06 16:30', status: '未处理', snapshot: asianMaleImg },
    { id: 'off-2', code: 'OFF-20261106-002', type: '离线告警', deviceName: 'B1物联网网关箱', location: 'B1网络机房', ipAddress: '192.168.20.12', duration: '离线 2 小时', cause: '网关电源模块供电中断', triggerTime: '2026-11-06 14:10', status: '已处理', snapshot: asianFemaleImg },
    { id: 'off-3', code: 'OFF-20261105-003', type: '离线告警', deviceName: 'T2层控温湿度采集器', location: 'T2-5F弱电井', ipAddress: 'RS485-CH03', duration: '离线 15 分钟', cause: '485总线屏蔽线受干扰脱落', triggerTime: '2026-11-05 16:00', status: '未处理', snapshot: asianGlassesImg },
    { id: 'off-4', code: 'OFF-20261105-004', type: '离线告警', deviceName: '东门车牌抓拍机终端', location: '园区东门岗亭', ipAddress: '192.168.30.88', duration: '离线 3 小时', cause: '室外局域网光纤收发器损坏', triggerTime: '2026-11-05 09:20', status: '已处理', snapshot: asianMaleImg },
    { id: 'off-5', code: 'OFF-20261104-005', type: '离线告警', deviceName: '变电所电力仪表网关', location: '10kV变电所', ipAddress: 'MODBUS-GW01', duration: '离线 10 分钟', cause: 'Modbus-RTU协议超时断开', triggerTime: '2026-11-04 15:15', status: '已处理', snapshot: asianFemaleImg },
    { id: 'off-6', code: 'OFF-20261104-006', type: '离线告警', deviceName: '室外多参数气象站', location: '园区中心绿地', ipAddress: 'LoRa-NODE-09', duration: '离线 1 小时', cause: 'LoRa无线节点距离衰减失联', triggerTime: '2026-11-04 10:00', status: '未处理', snapshot: asianGlassesImg },
    { id: 'off-7', code: 'OFF-20261103-007', type: '离线告警', deviceName: '1F门禁控制器04', location: 'T3-1F东门闸机', ipAddress: '192.168.40.14', duration: '离线 50 分钟', cause: '控制器局域网IP冲突', triggerTime: '2026-11-03 17:30', status: '已处理', snapshot: asianMaleImg },
    { id: 'off-8', code: 'OFF-20261103-008', type: '离线告警', deviceName: 'B2智能电表集中器', location: 'B2配电间', ipAddress: 'MBUS-CONC-02', duration: '离线 4 小时', cause: 'M-Bus总线负载过载保护', triggerTime: '2026-11-03 11:05', status: '已处理', snapshot: asianFemaleImg },
    { id: 'off-9', code: 'OFF-20261102-009', type: '离线告警', deviceName: '冷站BACnet DDC控制器', location: 'B1冷冻站', ipAddress: 'BACnet-IP-101', duration: '离线 20 分钟', cause: 'DDC控制器以太网卡重启', triggerTime: '2026-11-02 13:45', status: '未处理', snapshot: asianGlassesImg },
    { id: 'off-10', code: 'OFF-20261101-010', type: '离线告警', deviceName: '消火栓压力无线采集节点', location: 'T1-屋顶水箱间', ipAddress: 'NB-IoT-9002', duration: '离线 5 小时', cause: 'NB-IoT模组电池欠压掉线', triggerTime: '2026-11-01 08:15', status: '已处理', snapshot: asianMaleImg },
    { id: 'off-11', code: 'OFF-20261031-011', type: '离线告警', deviceName: 'T2-4F照明AP网关', location: 'T2-4F弱电井', ipAddress: '192.168.10.88', duration: '离线 30 分钟', cause: 'PoE供电交换机端口闪断', triggerTime: '2026-10-31 16:20', status: '未处理', snapshot: asianGlassesImg },
    { id: 'off-12', code: 'OFF-20261031-012', type: '离线告警', deviceName: '景观喷泉DMX512控制器', location: '园区中庭控制箱', ipAddress: '192.168.50.22', duration: '离线 1.5 小时', cause: '控制主板防雷器击穿', triggerTime: '2026-10-31 10:05', status: '已处理', snapshot: asianFemaleImg },
    { id: 'off-13', code: 'OFF-20261030-013', type: '离线告警', deviceName: '冷水机组PLC网关', location: 'B2制冷站', ipAddress: '192.168.15.101', duration: '离线 25 分钟', cause: '网线插头松动接触不良', triggerTime: '2026-10-30 17:45', status: '已处理', snapshot: asianMaleImg },
    { id: 'off-14', code: 'OFF-20261030-014', type: '离线告警', deviceName: '高压电能质量分析仪', location: '10kV配电房1#进线', ipAddress: 'MODBUS-GW04', duration: '离线 3 小时', cause: '485通讯芯片击穿损坏', triggerTime: '2026-10-30 09:10', status: '未处理', snapshot: asianGlassesImg },
    { id: 'off-15', code: 'OFF-20261029-015', type: '离线告警', deviceName: 'T1-1F大堂人脸门禁机01', location: 'T1-1F主入口闸机', ipAddress: '192.168.40.20', duration: '离线 10 分钟', cause: '网络广播风暴导致卡顿', triggerTime: '2026-10-29 18:05', status: '已处理', snapshot: asianFemaleImg },
    { id: 'off-16', code: 'OFF-20261029-016', type: '离线告警', deviceName: '档案库温湿度WIFI网关', location: 'T3-B1档案库', ipAddress: '192.168.60.12', duration: '离线 4 小时', cause: 'AP信道干扰丢失连接', triggerTime: '2026-10-29 08:40', status: '已处理', snapshot: asianMaleImg },
    { id: 'off-17', code: 'OFF-20261028-017', type: '离线告警', deviceName: '地下车库抓拍摄像机12', location: 'B1坡道口', ipAddress: '192.168.30.44', duration: '离线 50 分钟', cause: '网络线缆破损断针', triggerTime: '2026-10-28 16:30', status: '未处理', snapshot: asianGlassesImg },
    { id: 'off-18', code: 'OFF-20261028-018', type: '离线告警', deviceName: '生活水泵房远程IO模块', location: 'B1水泵房', ipAddress: '192.168.20.95', duration: '离线 2 小时', cause: '24V直流开关电源故障', triggerTime: '2026-10-28 10:15', status: '已处理', snapshot: asianFemaleImg },
    { id: 'off-19', code: 'OFF-20261027-019', type: '离线告警', deviceName: '楼宇自控DDC主机08', location: 'T2-6F弱电井', ipAddress: '192.168.10.108', duration: '离线 15 分钟', cause: 'DDC固件自动更新重启', triggerTime: '2026-10-27 15:20', status: '未处理', snapshot: asianMaleImg },
    { id: 'off-20', code: 'OFF-20261027-020', type: '离线告警', deviceName: '柴油发电机集中监测终端', location: '柴发机房', ipAddress: '192.168.25.30', duration: '离线 6 小时', cause: '串口服务器断电掉线', triggerTime: '2026-10-27 10:50', status: '已处理', snapshot: asianGlassesImg },
    { id: 'off-21', code: 'OFF-20261026-021', type: '离线告警', deviceName: '西门卡口离线告警器', location: '园区西门闸机', ipAddress: '192.168.30.99', duration: '离线 40 分钟', cause: '千兆光纤盘纤断裂', triggerTime: '2026-10-26 18:25', status: '已处理', snapshot: asianFemaleImg },
    { id: 'off-22', code: 'OFF-20261026-022', type: '离线告警', deviceName: '智能水表M-Bus集中采集器', location: 'T1-10F水表井', ipAddress: 'MBUS-CONC-05', duration: '离线 1.2 小时', cause: '总线电压跌落低于12V', triggerTime: '2026-10-26 12:30', status: '未处理', snapshot: asianMaleImg },
    { id: 'off-23', code: 'OFF-20261025-023', type: '离线告警', deviceName: '光伏逆变器RS485转换器', location: 'T1-屋顶光伏区', ipAddress: 'RS485-PV-01', duration: '离线 3.5 小时', cause: '室外高温导致通讯模块过热', triggerTime: '2026-10-25 15:50', status: '已处理', snapshot: asianGlassesImg },
    { id: 'off-24', code: 'OFF-20261025-024', type: '离线告警', deviceName: '周界脉冲防区主机03', location: '园区南界警戒房', ipAddress: '192.168.70.15', duration: '离线 20 分钟', cause: '防区扩展卡掉线', triggerTime: '2026-10-25 09:10', status: '未处理', snapshot: asianFemaleImg },
    { id: 'off-25', code: 'OFF-20261024-025', type: '离线告警', deviceName: '电梯五方对讲IP网关', location: 'T3电梯机房', ipAddress: '192.168.80.10', duration: '离线 2.5 小时', cause: 'VoIP网关服务进程崩溃', triggerTime: '2026-10-24 14:35', status: '已处理', snapshot: asianMaleImg },
];

/**
 * 按触发日期区间与关键字过滤离线告警，并按触发时间倒序排列。
 * 关键字匹配离线设备、告警编号、具体位置、通讯协议/IP 或失联原因（包含匹配）；任一条件为空时该条件不过滤。
 */
export function filterOfflineAlarms(
  alarms: OfflineAlarm[],
  query: OfflineAlarmQuery,
): OfflineAlarm[] {
  const keyword = query.keyword.trim();
  return alarms
    .filter((alarm) => {
      const date = alarm.triggerTime.slice(0, 10);
      if (keyword && !alarm.deviceName.includes(keyword) && !alarm.code.includes(keyword) && !alarm.location.includes(keyword) && !alarm.ipAddress.includes(keyword) && !alarm.cause.includes(keyword)) return false;
      if (query.startDate && date < query.startDate) return false;
      if (query.endDate && date > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.triggerTime.localeCompare(a.triggerTime));
}

/** 由离线告警列表汇总统计：告警总数、已处理数与未处理数。 */
export function summarizeOfflineAlarms(
  alarms: OfflineAlarm[],
): OfflineAlarmSummary {
  return {
    total: alarms.length,
    handledCount: alarms.filter((alarm) => alarm.status === '已处理').length,
    unhandledCount: alarms.filter((alarm) => alarm.status === '未处理').length,
  };
}
