/**
 * 图形化控制-防盗告警-入侵告警防区：基准坐标与各楼层偏移布局。
 * 节点按楼栋/楼层生成，初始布防状态与汇总均由以下数据推导。
 */
import type { DefenseZoneSummary, GraphicalAlarmNode } from '../types/ibms';
import { summarizeZoneArmStates } from './defenseZoneSummary';

export const DEFAULT_INTRUSION_ID = 'int-01';

export function getIntrusionNodes(building: string, floor: string): GraphicalAlarmNode[] {
  const floorNum = parseInt(floor.replace(/\D/g, '')) || (floor === 'B1' ? 1 : floor === 'B2' ? 2 : 1);
  const bldgNum = parseInt(building.replace(/\D/g, '')) || 1;

  // Base coordinates for 7 defense zones
  const baseCoords = [
    { id: 'int-01', nameSuffix: '防区告警01', codeSuffix: '0037', basePx: 66.5, basePy: 15.2 },
    { id: 'int-02', nameSuffix: '防区告警02', codeSuffix: '0038', basePx: 60.2, basePy: 26.5 },
    { id: 'int-03', nameSuffix: '防区告警03', codeSuffix: '0039', basePx: 28.5, basePy: 21.3 },
    { id: 'int-04', nameSuffix: '防区告警04', codeSuffix: '0040', basePx: 20.4, basePy: 50.1 },
    { id: 'int-05', nameSuffix: '防区告警05', codeSuffix: '0041', basePx: 33.1, basePy: 30.2 },
    { id: 'int-06', nameSuffix: '防区告警06', codeSuffix: '0042', basePx: 38.2, basePy: 36.5 },
    { id: 'int-07', nameSuffix: '防区告警07', codeSuffix: '0043', basePx: 33.0, basePy: 78.5 },
  ];

  // Completely distinct coordinate layouts per floor (1层 through 9层)
  const floorOffsets = [
    // 1层 - Ground Floor (Lobby & Entrance Defense)
    [ { dx: 0, dy: 0 }, { dx: 0, dy: 0 }, { dx: 0, dy: 0 }, { dx: 0, dy: 0 }, { dx: 0, dy: 0 }, { dx: 0, dy: 0 }, { dx: 0, dy: 0 } ],
    // 2层 - Office North & East wings
    [ { dx: -14, dy: 7 }, { dx: 8, dy: 6 }, { dx: 14, dy: 10 }, { dx: 12, dy: -12 }, { dx: -6, dy: 12 }, { dx: 10, dy: 8 }, { dx: 26, dy: -34 } ],
    // 3层 - Server & Network Core wings
    [ { dx: -22, dy: 4 }, { dx: -10, dy: 16 }, { dx: 24, dy: 6 }, { dx: 16, dy: -8 }, { dx: 12, dy: -6 }, { dx: -14, dy: 12 }, { dx: 38, dy: -42 } ],
    // 4层 - Open Plan Engineering
    [ { dx: 6, dy: 18 }, { dx: -16, dy: 8 }, { dx: 8, dy: 18 }, { dx: 22, dy: -14 }, { dx: -10, dy: 14 }, { dx: 16, dy: -4 }, { dx: 18, dy: -36 } ],
    // 5层 - Conference & Management
    [ { dx: -14, dy: 6 }, { dx: 12, dy: -6 }, { dx: 18, dy: 14 }, { dx: 8, dy: -10 }, { dx: -12, dy: 8 }, { dx: 6, dy: 14 }, { dx: 30, dy: -40 } ],
    // 6层 - Research & Innovation Lab
    [ { dx: 8, dy: 12 }, { dx: -12, dy: 16 }, { dx: -6, dy: 12 }, { dx: 18, dy: -12 }, { dx: 16, dy: -8 }, { dx: -8, dy: 10 }, { dx: 14, dy: -34 } ],
    // 7层 - Financial & HR Archive
    [ { dx: -10, dy: 16 }, { dx: 14, dy: -4 }, { dx: 12, dy: 16 }, { dx: 6, dy: -14 }, { dx: -8, dy: 14 }, { dx: 12, dy: -6 }, { dx: 26, dy: -38 } ],
    // 8层 - Executive & Boardroom
    [ { dx: 12, dy: 8 }, { dx: -18, dy: 8 }, { dx: 16, dy: 8 }, { dx: 24, dy: -14 }, { dx: -14, dy: 10 }, { dx: 8, dy: 16 }, { dx: 34, dy: -44 } ],
    // 9层 - Penthouse Command Center
    [ { dx: -16, dy: 12 }, { dx: 10, dy: -4 }, { dx: 22, dy: 12 }, { dx: 14, dy: -18 }, { dx: 8, dy: 12 }, { dx: -12, dy: 8 }, { dx: 20, dy: -36 } ],
  ];

  const offsetPattern = floorOffsets[Math.abs(floorNum - 1) % floorOffsets.length];
  const bldgShiftX = (bldgNum - 1) * 3;
  const bldgShiftY = (bldgNum - 1) * 2;

  return baseCoords.map((item, idx) => {
    const codeFloor = String(floorNum).padStart(2, '0');
    const codeBldg = String(bldgNum).padStart(2, '0');
    const { dx, dy } = offsetPattern[idx];

    let posX = item.basePx + dx + bldgShiftX;
    let posY = item.basePy + dy + bldgShiftY;

    // Keep within valid indoor floor bounds; floors > 1 have no parking area below y=60
    posX = Math.max(16, Math.min(84, posX));
    posY = Math.max(14, Math.min(floorNum > 1 ? 56 : 82, posY));

    return {
      id: item.id,
      code: `B${codeBldg}_F${codeFloor}_003_Canner_${item.codeSuffix}`,
      name: `${building}${floor}${item.nameSuffix}`,
      typeId: 'DTY_SPGASY',
      x: Number(posX.toFixed(1)),
      y: Number(posY.toFixed(1)),
    };
  });
}

/** 由基准防区推导初始布防状态（默认全部布防）。 */
export function buildZoneArmState(): Record<string, boolean> {
  return Object.fromEntries(
    getIntrusionNodes('1号楼', '1层').map((node) => [node.id, true]),
  );
}

/** 汇总当前楼层防区的布防覆盖情况。 */
export function summarizeIntrusion(
  nodes: GraphicalAlarmNode[],
  armStates: Record<string, boolean>,
): DefenseZoneSummary {
  return summarizeZoneArmStates(nodes, armStates);
}
