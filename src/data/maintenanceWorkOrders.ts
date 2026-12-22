/**
 * 维保工单数据：工单管理-维保工单页的工单列表、查询过滤与统计。
 * 统计数字均由数据算出，查询条件变化时列表真实过滤。
 */
import type { MaintenanceWorkOrderListItem, OpsWorkOrderQuery, OpsWorkOrderSummary } from '../types/ibms';

export const INITIAL_MAINTENANCE_WORK_ORDER_LIST: MaintenanceWorkOrderListItem[] = [
    { id: 'mwo-1', code: 'GDWX202611060011', type: '维保工单_暖通设备', reporter: '张工', company: '长明集团', reportTime: '2026-11-06 14:00:00', assignee: '--', status: '待派单' },
    { id: 'mwo-2', code: 'GDWX202611060012', type: '维保工单_电气设备', reporter: '李经理', company: '长明集团', reportTime: '2026-11-06 15:30:00', assignee: '张海波', status: '处理中' },
    { id: 'mwo-3', code: 'GDWX202611050013', type: '维保工单_消防设备', reporter: '王工', company: '长明集团', reportTime: '2026-11-05 09:10:00', assignee: '赵主管', status: '已完成' },
    { id: 'mwo-4', code: 'GDWX202611050014', type: '维保工单_照明设备', reporter: '赵小乐', company: '长明集团', reportTime: '2026-11-05 11:25:00', assignee: '李姚明', status: '已完成' },
    { id: 'mwo-5', code: 'GDWX202611040015', type: '维保工单_特种设备', reporter: 'admin1', company: '长明集团', reportTime: '2026-11-04 10:00:00', assignee: '陈工', status: '已完成' },
    { id: 'mwo-6', code: 'GDWX202611040016', type: '维保工单_给排水设备', reporter: 'admin2', company: '长明集团', reportTime: '2026-11-04 14:30:00', assignee: '刘大牛', status: '已完成' },
    { id: 'mwo-7', code: 'GDWX202611030017', type: '维保工单_安防设备', reporter: '张工', company: '长明集团', reportTime: '2026-11-03 13:10:00', assignee: '--', status: '待派单' },
    { id: 'mwo-8', code: 'GDWX202611030018', type: '维保工单_暖通设备', reporter: '李经理', company: '长明集团', reportTime: '2026-11-03 16:20:00', assignee: '张海波', status: '处理中' },
    { id: 'mwo-9', code: 'GDWX202611020019', type: '维保工单_弱电系统', reporter: '王工', company: '长明集团', reportTime: '2026-11-02 11:00:00', assignee: '陈工', status: '已完成' },
    { id: 'mwo-10', code: 'GDWX202611010020', type: '维保工单_照明设备', reporter: '赵小乐', company: '长明集团', reportTime: '2026-11-01 15:40:00', assignee: '刘大牛', status: '已完成' },
    { id: 'mwo-11', code: 'GDWX202610310021', type: '维保工单_冷水机组', reporter: '张工', company: '长明集团', reportTime: '2026-10-31 10:00:00', assignee: '李姚明', status: '已完成' },
    { id: 'mwo-12', code: 'GDWX202610300022', type: '维保工单_高压断路器', reporter: '李经理', company: '长明集团', reportTime: '2026-10-30 14:20:00', assignee: '王工', status: '已完成' },
    { id: 'mwo-13', code: 'GDWX202610290023', type: '维保工单_消火栓泵', reporter: '王工', company: '长明集团', reportTime: '2026-10-29 09:30:00', assignee: '陈工', status: '已完成' },
    { id: 'mwo-14', code: 'GDWX202610280024', type: '维保工单_景观水泵', reporter: '赵小乐', company: '长明集团', reportTime: '2026-10-28 15:10:00', assignee: '赵主管', status: '已完成' },
    { id: 'mwo-15', code: 'GDWX202610270025', type: '维保工单_人行闸机', reporter: 'admin1', company: '长明集团', reportTime: '2026-10-27 11:00:00', assignee: '刘大牛', status: '已完成' },
    { id: 'mwo-16', code: 'GDWX202610260026', type: '维保工单_核心交换机', reporter: 'admin2', company: '长明集团', reportTime: '2026-10-26 16:20:00', assignee: '李小花', status: '已完成' },
    { id: 'mwo-17', code: 'GDWX202610250027', type: '维保工单_水箱液位计', reporter: '张工', company: '长明集团', reportTime: '2026-10-25 10:00:00', assignee: '张海波', status: '已完成' },
    { id: 'mwo-18', code: 'GDWX202610240028', type: '维保工单_风机控制箱', reporter: '李经理', company: '长明集团', reportTime: '2026-10-24 14:30:00', assignee: '李姚明', status: '已完成' },
    { id: 'mwo-19', code: 'GDWX202610230029', type: '维保工单_光伏逆变器', reporter: '王工', company: '长明集团', reportTime: '2026-10-23 09:15:00', assignee: '王工', status: '已完成' },
    { id: 'mwo-20', code: 'GDWX202610220030', type: '维保工单_客梯钢丝绳', reporter: '赵小乐', company: '长明集团', reportTime: '2026-10-22 13:00:00', assignee: '陈工', status: '已完成' },
    { id: 'mwo-21', code: 'GDWX202610210031', type: '维保工单_弱电机柜', reporter: 'admin1', company: '长明集团', reportTime: '2026-10-21 15:40:00', assignee: '赵主管', status: '已完成' },
    { id: 'mwo-22', code: 'GDWX202610200032', type: '维保工单_稳压加压泵', reporter: 'admin2', company: '长明集团', reportTime: '2026-10-20 10:20:00', assignee: '刘大牛', status: '已完成' },
    { id: 'mwo-23', code: 'GDWX202610190033', type: '维保工单_LED控制器', reporter: '张工', company: '长明集团', reportTime: '2026-10-19 19:30:00', assignee: '李小花', status: '已完成' },
    { id: 'mwo-24', code: 'GDWX202610180034', type: '维保工单_蓄电池组', reporter: '李经理', company: '长明集团', reportTime: '2026-10-18 14:00:00', assignee: '张海波', status: '已完成' },
    { id: 'mwo-25', code: 'GDWX202610170035', type: '维保工单_防盗探测器', reporter: '王工', company: '长明集团', reportTime: '2026-10-17 09:00:00', assignee: '陈工', status: '已完成' },
];

/** 维保工单状态选项（全部不过滤，含挂单） */
export const MAINTENANCE_WORK_ORDER_STATUSES = ['全部', '待派单', '处理中', '已完成', '挂单'];

/**
 * 按查询条件过滤维保工单，并按提单时间倒序排列。
 * 关键字匹配提单人或工单号；状态为“全部”时不过滤状态；
 * 日期范围按提单日期落在区间内判断。任一条件为空时该条件不过滤。
 */
export function filterMaintenanceWorkOrders(
  orders: MaintenanceWorkOrderListItem[],
  query: OpsWorkOrderQuery,
): MaintenanceWorkOrderListItem[] {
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

/** 由维保工单汇总统计：任务总数、待派单数、处理中数与已完成数均按状态计数。 */
export function summarizeMaintenanceWorkOrders(orders: MaintenanceWorkOrderListItem[]): OpsWorkOrderSummary {
  return {
    total: orders.length,
    pending: orders.filter((order) => order.status === '待派单').length,
    inProgress: orders.filter((order) => order.status === '处理中').length,
    completed: orders.filter((order) => order.status === '已完成').length,
  };
}
