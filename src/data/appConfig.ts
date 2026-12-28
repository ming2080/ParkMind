/**
 * 应用运行时配置：默认模块、遥测波动模拟、审计日志操作人
 * 及告警转工单的优先级映射集中维护，App 只负责状态流转。
 * 时间戳格式与遥测抖动口径在此统一，各动作不再各写一份。
 */
import type { AppRuntimeConfig } from '../types/ibms';

export const APP_RUNTIME_CONFIG: AppRuntimeConfig = {
  defaultModule: 'dashboard',
  telemetry: {
    intervalMs: 4000,
    skippedStatuses: ['停机', '离线'],
    tempAmplitude: 0.4,
    pressureAmplitude: 0.02,
    pressureFloor: 0.1,
    powerAmplitude: 5,
    powerFloor: 1,
    refreshTempAmplitude: 0.3,
    refreshPowerAmplitude: 4,
  },
  auditActor: {
    operator: '陈工 (系统管理员)',
    role: '超级管理员',
    ipAddress: '192.168.10.2',
    result: '成功',
  },
  alarmWorkOrderPriority: {
    紧急: '特急',
    重要: '紧急',
    次要: '普通',
    提示: '普通',
  },
  defaultAlarmAssignee: '张海波 (暖通工程师)',
  deviceAlarmPriority: '紧急',
  deviceNormalPriority: '普通',
  batchConfirmStatus: '处理中',
  batchConfirmRemark: '值班工程师批量一键确认',
};

/** 统一时间戳：YYYY-MM-DD HH:mm:ss（本地时间）。 */
export function formatTimestamp(date: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

/**
 * 遥测值单次抖动：在原值上叠加 ±amplitude/2 的随机量，
 * 按 digits 位小数取整；传入 floor 时不低于下限。原值缺失时保持缺失。
 */
export function jitterTelemetryValue(
  value: number | undefined,
  amplitude: number,
  digits: number,
  floor?: number,
): number | undefined {
  if (value === undefined) return undefined;
  const jittered = value + (Math.random() - 0.5) * amplitude;
  const bounded = floor !== undefined ? Math.max(floor, jittered) : jittered;
  return parseFloat(bounded.toFixed(digits));
}
