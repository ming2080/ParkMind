/**
 * 系统管理-告警管理-联动设置数据：联动策略列表、关键字过滤与启停统计。
 * 演示数据与 SystemView 原内联记录口径一致，统计数字均由数据算出。
 */
import type { LinkageConfig, LinkageSummary } from '../types/ibms';

export const INITIAL_LINKAGE_CONFIGS: LinkageConfig[] = [
  { id: 'lnk-1', name: '空调联动01', subsystem: '环境监测', deviceType: '感应器', monitorDev: '感应器1', alarmType: '温度告警', eventName: '高温事件', valName: '温度', duration: '5min', condition: '大于', threshold: '36', unit: '°C', status: '启用', isEnabled: true },
  { id: 'lnk-2', name: '空调联动02', subsystem: '环境监测', deviceType: '感应器', monitorDev: '感应器2', alarmType: '温度告警', eventName: '低温事件', valName: '温度', duration: '5min', condition: '小于', threshold: '6', unit: '°C', status: '启用', isEnabled: true },
  { id: 'lnk-3', name: '消防烟感联动报警闭环', subsystem: '消防系统', deviceType: '烟感探测器', monitorDev: '烟感1', alarmType: '消防告警', eventName: '烟雾超标', valName: '浓度', duration: '1min', condition: '大于', threshold: '50', unit: 'ppm', status: '启用', isEnabled: true },
  { id: 'lnk-4', name: '黑名单人脸抓拍告警联动', subsystem: '视频监控', deviceType: '安防摄像头', monitorDev: '摄像头1', alarmType: '安防告警', eventName: '黑名单抓拍', valName: '相似度', duration: '0min', condition: '大于', threshold: '90', unit: '%', status: '启用', isEnabled: true },
  { id: 'lnk-5', name: '机房过温紧急调冷联动', subsystem: '暖通空调', deviceType: '温湿度传感器', monitorDev: '传感器1', alarmType: '环境告警', eventName: '机房高温', valName: '温度', duration: '3min', condition: '大于', threshold: '32', unit: '°C', status: '启用', isEnabled: true },
  { id: 'lnk-6', name: '水泵超压泄压联动', subsystem: '给排水', deviceType: '压力表', monitorDev: '水压表1', alarmType: '压力告警', eventName: '管道超压', valName: '水压', duration: '2min', condition: '大于', threshold: '1.2', unit: 'MPa', status: '启用', isEnabled: true },
  { id: 'lnk-7', name: '夜间公区照明节能关断', subsystem: '智慧照明', deviceType: '智能电表', monitorDev: '电表1', alarmType: '能耗告警', eventName: '能耗超标', valName: '电耗', duration: '10min', condition: '大于', threshold: '100', unit: 'kWh', status: '启用', isEnabled: true },
  { id: 'lnk-8', name: '周界红外对射防区联动', subsystem: '防盗告警', deviceType: '红外对射器', monitorDev: '对射1', alarmType: '周界告警', eventName: '红外遮挡', valName: '阻断值', duration: '0min', condition: '等于', threshold: '1', unit: '次', status: '启用', isEnabled: true },
  { id: 'lnk-9', name: '车库CO超标排风联动', subsystem: '环境监测', deviceType: '空气质量检测仪', monitorDev: '检测仪1', alarmType: '空气质量', eventName: 'CO超标', valName: '浓度', duration: '5min', condition: '大于', threshold: '30', unit: 'ppm', status: '启用', isEnabled: true },
  { id: 'lnk-10', name: '高位水箱溢水预警联动', subsystem: '给排水', deviceType: '超声波液位计', monitorDev: '液位计1', alarmType: '液位告警', eventName: '高位溢水', valName: '水位', duration: '3min', condition: '大于', threshold: '3.8', unit: 'm', status: '启用', isEnabled: true },
];

/** 按关键字过滤联动策略：匹配策略名称、子系统、告警类型、事件名称或监测设备（不区分大小写包含匹配）；关键字为空时不过滤。 */
export function filterLinkageConfigs(configs: LinkageConfig[], keyword: string): LinkageConfig[] {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return configs;
  return configs.filter((config) =>
    [config.name, config.subsystem, config.alarmType, config.eventName, config.monitorDev]
      .some((field) => field.toLowerCase().includes(kw)),
  );
}

/** 由联动策略列表汇总统计：策略总数、启用数、停用数与涉及告警类型数。 */
export function summarizeLinkageConfigs(configs: LinkageConfig[]): LinkageSummary {
  return {
    total: configs.length,
    enabledCount: configs.filter((config) => config.isEnabled).length,
    disabledCount: configs.filter((config) => !config.isEnabled).length,
    alarmTypeCount: new Set(configs.map((config) => config.alarmType)).size,
  };
}
