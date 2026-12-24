/**
 * 图形化控制-门禁系统-人脸门禁数据：节点基准坐标、默认开关与闯入标记。
 * 节点按楼栋/楼层生成（坐标随楼层偏移），初始开关与汇总均由以下数据推导。
 */
import type { FaceAccessNode, FaceAccessSummary } from '../types/ibms';

interface FaceAccessBaseNode {
  id: string;
  nameSuffix: string;
  codeSuffix: string;
  basePx: number;
  basePy: number;
  intrusion: number;
  defaultOpen: boolean;
}

const FACE_ACCESS_BASE_NODES: FaceAccessBaseNode[] = [
  { id: 'door-01', nameSuffix: '门禁01', codeSuffix: '0035', basePx: 25.2, basePy: 60.1, intrusion: 0, defaultOpen: false },
  { id: 'door-02', nameSuffix: '门禁02', codeSuffix: '0036', basePx: 50.5, basePy: 53.2, intrusion: 1, defaultOpen: true },
  { id: 'door-03', nameSuffix: '门禁03', codeSuffix: '0037', basePx: 53.1, basePy: 41.0, intrusion: 0, defaultOpen: false },
  { id: 'door-04', nameSuffix: '门禁04', codeSuffix: '0038', basePx: 34.2, basePy: 42.5, intrusion: 0, defaultOpen: false },
  { id: 'door-05', nameSuffix: '门禁05', codeSuffix: '0039', basePx: 29.5, basePy: 41.8, intrusion: 0, defaultOpen: false },
  { id: 'door-06', nameSuffix: '门禁06', codeSuffix: '0040', basePx: 52.8, basePy: 28.2, intrusion: 0, defaultOpen: false },
];

/** 按楼栋/楼层生成人脸门禁节点（坐标偏移口径与原型一致）。 */
export function getFaceAccessNodes(building: string, floor: string): FaceAccessNode[] {
  const floorNum = parseInt(floor.replace(/\D/g, '')) || 2;
  const bldgNum = parseInt(building.replace(/\D/g, '')) || 1;

  const offsetX = ((floorNum * 4 + bldgNum * 7) % 11) - 5;
  const offsetY = ((floorNum * 5 + bldgNum * 3) % 9) - 4;

  return FACE_ACCESS_BASE_NODES.map((item, idx) => {
    const codeFloor = String(floorNum).padStart(2, '0');
    const codeBldg = String(bldgNum).padStart(2, '0');

    const posX = Math.max(15, Math.min(85, item.basePx + (idx % 2 === 0 ? offsetX : -offsetX)));
    const posY = Math.max(18, Math.min(82, item.basePy + (idx % 3 === 0 ? offsetY : -offsetY)));

    return {
      id: item.id,
      code: `B${codeBldg}_F${codeFloor}_003_Canner_${item.codeSuffix}`,
      name: `${building}${floor}${item.nameSuffix}`,
      typeId: 'DTY_SPACAI',
      x: Number(posX.toFixed(1)),
      y: Number(posY.toFixed(1)),
      intrusion: item.intrusion,
      onlineStatus: '在线',
      scannerStatus: 1,
      defaultOpen: item.defaultOpen,
    };
  });
}

/** 由基准节点默认开关推导初始门禁开关状态。 */
export function buildDoorSwitchStates(): Record<string, boolean> {
  return Object.fromEntries(FACE_ACCESS_BASE_NODES.map((node) => [node.id, node.defaultOpen]));
}

/** 由当前楼层节点与开关状态汇总门禁总数、在线数、开启/关闭数与闯入告警数。 */
export function summarizeFaceAccess(
  nodes: FaceAccessNode[],
  switchStates: Record<string, boolean>,
): FaceAccessSummary {
  const open = nodes.filter((node) => switchStates[node.id] ?? node.defaultOpen).length;
  return {
    total: nodes.length,
    online: nodes.filter((node) => node.onlineStatus === '在线').length,
    open,
    closed: nodes.length - open,
    intrusion: nodes.reduce((sum, node) => sum + node.intrusion, 0),
  };
}
