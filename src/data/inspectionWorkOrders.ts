/**
 * 巡检工单数据：工单管理-巡检工单页的工单列表、查询过滤与统计。
 * 统计数字均由数据算出，查询条件变化时列表真实过滤。
 */
import type { InspectionWorkOrderListItem, OpsWorkOrderQuery, OpsWorkOrderSummary } from '../types/ibms';

export const INITIAL_INSPECTION_WORK_ORDER_LIST: InspectionWorkOrderListItem[] = [
    { id: 'iwo-1', code: 'GDWX202611060001', type: '巡检工单_照明设备', reporter: '赵小乐', company: '长明集团', reportTime: '2026-11-06 16:00:00', assignee: '--', status: '待派单' },
    { id: 'iwo-2', code: 'GDWX202611060002', type: '巡检工单_照明设备', reporter: '赵小乐', company: '长明集团', reportTime: '2026-11-06 16:00:12', assignee: '--', status: '处理中' },
    { id: 'iwo-3', code: 'GDWX202611050003', type: '巡检工单_空调设备', reporter: '李大牛', company: '长明集团', reportTime: '2026-11-05 10:20:00', assignee: '张海波', status: '处理中' },
    { id: 'iwo-4', code: 'GDWX202611050004', type: '巡检工单_给排水设备', reporter: '王工', company: '长明集团', reportTime: '2026-11-05 14:10:00', assignee: '刘大牛', status: '已完成' },
    { id: 'iwo-5', code: 'GDWX202611040005', type: '巡检工单_消防设备', reporter: '赵主管', company: '长明集团', reportTime: '2026-11-04 09:30:00', assignee: '李小花', status: '已完成' },
    { id: 'iwo-6', code: 'GDWX202611040006', type: '巡检工单_电气设备', reporter: 'admin1', company: '长明集团', reportTime: '2026-11-04 15:00:00', assignee: '陈工', status: '已完成' },
    { id: 'iwo-7', code: 'GDWX202611030007', type: '巡检工单_安防设备', reporter: 'admin2', company: '长明集团', reportTime: '2026-11-03 11:20:00', assignee: '张海波', status: '已完成' },
    { id: 'iwo-8', code: 'GDWX202611030008', type: '巡检工单_特种设备', reporter: '赵小乐', company: '长明集团', reportTime: '2026-11-03 16:40:00', assignee: '--', status: '待派单' },
    { id: 'iwo-9', code: 'GDWX202611020009', type: '巡检工单_暖通设备', reporter: '李大牛', company: '长明集团', reportTime: '2026-11-02 13:15:00', assignee: '陈工', status: '处理中' },
    { id: 'iwo-10', code: 'GDWX202611010010', type: '巡检工单_弱电系统', reporter: '王工', company: '长明集团', reportTime: '2026-11-01 08:50:00', assignee: '刘大牛', status: '已完成' },
    { id: 'iwo-11', code: 'GDWX202610310011', type: '巡检工单_变配电柜', reporter: '李姚明', company: '长明集团', reportTime: '2026-10-31 09:10:00', assignee: '王工', status: '已完成' },
    { id: 'iwo-12', code: 'GDWX202610300012', type: '巡检工单_水泵房', reporter: '陈工', company: '长明集团', reportTime: '2026-10-30 14:00:00', assignee: '张海波', status: '已完成' },
    { id: 'iwo-13', code: 'GDWX202610290013', type: '巡检工单_冷却塔', reporter: '赵主管', company: '长明集团', reportTime: '2026-10-29 11:30:00', assignee: '李小花', status: '已完成' },
    { id: 'iwo-14', code: 'GDWX202610280014', type: '巡检工单_红外防区', reporter: '刘大牛', company: '长明集团', reportTime: '2026-10-28 16:20:00', assignee: '陈工', status: '已完成' },
    { id: 'iwo-15', code: 'GDWX202610270015', type: '巡检工单_应急照明', reporter: '王工', company: '长明集团', reportTime: '2026-10-27 10:10:00', assignee: '李姚明', status: '已完成' },
    { id: 'iwo-16', code: 'GDWX202610260016', type: '巡检工单_UPS电源', reporter: '张海波', company: '长明集团', reportTime: '2026-10-26 15:40:00', assignee: '赵主管', status: '已完成' },
    { id: 'iwo-17', code: 'GDWX202610250017', type: '巡检工单_道闸门禁', reporter: '李小花', company: '长明集团', reportTime: '2026-10-25 09:00:00', assignee: '刘大牛', status: '已完成' },
    { id: 'iwo-18', code: 'GDWX202610240018', type: '巡检工单_楼宇自控', reporter: '陈工', company: '长明集团', reportTime: '2026-10-24 13:30:00', assignee: '王工', status: '已完成' },
    { id: 'iwo-19', code: 'GDWX202610230019', type: '巡检工单_光伏逆变器', reporter: '赵主管', company: '长明集团', reportTime: '2026-10-23 11:15:00', assignee: '李姚明', status: '已完成' },
    { id: 'iwo-20', code: 'GDWX202610220020', type: '巡检工单_气体灭火', reporter: '刘大牛', company: '长明集团', reportTime: '2026-10-22 14:50:00', assignee: '张海波', status: '已完成' },
    { id: 'iwo-21', code: 'GDWX202610210021', type: '巡检工单_无负压水泵', reporter: '王工', company: '长明集团', reportTime: '2026-10-21 08:30:00', assignee: '李小花', status: '已完成' },
    { id: 'iwo-22', code: 'GDWX202610200022', type: '巡检工单_人脸识别闸机', reporter: '张海波', company: '长明集团', reportTime: '2026-10-20 16:00:00', assignee: '陈工', status: '已完成' },
    { id: 'iwo-23', code: 'GDWX202610190023', type: '巡检工单_客梯急停按钮', reporter: '李姚明', company: '长明集团', reportTime: '2026-10-19 10:20:00', assignee: '赵主管', status: '已完成' },
    { id: 'iwo-24', code: 'GDWX202610180024', type: '巡检工单_CO传感器', reporter: '陈工', company: '长明集团', reportTime: '2026-10-18 15:10:00', assignee: '刘大牛', status: '已完成' },
    { id: 'iwo-25', name: '巡检工单_景观喷泉控制柜', code: 'GDWX202610170025', type: '巡检工单_给排水', reporter: '赵主管', company: '长明集团', reportTime: '2026-10-17 09:40:00', assignee: '王工', status: '已完成' },
];

/** 巡检工单状态选项（全部不过滤，含挂单） */
export const INSPECTION_WORK_ORDER_STATUSES = ['全部', '待派单', '处理中', '已完成', '挂单'];

/**
 * 按查询条件过滤巡检工单，并按提单时间倒序排列。
 * 关键字匹配提单人或工单号；状态为“全部”时不过滤状态；
 * 日期范围按提单日期落在区间内判断。任一条件为空时该条件不过滤。
 */
export function filterInspectionWorkOrders(
  orders: InspectionWorkOrderListItem[],
  query: OpsWorkOrderQuery,
): InspectionWorkOrderListItem[] {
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

/** 由巡检工单汇总统计：任务总数、待派单数、处理中数与已完成数均按状态计数。 */
export function summarizeInspectionWorkOrders(orders: InspectionWorkOrderListItem[]): OpsWorkOrderSummary {
  return {
    total: orders.length,
    pending: orders.filter((order) => order.status === '待派单').length,
    inProgress: orders.filter((order) => order.status === '处理中').length,
    completed: orders.filter((order) => order.status === '已完成').length,
  };
}
