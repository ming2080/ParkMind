/**
 * 排风机组数据：设备自控-暖通空调-排风机页的列表、查询过滤与统计。
 * 演示数据与 AutomationView 内的排风机记录口径一致，统计数字均由数据算出。
 */

export interface ExhaustFan {
  id: string;
  code: string;
  name: string;
  zone: string;
  location: string;
  freq: number;
  airVolume: string;
  temp: number;
  status: '运行' | '待机' | '维护';
  mode: string;
  power: boolean;
}

export interface ExhaustFanQuery {
  keyword: string;
  zone: string;
  status: string;
}

export interface ExhaustFanSummary {
  total: number;
  running: number;
  standby: number;
  maintenance: number;
}

export const INITIAL_EXHAUST_FANS: ExhaustFan[] = [
  { id: 'ef-01', code: 'B00_F01_EF_0001', name: 'A区地下车库平时排风机01', zone: '地下车库', location: 'B1层A区停车场', freq: 48.0, airVolume: '12,500 m³/h', temp: 24.2, status: '运行', mode: 'BAS全自动', power: true },
  { id: 'ef-02', code: 'B00_F01_EF_0002', name: 'B区地下车库平时排风机02', zone: '地下车库', location: 'B1层B区停车场', freq: 48.5, airVolume: '12,800 m³/h', temp: 24.5, status: '运行', mode: 'BAS全自动', power: true },
  { id: 'ef-03', code: 'B00_F02_EF_0003', name: 'C区地下车库平时排风机03', zone: '地下车库', location: 'B2层C区停车场', freq: 50.0, airVolume: '13,200 m³/h', temp: 25.1, status: '运行', mode: 'BAS全自动', power: true },
  { id: 'ef-04', code: 'B00_F02_EF_0004', name: 'D区地下车库防爆排风机04', zone: '地下车库', location: 'B2层D区充电桩专区', freq: 46.5, airVolume: '11,800 m³/h', temp: 26.0, status: '运行', mode: 'CO浓度联动', power: true },
  { id: 'ef-05', code: 'B01_RF_EF_0005', name: '1号楼屋顶主排风机05', zone: '1号楼', location: '1号楼屋顶机房房顶', freq: 55.0, airVolume: '18,500 m³/h', temp: 22.8, status: '运行', mode: '负压恒定', power: true },
  { id: 'ef-06', code: 'B01_F02_EF_0006', name: '1号楼2层办公区排风机06', zone: '1号楼', location: '1号楼2层东侧管井', freq: 45.0, airVolume: '8,600 m³/h', temp: 23.5, status: '运行', mode: '定时控制', power: true },
  { id: 'ef-07', code: 'B01_F05_EF_0007', name: '1号楼5层高管区专用排风机07', zone: '1号楼', location: '1号楼5层西侧管井', freq: 42.0, airVolume: '6,800 m³/h', temp: 22.1, status: '运行', mode: '温感联动', power: true },
  { id: 'ef-08', code: 'B02_RF_EF_0008', name: '2号楼屋顶主排风机08', zone: '2号楼', location: '2号楼屋顶风机房', freq: 52.5, airVolume: '17,200 m³/h', temp: 23.0, status: '运行', mode: 'BAS全自动', power: true },
  { id: 'ef-09', code: 'B02_F03_EF_0009', name: '2号楼3层会议中心排风机09', zone: '2号楼', location: '2号楼3层机房间', freq: 49.0, airVolume: '9,800 m³/h', temp: 24.0, status: '运行', mode: '人流感应', power: true },
  { id: 'ef-10', code: 'B02_F08_EF_0010', name: '2号楼8层机房独立排风机10', zone: '2号楼', location: '2号楼8层数据中心', freq: 50.0, airVolume: '11,000 m³/h', temp: 21.5, status: '运行', mode: '恒温联动', power: true },
  { id: 'ef-11', code: 'B03_RF_EF_0011', name: '3号楼屋顶主排风机11', zone: '3号楼', location: '3号楼屋顶风机房', freq: 54.0, airVolume: '18,000 m³/h', temp: 23.2, status: '运行', mode: 'BAS全自动', power: true },
  { id: 'ef-12', code: 'B03_F04_EF_0012', name: '3号楼4层实验中心排风机12', zone: '3号楼', location: '3号楼4层实验室', freq: 47.5, airVolume: '9,200 m³/h', temp: 22.4, status: '运行', mode: '微负压控制', power: true },
  { id: 'ef-13', code: 'B00_F01_EF_0013', name: '地下B1层主水泵房排风机13', zone: '地下车库', location: '地下B1层水泵房', freq: 48.0, airVolume: '10,500 m³/h', temp: 25.8, status: '运行', mode: '湿度联动', power: true },
  { id: 'ef-14', code: 'B00_F02_EF_0014', name: '地下B2层变配电室排风机14', zone: '地下车库', location: '地下B2层高压配电室', freq: 50.0, airVolume: '14,000 m³/h', temp: 28.6, status: '运行', mode: '温升联动', power: true },
  { id: 'ef-15', code: 'B00_F01_EF_0015', name: '地下B1消防排烟兼排风机15', zone: '地下车库', location: '地下B1层消防防烟分区', freq: 0.0, airVolume: '0 m³/h', temp: 20.0, status: '待机', mode: '消防联动', power: false },
  { id: 'ef-16', code: 'B00_F02_EF_0016', name: '地下B2消防排烟排风机16', zone: '地下车库', location: '地下B2层消防防烟分区', freq: 0.0, airVolume: '0 m³/h', temp: 20.5, status: '待机', mode: '消防联动', power: false },
  { id: 'ef-17', code: 'B04_F01_EF_0017', name: '园区中央餐厅油烟排风机17', zone: '公共与服务区', location: '餐饮中心厨房管井', freq: 46.0, airVolume: '15,500 m³/h', temp: 31.2, status: '运行', mode: '油烟净化联动', power: true },
  { id: 'ef-18', code: 'B04_F01_EF_0018', name: '园区员工食堂次排风机18', zone: '公共与服务区', location: '餐饮中心2楼厨房', freq: 44.5, airVolume: '12,000 m³/h', temp: 29.5, status: '运行', mode: '定时排风', power: true },
  { id: 'ef-19', code: 'B05_F01_EF_0019', name: '会展中心1层高位排风机19', zone: '公共与服务区', location: '会展大厅顶部网架', freq: 51.5, airVolume: '16,800 m³/h', temp: 24.8, status: '运行', mode: '环境CO2联动', power: true },
  { id: 'ef-20', code: 'B05_F02_EF_0020', name: '会展中心2层多功能厅排风机20', zone: '公共与服务区', location: '会展中心2层侧墙', freq: 48.0, airVolume: '13,500 m³/h', temp: 23.9, status: '运行', mode: '活动模式', power: true },
  { id: 'ef-21', code: 'B01_RF_EF_0021', name: '1号楼卫生间集中排风机21', zone: '1号楼', location: '1号楼屋顶副楼井', freq: 45.0, airVolume: '7,800 m³/h', temp: 22.0, status: '运行', mode: '全天候微排', power: true },
  { id: 'ef-22', code: 'B02_RF_EF_0022', name: '2号楼卫生间集中排风机22', zone: '2号楼', location: '2号楼屋顶副楼井', freq: 45.0, airVolume: '7,600 m³/h', temp: 22.3, status: '运行', mode: '全天候微排', power: true },
  { id: 'ef-23', code: 'B00_F02_EF_0023', name: '备用应急防爆排风机23', zone: '公共与服务区', location: '危废暂存间外侧', freq: 0.0, airVolume: '0 m³/h', temp: 19.8, status: '维护', mode: '手动备用', power: false },
  { id: 'ef-24', code: 'B06_F01_EF_0024', name: '园区垃圾中转站除臭排风机24', zone: '公共与服务区', location: '环保处理站', freq: 50.0, airVolume: '14,500 m³/h', temp: 27.4, status: '运行', mode: '除臭离心联动', power: true },
];

/**
 * 按关键字、区域与运行状态过滤排风机。
 * 关键字匹配风机名称、设备编号或位置（包含匹配）；任一条件为空/全部时该条件不过滤。
 */
export function filterExhaustFans(
  fans: ExhaustFan[],
  query: ExhaustFanQuery,
): ExhaustFan[] {
  const keyword = query.keyword.trim();
  return fans.filter((fan) => {
    if (keyword && !fan.name.includes(keyword) && !fan.code.includes(keyword) && !fan.location.includes(keyword)) return false;
    if (query.zone !== '全部' && fan.zone !== query.zone) return false;
    if (query.status !== '全部' && fan.status !== query.status) return false;
    return true;
  });
}

/** 由排风机列表汇总统计：总数、运行中、待机与维护中。 */
export function summarizeExhaustFans(fans: ExhaustFan[]): ExhaustFanSummary {
  return {
    total: fans.length,
    running: fans.filter((fan) => fan.status === '运行').length,
    standby: fans.filter((fan) => fan.status === '待机').length,
    maintenance: fans.filter((fan) => fan.status === '维护').length,
  };
}
