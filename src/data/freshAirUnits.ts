/**
 * 新风机组数据：设备自控-暖通空调-新风机页的列表、查询过滤与统计。
 * 演示数据与 AutomationView 内的新风机组记录口径一致，统计数字均由数据算出。
 */

export interface FreshAirUnit {
  id: string;
  code: string;
  name: string;
  power: boolean;
  temp: number;
  co2: number;
  freq: number;
  status: '运行' | '停机';
}

export interface FreshAirUnitQuery {
  keyword: string;
  status: '全部' | '运行' | '停机';
}

export interface FreshAirUnitSummary {
  total: number;
  running: number;
  stopped: number;
  avgCo2: number;
}

export const INITIAL_FRESH_AIR_UNITS: FreshAirUnit[] = [
  { id: 'fau-1', code: 'B01_F01_003_Canner_00001', name: '1号楼1层新风机组01', power: true, temp: 24.2, co2: 568, freq: 45.0, status: '运行' },
  { id: 'fau-2', code: 'B01_F02_003_Canner_00002', name: '1号楼2层新风机组02', power: true, temp: 24.5, co2: 610, freq: 48.2, status: '运行' },
  { id: 'fau-3', code: 'B01_F03_003_Canner_00003', name: '1号楼3层新风机组03', power: true, temp: 23.9, co2: 590, freq: 46.0, status: '运行' },
  { id: 'fau-4', code: 'B02_F01_003_Canner_00004', name: '2号楼1层新风机组04', power: false, temp: 26.0, co2: 520, freq: 0.0, status: '停机' },
  { id: 'fau-5', code: 'B02_F02_003_Canner_00005', name: '2号楼2层新风机组05', power: true, temp: 23.8, co2: 585, freq: 46.5, status: '运行' },
  { id: 'fau-6', code: 'B02_F03_003_Canner_00006', name: '2号楼3层新风机组06', power: true, temp: 24.1, co2: 605, freq: 47.0, status: '运行' },
  { id: 'fau-7', code: 'B03_F01_003_Canner_00007', name: '3号楼1层新风机组07', power: true, temp: 24.4, co2: 550, freq: 44.5, status: '运行' },
  { id: 'fau-8', code: 'B03_F02_003_Canner_00008', name: '3号楼2层新风机组08', power: true, temp: 24.0, co2: 575, freq: 45.5, status: '运行' },
  { id: 'fau-9', code: 'B03_F03_003_Canner_00009', name: '3号楼3层新风机组09', power: false, temp: 25.8, co2: 510, freq: 0.0, status: '停机' },
  { id: 'fau-10', code: 'B03_F04_003_Canner_00010', name: '3号楼4层新风机组10', power: true, temp: 23.5, co2: 595, freq: 49.0, status: '运行' },
];

/**
 * 按关键字与运行状态过滤新风机组。
 * 关键字匹配机组名称或设备编号（包含匹配）；任一条件为空/全部时该条件不过滤。
 */
export function filterFreshAirUnits(
  units: FreshAirUnit[],
  query: FreshAirUnitQuery,
): FreshAirUnit[] {
  const keyword = query.keyword.trim();
  return units.filter((unit) => {
    if (keyword && !unit.name.includes(keyword) && !unit.code.includes(keyword)) return false;
    if (query.status !== '全部' && unit.status !== query.status) return false;
    return true;
  });
}

/** 由新风机组列表汇总统计：总数、运行中、已停机与运行机组平均 CO2 浓度。 */
export function summarizeFreshAirUnits(units: FreshAirUnit[]): FreshAirUnitSummary {
  const running = units.filter((unit) => unit.status === '运行');
  const avgCo2 = running.length > 0
    ? Math.round(running.reduce((sum, unit) => sum + unit.co2, 0) / running.length)
    : 0;
  return {
    total: units.length,
    running: running.length,
    stopped: units.length - running.length,
    avgCo2,
  };
}
