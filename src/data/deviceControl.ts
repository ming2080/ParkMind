/**
 * 设备远程控制配置：自控模式选项、设定滑杆范围、文案与下发时序。
 * 与 DeviceControlModal 原内联口径一致，弹窗只负责渲染与交互状态；
 * 待下发变更由草稿与设备当前值逐项比对推导。
 */
import type {
  DeviceControlChangeSummary,
  DeviceControlConfig,
  DeviceControlDraft,
  DeviceItem,
} from '../types/ibms';

export const DEVICE_CONTROL_CONFIG: DeviceControlConfig = {
  controlModes: ['自动', '手动', '远程锁定'],
  targetTempRange: {
    min: 18.0,
    max: 28.0,
    step: 0.5,
    defaultValue: 24.0,
    recommendedValue: 24.0,
    recommendedLabel: '推荐舒适区间',
  },
  valveOpeningRange: { min: 0, max: 100, step: 5, defaultValue: 50 },
  brightnessRange: { min: 0, max: 100, step: 5, defaultValue: 80 },
  applyDelayMs: 600,
  successHoldMs: 2500,
  permissionLabel: '权限: 工程师及以上已授权',
  alarmWarning: '该设备当前存在活动告警事件，请谨慎执行强制启停操作！',
  successMessage: '指令已成功下发至现场PLC网关，点位状态已同步！',
  noChangeLabel: '暂无待下发变更，下发将同步当前设定',
  pendingChangeLabel: '待下发变更',
};

/** 由设备当前状态生成控制草稿：未上报的点位用配置兜底值。 */
export function createDeviceControlDraft(device: DeviceItem): DeviceControlDraft {
  return {
    switchOn: device.telemetry.switchOn ?? (device.status === '运行'),
    controlMode: device.controlMode,
    targetTemp: device.telemetry.targetTemp ?? DEVICE_CONTROL_CONFIG.targetTempRange.defaultValue,
    valveOpening: device.telemetry.valveOpening ?? DEVICE_CONTROL_CONFIG.valveOpeningRange.defaultValue,
    brightness: device.telemetry.brightness ?? DEVICE_CONTROL_CONFIG.brightnessRange.defaultValue,
  };
}

/** 逐项比对草稿与设备当前值，汇总待下发变更（仅比对设备已上报的设定点位）。 */
export function summarizeDeviceControlChanges(
  device: DeviceItem,
  draft: DeviceControlDraft,
): DeviceControlChangeSummary {
  const current = createDeviceControlDraft(device);
  const items: string[] = [];
  if (draft.switchOn !== current.switchOn) {
    items.push(`启停 ${current.switchOn ? '开启' : '关闭'} → ${draft.switchOn ? '开启' : '关闭'}`);
  }
  if (draft.controlMode !== current.controlMode) {
    items.push(`自控模式 ${current.controlMode} → ${draft.controlMode}`);
  }
  if (device.telemetry.targetTemp !== undefined && draft.targetTemp !== current.targetTemp) {
    items.push(`目标温度 ${current.targetTemp.toFixed(1)}℃ → ${draft.targetTemp.toFixed(1)}℃`);
  }
  if (device.telemetry.valveOpening !== undefined && draft.valveOpening !== current.valveOpening) {
    items.push(`阀门开度 ${current.valveOpening}% → ${draft.valveOpening}%`);
  }
  if (device.telemetry.brightness !== undefined && draft.brightness !== current.brightness) {
    items.push(`调光亮度 ${current.brightness}% → ${draft.brightness}%`);
  }
  return { count: items.length, items };
}

/** 生成控制指令审计日志文案：变更项由汇总推导，无变更时标注同步当前设定。 */
export function buildDeviceControlLog(draft: DeviceControlDraft, summary: DeviceControlChangeSummary): string {
  const detail = summary.count > 0 ? summary.items.join('；') : '无设定变更，同步当前设定';
  return `远程下发控制指令: 启停状态[${draft.switchOn ? '开启' : '关闭'}], 控制模式[${draft.controlMode}], ${detail}`;
}
