/**
 * 图形化控制-停车场系统数据：各区车位口径与闸机节点。
 * 车位统计随楼栋/楼层变化，总数与占用率、闸机初始状态均由以下数据推导。
 */
import type {
  ParkingArmState,
  ParkingSpaceData,
  ParkingSummary,
  ParkingZoneStats,
} from '../types/ibms';

interface ParkingGateTemplate {
  id: string;
  nameSuffix: string;
  codeSuffix: string;
  baseX: number;
  y: number;
  shiftDirection: 1 | -1;
  defaultArmState: ParkingArmState;
}

const PARKING_GATE_TEMPLATES: ParkingGateTemplate[] = [
  { id: 'pk-gate-01', nameSuffix: '闸机01', codeSuffix: '0038', baseX: 23.5, y: 42.5, shiftDirection: 1, defaultArmState: '抬杆' },
  { id: 'pk-gate-02', nameSuffix: '闸机02', codeSuffix: '0039', baseX: 64.5, y: 53.5, shiftDirection: -1, defaultArmState: '落杆' },
];

const sumZones = (zones: ParkingZoneStats[], pick: (zone: ParkingZoneStats) => number) =>
  zones.reduce((sum, zone) => sum + pick(zone), 0);

/** 按楼栋/楼层生成停车场车位统计与闸机节点（统计口径与原型一致）。 */
export function getParkingSpaceData(building: string, floor: string): ParkingSpaceData {
  const floorNum = parseInt(floor.replace(/\D/g, '')) || (floor === 'B2' ? 2 : floor === 'B3' ? 3 : 1);
  const bldgNum = parseInt(building.replace(/\D/g, '')) || 1;

  // Vary parking stats per floor so clicking B1, B2, B3 or 1号楼/2号楼 produces dynamic numbers!
  const baseA: ParkingZoneStats = { total: 12, free: Math.max(2, 5 + (floorNum % 3)), occupied: Math.max(3, 5 - (floorNum % 2)), locked: 2 };
  const baseB: ParkingZoneStats = { total: 8 + (floorNum % 2) * 2, free: 3 + (bldgNum % 2), occupied: 3, locked: 2 };
  const baseC: ParkingZoneStats = { total: 12, free: Math.max(3, 6 - (floorNum % 3)), occupied: 6 + (floorNum % 3), locked: 0 };
  const zones = { A: baseA, B: baseB, C: baseC };
  const zoneList = Object.values(zones);

  // Shift gate barrier positions slightly per floor
  const shiftX = ((floorNum * 4 + bldgNum * 6) % 7) - 3;

  const gateNodes = PARKING_GATE_TEMPLATES.map((gate) => ({
    id: gate.id,
    name: `${building}${floor}${gate.nameSuffix}`,
    code: `B${String(bldgNum).padStart(2, '0')}_${floor}_003_Canner_${gate.codeSuffix}`,
    typeId: 'DTY_SPGASU',
    x: Number((gate.baseX + gate.shiftDirection * shiftX).toFixed(1)),
    y: gate.y,
    alarmState: 0,
    faultAlarm: 0,
    defaultArmState: gate.defaultArmState,
  }));

  return {
    totalSpaces: sumZones(zoneList, (zone) => zone.total),
    freeSpaces: sumZones(zoneList, (zone) => zone.free),
    occupiedSpaces: sumZones(zoneList, (zone) => zone.occupied),
    lockedSpaces: sumZones(zoneList, (zone) => zone.locked),
    zones,
    gateNodes,
  };
}

/** 由闸机模板默认状态推导初始抬杆/落杆状态。 */
export function buildParkingGateArmStates(): Record<string, ParkingArmState> {
  return Object.fromEntries(PARKING_GATE_TEMPLATES.map((gate) => [gate.id, gate.defaultArmState]));
}

/** 由车位统计与闸机状态汇总占用率及抬杆/落杆数量。 */
export function summarizeParking(
  data: ParkingSpaceData,
  armStates: Record<string, ParkingArmState>,
): ParkingSummary {
  const raised = data.gateNodes.filter(
    (gate) => (armStates[gate.id] ?? gate.defaultArmState) === '抬杆',
  ).length;
  return {
    occupancyRate: data.totalSpaces > 0
      ? Math.round((data.occupiedSpaces / data.totalSpaces) * 100)
      : 0,
    gateTotal: data.gateNodes.length,
    raised,
    lowered: data.gateNodes.length - raised,
  };
}
