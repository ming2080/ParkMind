/**
 * 送风机数据：设备自控-暖通空调-送风机页的列表、查询过滤与统计。
 * 演示数据与 AutomationView 内的送风机记录口径一致，统计数字均由数据算出。
 */

export interface SupplyFan {
  id: string;
  name: string;
  freq: number;
  pressure: number;
  power: boolean;
}

export interface SupplyFanQuery {
  keyword: string;
  status: '全部' | '运行' | '停机';
}

export interface SupplyFanSummary {
  total: number;
  running: number;
  stopped: number;
  avgFreq: number;
  avgPressure: number;
}

export const INITIAL_SUPPLY_FANS: SupplyFan[] = [
  { id: 'sf-1', name: 'A区地下车库送风机01', freq: 50.0, pressure: 280, power: true },
  { id: 'sf-2', name: 'B区地下车库送风机02', freq: 48.5, pressure: 265, power: true },
  { id: 'sf-3', name: 'C区地下车库送风机03', freq: 51.0, pressure: 290, power: true },
  { id: 'sf-4', name: '1号楼核心筒送风机04', freq: 52.0, pressure: 310, power: true },
  { id: 'sf-5', name: '2号楼核心筒送风机05', freq: 49.5, pressure: 275, power: true },
  { id: 'sf-6', name: '3号楼核心筒送风机06', freq: 50.5, pressure: 285, power: true },
  { id: 'sf-7', name: '会展中心大堂送风机07', freq: 53.0, pressure: 330, power: true },
  { id: 'sf-8', name: '研发大厦裙楼送风机08', freq: 48.0, pressure: 260, power: true },
];

/**
 * 按关键字与运行状态过滤送风机。
 * 关键字匹配风机名称（包含匹配）；任一条件为空/全部时该条件不过滤。
 */
export function filterSupplyFans(
  fans: SupplyFan[],
  query: SupplyFanQuery,
): SupplyFan[] {
  const keyword = query.keyword.trim();
  return fans.filter((fan) => {
    if (keyword && !fan.name.includes(keyword)) return false;
    if (query.status !== '全部' && (fan.power ? '运行' : '停机') !== query.status) return false;
    return true;
  });
}

/** 由送风机列表汇总统计：总数、运行中、已停机与运行机组平均频率、平均静压。 */
export function summarizeSupplyFans(fans: SupplyFan[]): SupplyFanSummary {
  const running = fans.filter((fan) => fan.power);
  const avg = (values: number[]) => (values.length > 0
    ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length * 10) / 10
    : 0);
  return {
    total: fans.length,
    running: running.length,
    stopped: fans.length - running.length,
    avgFreq: avg(running.map((fan) => fan.freq)),
    avgPressure: avg(running.map((fan) => fan.pressure)),
  };
}
