/**
 * 供应商数据：供应商管理-供应商列表页的列表、查询过滤与统计。
 * 演示数据与 MaintenanceView 原内联供应商记录口径一致，统计数字均由数据算出。
 */
import type { Supplier, SupplierQuery, SupplierSummary } from '../types/ibms';

export const INITIAL_SUPPLIER_LIST: Supplier[] = [
    { id: 'sup-1', deviceType: '照明设备', name: '天明有限公司', servicePhone: '010220031', repairPerson: '李佳奇', repairPhone: '13242772221', engineer: '刘小丽', engineerPhone: '13242772234', salesManager: '刘大华', salesPhone: '13342872234', updateTime: '2026-11-06 16:00' },
    { id: 'sup-2', deviceType: '照明设备', name: '奇利宝设备有限公司', servicePhone: '010220032', repairPerson: '赵小明', repairPhone: '13923124456', engineer: '刘佳明', engineerPhone: '13923124566', salesManager: '陈小东', salesPhone: '13823184588', updateTime: '2026-11-06 15:10' },
    { id: 'sup-3', deviceType: '暖通设备', name: '江森自控暖通工程有限公司', servicePhone: '010220033', repairPerson: '张工', repairPhone: '13810293842', engineer: '陈工', engineerPhone: '13810293843', salesManager: '李经理', salesPhone: '13920384910', updateTime: '2026-11-05 11:20' },
    { id: 'sup-4', deviceType: '变配电设备', name: '施耐德电气智能集成商', servicePhone: '010220034', repairPerson: '王师傅', repairPhone: '13739201823', engineer: '赵主管', engineerPhone: '13739201824', salesManager: '孙总监', salesPhone: '13649201834', updateTime: '2026-11-05 10:00' },
    { id: 'sup-5', deviceType: '消防设备', name: '海康威视消防安防科技', servicePhone: '010220035', repairPerson: '李工', repairPhone: '13520193847', engineer: '王工', engineerPhone: '13520193848', salesManager: '周经理', salesPhone: '13520193849', updateTime: '2026-11-04 14:15' },
    { id: 'sup-6', deviceType: '给排水设备', name: '南方泵业集团服务部', servicePhone: '010220036', repairPerson: '刘师傅', repairPhone: '13419283746', engineer: '陈师傅', engineerPhone: '13419283747', salesManager: '吴经理', salesPhone: '13419283748', updateTime: '2026-11-04 09:30' },
    { id: 'sup-7', deviceType: '特种设备', name: '奥的斯电梯工程有限公司', servicePhone: '010220037', repairPerson: '赵工', repairPhone: '13382910293', engineer: '钱工', engineerPhone: '13382910294', salesManager: '郑总', salesPhone: '13382910295', updateTime: '2026-11-03 16:20' },
    { id: 'sup-8', deviceType: '安防设备', name: '大华安防科技股份有限公司', servicePhone: '010220038', repairPerson: '孙师傅', repairPhone: '13210928374', engineer: '李师傅', engineerPhone: '13210928375', salesManager: '马经理', salesPhone: '13210928376', updateTime: '2026-11-03 10:10' },
    { id: 'sup-9', deviceType: '弱电系统', name: '华为数字能源网络集成商', servicePhone: '010220039', repairPerson: '周工', repairPhone: '13192837465', engineer: '吴工', engineerPhone: '13192837466', salesManager: '林经理', salesPhone: '13192837467', updateTime: '2026-11-02 11:00' },
    { id: 'sup-10', deviceType: '门禁设备', name: '中控智慧科技股份有限公司', servicePhone: '010220040', repairPerson: '郑师傅', repairPhone: '13019283746', engineer: '王师傅', engineerPhone: '13019283747', salesManager: '何经理', salesPhone: '13019283748', updateTime: '2026-11-01 14:00' },
    { id: 'sup-11', deviceType: '照明设备', name: '欧普照明工程服务部', servicePhone: '010220041', repairPerson: '彭师傅', repairPhone: '13911224455', engineer: '廖工', engineerPhone: '13911224456', salesManager: '宋经理', salesPhone: '13911224457', updateTime: '2026-10-31 09:20' },
    { id: 'sup-12', deviceType: '暖通设备', name: '开利空调销售服务中心', servicePhone: '010220042', repairPerson: '黄师傅', repairPhone: '13822335566', engineer: '徐工', engineerPhone: '13822335567', salesManager: '曹经理', salesPhone: '13822335568', updateTime: '2026-10-30 15:40' },
    { id: 'sup-13', deviceType: '变配电设备', name: 'ABB高低压电气集成', servicePhone: '010220043', repairPerson: '袁师傅', repairPhone: '13733446677', engineer: '卢工', engineerPhone: '13733446678', salesManager: '邓总', salesPhone: '13733446679', updateTime: '2026-10-29 11:10' },
    { id: 'sup-14', deviceType: '消防设备', name: '泰科消防设备系统', servicePhone: '010220044', repairPerson: '蒋师傅', repairPhone: '13644557788', engineer: '蔡工', engineerPhone: '13644557789', salesManager: '许经理', salesPhone: '13644557790', updateTime: '2026-10-28 14:30' },
    { id: 'sup-15', deviceType: '给排水设备', name: '威乐水泵技术服务部', servicePhone: '010220045', repairPerson: '石师傅', repairPhone: '13555668899', engineer: '崔工', engineerPhone: '13555668800', salesManager: '戴经理', salesPhone: '13555668811', updateTime: '2026-10-27 10:15' },
    { id: 'sup-16', deviceType: '安防设备', name: '宇视科技安防工程', servicePhone: '010220046', repairPerson: '薛师傅', repairPhone: '13466779900', engineer: '陆工', engineerPhone: '13466779911', salesManager: '秦总', salesPhone: '13466779922', updateTime: '2026-10-26 16:00' },
    { id: 'sup-17', deviceType: '特种设备', name: '迅达电梯维修保养部', servicePhone: '010220047', repairPerson: '顾师傅', repairPhone: '13377880011', engineer: '侯工', engineerPhone: '13377880022', salesManager: '段经理', salesPhone: '13377880033', updateTime: '2026-10-25 13:20' },
    { id: 'sup-18', deviceType: '弱电系统', name: '紫光数码弱电集成商', servicePhone: '010220048', repairPerson: '夏师傅', repairPhone: '13288991122', engineer: '毛工', engineerPhone: '13288991133', salesManager: '姜经理', salesPhone: '13288991144', updateTime: '2026-10-24 09:40' },
    { id: 'sup-19', deviceType: '门禁设备', name: '捷顺科技智能停车门禁', servicePhone: '010220049', repairPerson: '龙师傅', repairPhone: '13199002233', engineer: '万工', engineerPhone: '13199002244', salesManager: '阎经理', salesPhone: '13199002255', updateTime: '2026-10-23 15:10' },
    { id: 'sup-20', deviceType: '照明设备', name: '飞利浦专业照明服务', servicePhone: '010220050', repairPerson: '武师傅', repairPhone: '13000113344', engineer: '钱工', engineerPhone: '13000113355', salesManager: '严经理', salesPhone: '13000113366', updateTime: '2026-10-22 11:30' },
    { id: 'sup-21', deviceType: '暖通设备', name: '约克空调维保技术中心', servicePhone: '010220051', repairPerson: '赖师傅', repairPhone: '13911335577', engineer: '黎工', engineerPhone: '13911335588', salesManager: '易经理', salesPhone: '13911335599', updateTime: '2026-10-21 14:00' },
    { id: 'sup-22', deviceType: '变配电设备', name: '正泰电气高低压配电部', servicePhone: '010220052', repairPerson: '常师傅', repairPhone: '13822446688', engineer: '武工', engineerPhone: '13822446699', salesManager: '乔总', salesPhone: '13822446600', updateTime: '2026-10-20 10:20' },
    { id: 'sup-23', deviceType: '消防设备', name: '首安工业消防工程', servicePhone: '010220053', repairPerson: '贺师傅', repairPhone: '13733557799', engineer: '赖工', engineerPhone: '13733557700', salesManager: '龚经理', salesPhone: '13733557711', updateTime: '2026-10-19 16:50' },
    { id: 'sup-24', deviceType: '给排水设备', name: '格兰富水泵综合服务商', servicePhone: '010220054', repairPerson: '文师傅', repairPhone: '13644668800', engineer: '庞工', engineerPhone: '13644668811', salesManager: '樊经理', salesPhone: '13644668822', updateTime: '2026-10-18 09:10' },
    { id: 'sup-25', deviceType: '弱电系统', name: '海信网络能源科技', servicePhone: '010220055', repairPerson: '兰师傅', repairPhone: '13555779911', engineer: '尹工', engineerPhone: '13555779922', salesManager: '廖总', salesPhone: '13555779933', updateTime: '2026-10-17 13:40' },
];

/** 供应商覆盖的设备类型（去重，保持首次出现顺序），供查询下拉使用。 */
export function getSupplierDeviceTypes(suppliers: Supplier[]): string[] {
  return [...new Set(suppliers.map((supplier) => supplier.deviceType))];
}

/**
 * 按设备类型与供应商名称关键字过滤供应商，并按更新时间倒序排列。
 * 设备类型为「全部」或为空时不过滤；名称关键字为包含匹配，为空时不过滤。
 */
export function filterSuppliers(
  suppliers: Supplier[],
  query: SupplierQuery,
): Supplier[] {
  const keyword = query.nameKeyword.trim();
  return suppliers
    .filter((supplier) => {
      if (query.deviceType && query.deviceType !== '全部' && supplier.deviceType !== query.deviceType) return false;
      if (keyword && !supplier.name.includes(keyword)) return false;
      return true;
    })
    .sort((a, b) => b.updateTime.localeCompare(a.updateTime));
}

/** 由供应商列表汇总统计：供应商总数与覆盖的设备类型总数。 */
export function summarizeSuppliers(suppliers: Supplier[]): SupplierSummary {
  return {
    total: suppliers.length,
    deviceTypeCount: getSupplierDeviceTypes(suppliers).length,
  };
}
