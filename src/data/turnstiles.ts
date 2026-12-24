/**
 * 图形化控制-门禁系统-人行道闸数据：节点基准坐标与默认控制模式。
 * 节点按楼栋/楼层生成（坐标随楼层偏移），初始模式与汇总均由以下数据推导。
 */
import type { TurnstileMode, TurnstileNode, TurnstileSummary } from '../types/ibms';

export const TURNSTILE_MODES: TurnstileMode[] = ['关', '开', '常开'];

interface TurnstileBaseNode {
  id: string;
  nameSuffix: string;
  codeSuffix: string;
  basePx: number;
  basePy: number;
  defaultMode: TurnstileMode;
}

const TURNSTILE_BASE_NODES: TurnstileBaseNode[] = [
  { id: 'ts-01', nameSuffix: '人行道闸01', codeSuffix: '0035', basePx: 20.2, basePy: 73.1, defaultMode: '常开' },
  { id: 'ts-02', nameSuffix: '人行道闸02', codeSuffix: '0036', basePx: 45.2, basePy: 41.5, defaultMode: '开' },
  { id: 'ts-03', nameSuffix: '人行道闸03', codeSuffix: '0037', basePx: 62.5, basePy: 70.2, defaultMode: '关' },
];

/** 按楼栋/楼层生成人行道闸节点（坐标偏移口径与原型一致）。 */
export function getTurnstileNodes(building: string, floor: string): TurnstileNode[] {
  const floorNum = parseInt(floor.replace(/\D/g, '')) || 1;
  const bldgNum = parseInt(building.replace(/\D/g, '')) || 1;

  // Coordinate shift per floor & building so every floor layout changes visibly!
  const offsetX = ((floorNum * 5 + bldgNum * 3) % 9) - 4;
  const offsetY = ((floorNum * 3 + bldgNum * 4) % 7) - 3;

  return TURNSTILE_BASE_NODES.map((item, idx) => {
    const codeFloor = String(floorNum).padStart(2, '0');
    const codeBldg = String(bldgNum).padStart(2, '0');

    const posX = Math.max(12, Math.min(88, item.basePx + (idx % 2 === 0 ? offsetX : -offsetX)));
    const posY = Math.max(18, Math.min(82, item.basePy + (idx % 3 === 0 ? offsetY : -offsetY)));

    return {
      id: item.id,
      code: `B${codeBldg}_F${codeFloor}_003_Canner_${item.codeSuffix}`,
      name: `${building}${floor}${item.nameSuffix}`,
      typeId: 'DTY_SPACAI',
      x: Number(posX.toFixed(1)),
      y: Number(posY.toFixed(1)),
      intrusion: 0,
      onlineStatus: '在线',
      scannerStatus: 1,
      defaultMode: item.defaultMode,
    };
  });
}

/** 由基准节点默认模式推导初始道闸控制状态。 */
export function buildTurnstileModes(): Record<string, TurnstileMode> {
  return Object.fromEntries(TURNSTILE_BASE_NODES.map((node) => [node.id, node.defaultMode]));
}

/** 由当前楼层节点与控制状态汇总道闸总数、在线数与各模式数量。 */
export function summarizeTurnstiles(
  nodes: TurnstileNode[],
  modes: Record<string, TurnstileMode>,
): TurnstileSummary {
  const countByMode = (mode: TurnstileMode) =>
    nodes.filter((node) => (modes[node.id] ?? node.defaultMode) === mode).length;
  return {
    total: nodes.length,
    online: nodes.filter((node) => node.onlineStatus === '在线').length,
    alwaysOpen: countByMode('常开'),
    open: countByMode('开'),
    closed: countByMode('关'),
    intrusion: nodes.reduce((sum, node) => sum + node.intrusion, 0),
  };
}
