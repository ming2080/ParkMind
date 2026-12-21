/**
 * 驾驶舱数字孪生楼宇热点数据：热点位置、状态与接入设备数。
 * 演示数据与 DashboardView 原内联热点口径一致，汇总与筛选均由数据推导。
 */

import type {
  BuildingHotspot,
  BuildingHotspotStatus,
  BuildingHotspotSummary,
} from '../types/ibms';

export type { BuildingHotspot, BuildingHotspotStatus, BuildingHotspotSummary };

export const INITIAL_BUILDING_HOTSPOTS: BuildingHotspot[] = [
  {
    id: 'A-TOWER',
    name: 'A座 研发大厦 (18F)',
    x: '24%',
    y: '38%',
    status: 'normal',
    load: '540 kW',
    temp: '24.2 ℃',
    devices: 512,
    subsystem: '暖通·照明·门禁',
  },
  {
    id: 'B-TOWER',
    name: 'B座 行政总部 (12F)',
    x: '76%',
    y: '34%',
    status: 'normal',
    load: '380 kW',
    temp: '23.5 ℃',
    devices: 380,
    subsystem: '变配电·环境感知',
  },
  {
    id: 'POWER-CENTER',
    name: '动力中心 (冷热站/配电)',
    x: '50%',
    y: '22%',
    status: 'warning',
    load: '1,740 kW',
    temp: '冷水 7.2℃',
    devices: 240,
    subsystem: '冷热源·10kV变配电',
  },
  {
    id: 'GARAGE',
    name: '智能地下车库 (B1-B2)',
    x: '38%',
    y: '68%',
    status: 'normal',
    load: '剩余车位: 142/500',
    temp: 'CO浓度: 12 ppm',
    devices: 160,
    subsystem: '排风排烟·集水泵',
  },
  {
    id: 'PLAZA',
    name: '中央生态绿化广场景观',
    x: '58%',
    y: '56%',
    status: 'normal',
    load: '环境指数: 优',
    temp: '微气象: 22℃ AQI 32',
    devices: 95,
    subsystem: '景观照明·喷泉自控',
  },
];

/** 热点状态筛选选项（全部/正常/预警），文案与状态值对应。 */
export const BUILDING_HOTSPOT_STATUS_OPTIONS: Array<{
  value: 'all' | BuildingHotspotStatus;
  label: string;
}> = [
  { value: 'all', label: '全部热点' },
  { value: 'normal', label: '正常' },
  { value: 'warning', label: '预警' },
];

/** 由热点列表汇总：总数、正常数、预警数与接入设备总数。 */
export function summarizeBuildingHotspots(
  hotspots: BuildingHotspot[],
): BuildingHotspotSummary {
  return {
    total: hotspots.length,
    normal: hotspots.filter((hotspot) => hotspot.status === 'normal').length,
    warning: hotspots.filter((hotspot) => hotspot.status === 'warning').length,
    totalDevices: hotspots.reduce((sum, hotspot) => sum + hotspot.devices, 0),
  };
}

/** 按状态真实过滤楼宇热点，all 时返回全部。 */
export function filterBuildingHotspots(
  hotspots: BuildingHotspot[],
  status: 'all' | BuildingHotspotStatus,
): BuildingHotspot[] {
  if (status === 'all') return hotspots;
  return hotspots.filter((hotspot) => hotspot.status === status);
}
