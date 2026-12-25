/**
 * 系统管理-告警管理-事件管理数据：事件规则列表、关键字过滤与启停统计。
 * 演示数据与 SystemView 原内联记录口径一致，统计数字均由数据算出。
 */
import type { SystemEventRule, SystemEventSummary } from '../types/ibms';

export const INITIAL_SYSTEM_EVENT_RULES: SystemEventRule[] = [
  { id: 'evt-1', name: '电耗超标', subsystem: '远程抄表', deviceType: '电表', monitorDev: '电表1、电表2', valName: '当月电耗', duration: '0min', condition: '大于', threshold: '100', unit: 'kWh', status: '启用' },
  { id: 'evt-2', name: '温度超标', subsystem: '环境监测', deviceType: '温湿度传感器', monitorDev: '感应器1、感应器2', valName: '温度值', duration: '5min', condition: '大于', threshold: '45', unit: '°C', status: '启用' },
  { id: 'evt-3', name: '烟感异常', subsystem: '消防系统', deviceType: '烟感探测器', monitorDev: '烟感1、烟感2', valName: '烟雾浓度', duration: '1min', condition: '大于', threshold: '50', unit: 'ppm', status: '启用' },
  { id: 'evt-4', name: '水压欠压', subsystem: '给排水', deviceType: '水压表', monitorDev: '水压表1、水压表2', valName: '管道水压', duration: '10min', condition: '小于', threshold: '0.3', unit: 'MPa', status: '启用' },
  { id: 'evt-5', name: '门禁超时', subsystem: '门禁系统', deviceType: '门禁读卡器', monitorDev: '读卡器1、读卡器2', valName: '通行时长', duration: '2min', condition: '大于', threshold: '60', unit: 's', status: '启用' },
  { id: 'evt-6', name: '摄像头离线', subsystem: '视频监控', deviceType: '高清摄像机', monitorDev: '摄像头1、摄像头2', valName: '丢包率', duration: '15min', condition: '大于', threshold: '5', unit: '%', status: '启用' },
  { id: 'evt-7', name: '变压器过载', subsystem: '变配电', deviceType: '高压柜', monitorDev: '高压柜1、高压柜2', valName: '负载率', duration: '30min', condition: '大于', threshold: '90', unit: '%', status: '启用' },
  { id: 'evt-8', name: '湿度超标', subsystem: '环境监测', deviceType: '温湿度传感器', monitorDev: '传感器1、传感器2', valName: '湿度值', duration: '3min', condition: '大于', threshold: '80', unit: '%', status: '停用' },
  { id: 'evt-9', name: '光照不足', subsystem: '智慧照明', deviceType: '光感探头', monitorDev: '探头1、探头2', valName: '光照度', duration: '0min', condition: '小于', threshold: '20', unit: 'Lux', status: '停用' },
  { id: 'evt-10', name: '风机过热', subsystem: '暖通空调', deviceType: '风机箱', monitorDev: '风机1、风机2', valName: '转速值', duration: '8min', condition: '大于', threshold: '1500', unit: 'RPM', status: '启用' },
];

/** 按关键字过滤事件规则：匹配事件名称、子系统、设备类型、监测设备或值名称（不区分大小写包含匹配）；关键字为空时不过滤。 */
export function filterSystemEventRules(rules: SystemEventRule[], keyword: string): SystemEventRule[] {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return rules;
  return rules.filter((rule) =>
    [rule.name, rule.subsystem, rule.deviceType, rule.monitorDev, rule.valName]
      .some((field) => field.toLowerCase().includes(kw)),
  );
}

/** 由事件规则列表汇总统计：事件总数、启用数、停用数与涉及子系统数。 */
export function summarizeSystemEventRules(rules: SystemEventRule[]): SystemEventSummary {
  return {
    total: rules.length,
    enabledCount: rules.filter((rule) => rule.status === '启用').length,
    disabledCount: rules.filter((rule) => rule.status === '停用').length,
    subsystemCount: new Set(rules.map((rule) => rule.subsystem)).size,
  };
}
