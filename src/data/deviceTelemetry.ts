/**
 * 设备遥测字段表：设备控制弹窗遥测卡片的字段、单位与显示精度。
 * 仅展示设备已上报的点位，读数文案由字段表与遥测值合并推导。
 */
import type { DeviceItem, DeviceTelemetryField, DeviceTelemetryReading } from '../types/ibms';

export const DEVICE_TELEMETRY_FIELDS: DeviceTelemetryField[] = [
  { id: 'temp', label: '实测温度', unit: '℃', decimals: 1 },
  { id: 'pressure', label: '管网压力', unit: 'MPa', decimals: 2 },
  { id: 'frequency', label: '运行频率', unit: 'Hz', decimals: 1 },
  { id: 'power', label: '瞬时功率', unit: 'kW', decimals: 1 },
  { id: 'currentFloor', label: '当前轿厢层', unit: 'F', decimals: 0 },
  { id: 'runHours', label: '累计运行', unit: 'h', decimals: 0 },
];

/** 按字段表顺序列出设备已上报的遥测读数，未上报点位不展示。 */
export function listDeviceTelemetryReadings(device: DeviceItem): DeviceTelemetryReading[] {
  return DEVICE_TELEMETRY_FIELDS.flatMap((field) => {
    const value = device.telemetry[field.id];
    if (value === undefined) return [];
    return [{ id: field.id, label: field.label, unit: field.unit, valueText: value.toFixed(field.decimals) }];
  });
}
