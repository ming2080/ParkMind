/**
 * 维修工单数据：设备运维-维修工单页的工单列表、查询过滤与统计。
 * 演示数据与 MaintenanceView 内的维修工单口径一致，统计数字均由数据算出。
 */
import type { RepairWorkOrderListItem, RepairWorkOrderQuery, RepairWorkOrderSummary } from '../types/ibms';

export const INITIAL_REPAIR_ORDER_LIST: RepairWorkOrderListItem[] = [
    { id: 'ro-1', code: 'GDWX202611060001', type: '维修工单_门禁设备', reporter: 'admin1', company: '长明集团', reportTime: '2026-11-06 16:00:00', assignee: '--', status: '待派单' },
    { id: 'ro-2', code: 'GDWX202611060002', type: '维修工单_门禁设备', reporter: 'admin1', company: '长明集团', reportTime: '2026-11-06 16:00:12', assignee: '--', status: '处理中' },
    { id: 'ro-3', code: 'GDWX202611050003', type: '维修工单_照明设备', reporter: 'admin', company: '长明集团', reportTime: '2026-11-05 14:20:00', assignee: '李姚明', status: '处理中' },
    { id: 'ro-4', code: 'GDWX202611050004', type: '维修工单_空调设备', reporter: 'vkja123', company: '长明物业', reportTime: '2026-11-05 11:10:00', assignee: '张海波', status: '已完成' },
    { id: 'ro-5', code: 'GDWX202611040005', type: '维修工单_监控设备', reporter: 'admin1', company: '长明集团', reportTime: '2026-11-04 10:00:00', assignee: '陈工', status: '已完成' },
    { id: 'ro-6', code: 'GDWX202611040006', type: '维修工单_给排水泵', reporter: 'zhaole', company: '绿城服务', reportTime: '2026-11-04 09:30:00', assignee: '--', status: '待派单' },
    { id: 'ro-7', code: 'GDWX202611030007', type: '维修工单_电梯设备', reporter: 'chenV', company: '奥的斯电梯', reportTime: '2026-11-03 16:45:00', assignee: '赵主管', status: '处理中' },
    { id: 'ro-8', code: 'GDWX202611030008', type: '维修工单_消防报警', reporter: 'wangwei', company: '长明集团', reportTime: '2026-11-03 13:20:00', assignee: '李姚明', status: '已完成' },
    { id: 'ro-9', code: 'GDWX202611020009', type: '维修工单_新风机组', reporter: 'liqiang', company: '江森自控', reportTime: '2026-11-02 11:00:00', assignee: '陈工', status: '挂单' },
    { id: 'ro-10', code: 'GDWX202611020010', type: '维修工单_弱电网络', reporter: 'admin', company: '长明集团', reportTime: '2026-11-02 08:30:00', assignee: '张海波', status: '已完成' },
    { id: 'ro-11', code: 'GDWX202610310011', type: '维修工单_发电机组', reporter: 'admin1', company: '长明集团', reportTime: '2026-10-31 15:00:00', assignee: '王工', status: '已完成' },
    { id: 'ro-12', code: 'GDWX202610300012', type: '维修工单_冷水塔阀', reporter: 'vkja123', company: '长明物业', reportTime: '2026-10-30 09:40:00', assignee: '李姚明', status: '已完成' },
    { id: 'ro-13', code: 'GDWX202610290013', type: '维修工单_智能电表', reporter: 'admin', company: '长明集团', reportTime: '2026-10-29 14:15:00', assignee: '陈工', status: '已完成' },
    { id: 'ro-14', code: 'GDWX202610280014', type: '维修工单_高位水箱', reporter: 'zhaole', company: '绿城服务', reportTime: '2026-10-28 11:00:00', assignee: '赵主管', status: '已完成' },
    { id: 'ro-15', code: 'GDWX202610270015', type: '维修工单_车库闸机', reporter: 'chenV', company: '长明集团', reportTime: '2026-10-27 16:30:00', assignee: '刘大牛', status: '已完成' },
    { id: 'ro-16', code: 'GDWX202610260016', type: '维修工单_烟感传感器', reporter: 'wangwei', company: '长明集团', reportTime: '2026-10-26 10:20:00', assignee: '李小花', status: '已完成' },
    { id: 'ro-17', code: 'GDWX202610250017', type: '维修工单_控制柜按键', reporter: 'liqiang', company: '长明集团', reportTime: '2026-10-25 13:50:00', assignee: '张海波', status: '已完成' },
    { id: 'ro-18', code: 'GDWX202610240018', type: '维修工单_变频驱动器', reporter: 'admin', company: '长明集团', reportTime: '2026-10-24 08:40:00', assignee: '李姚明', status: '已完成' },
    { id: 'ro-19', code: 'GDWX202610230019', type: '维修工单_排烟风机', reporter: 'admin1', company: '长明集团', reportTime: '2026-10-23 15:10:00', assignee: '王工', status: '已完成' },
    { id: 'ro-20', code: 'GDWX202610220020', type: '维修工单_楼宇防盗对射', reporter: 'vkja123', company: '长明物业', reportTime: '2026-10-22 11:30:00', assignee: '陈工', status: '已完成' },
    { id: 'ro-21', code: 'GDWX202610210021', type: '维修工单_景观喷泉水泵', reporter: 'zhaole', company: '绿城服务', reportTime: '2026-10-21 09:15:00', assignee: '赵主管', status: '已完成' },
    { id: 'ro-22', code: 'GDWX202610200022', type: '维修工单_弱电机房温湿度', reporter: 'chenV', company: '长明集团', reportTime: '2026-10-20 14:00:00', assignee: '刘大牛', status: '已完成' },
    { id: 'ro-23', code: 'GDWX202610190023', type: '维修工单_扶梯梯级板', reporter: 'wangwei', company: '奥的斯电梯', reportTime: '2026-10-19 16:40:00', assignee: '李小花', status: '已完成' },
    { id: 'ro-24', code: 'GDWX202610180024', type: '维修工单_光伏组串接线', reporter: 'liqiang', company: '长明集团', reportTime: '2026-10-18 10:10:00', assignee: '张海波', status: '已完成' },
    { id: 'ro-25', code: 'GDWX202610170025', type: '维修工单_无负压压力表', reporter: 'admin', company: '长明集团', reportTime: '2026-10-17 13:25:00', assignee: '李姚明', status: '已完成' },
];

/**
 * 按查询条件过滤维修工单，并按提单时间倒序排列。
 * 关键字匹配提单人或工单号；状态为“全部”时不过滤状态；
 * 日期范围按提单日期落在区间内判断。任一条件为空时该条件不过滤。
 */
export function filterRepairWorkOrders(
  orders: RepairWorkOrderListItem[],
  query: RepairWorkOrderQuery,
): RepairWorkOrderListItem[] {
  const keyword = query.keyword.trim();
  return orders
    .filter((order) => {
      if (query.status !== '全部' && order.status !== query.status) return false;
      if (keyword && !order.reporter.includes(keyword) && !order.code.includes(keyword)) return false;
      const reportDate = order.reportTime.slice(0, 10);
      if (query.startDate && reportDate < query.startDate) return false;
      if (query.endDate && reportDate > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.reportTime.localeCompare(a.reportTime));
}

/**
 * 由维修工单汇总统计：报修总数为列表条数，
 * 待处理派单与已闭环完成按工单状态分别计数。
 */
export function summarizeRepairWorkOrders(orders: RepairWorkOrderListItem[]): RepairWorkOrderSummary {
  return {
    total: orders.length,
    pending: orders.filter((order) => order.status === '待派单').length,
    completed: orders.filter((order) => order.status === '已完成').length,
  };
}
