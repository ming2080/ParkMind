/**
 * 维修工单派单配置数据：工单管理-工单配置页「维修工单」页签的派单规则列表。
 */
import type { WorkOrderConfigItem } from '../types/ibms';

export const INITIAL_REPAIR_WORK_ORDER_CONFIGS: WorkOrderConfigItem[] = [
    { id: 'cfg-1', repairType: '门禁设备', dispatchType: '自动', assignee: '刘小亚、李民博', timeLimit: '30min', transferTime: '1min', updateTime: '2026-11-06 15:20' },
    { id: 'cfg-2', repairType: '监控设备', dispatchType: '自动', assignee: '张小军', timeLimit: '60min', transferTime: '1min', updateTime: '2026-11-06 14:10' },
    { id: 'cfg-3', repairType: '空调设备', dispatchType: '手动', assignee: '赵大伟', timeLimit: '30min', transferTime: '--', updateTime: '2026-11-05 11:00' },
    { id: 'cfg-4', repairType: '照明设备', dispatchType: '手动', assignee: '陈宜春', timeLimit: '30min', transferTime: '--', updateTime: '2026-11-05 09:30' },
    { id: 'cfg-5', repairType: '消防报警', dispatchType: '自动', assignee: '王工', timeLimit: '15min', transferTime: '1min', updateTime: '2026-11-04 16:20' },
    { id: 'cfg-6', repairType: '给排水泵', dispatchType: '手动', assignee: '刘大牛', timeLimit: '45min', transferTime: '--', updateTime: '2026-11-04 10:15' },
    { id: 'cfg-7', repairType: '电梯系统', dispatchType: '自动', assignee: '罗工', timeLimit: '20min', transferTime: '2min', updateTime: '2026-11-03 13:40' },
    { id: 'cfg-8', repairType: '安防监控', dispatchType: '手动', assignee: '李姚明', timeLimit: '60min', transferTime: '--', updateTime: '2026-11-03 08:50' },
    { id: 'cfg-9', repairType: '弱电网络', dispatchType: '自动', assignee: '张海波', timeLimit: '30min', transferTime: '1min', updateTime: '2026-11-02 11:25' },
    { id: 'cfg-10', repairType: '智能照明', dispatchType: '手动', assignee: '赵小乐', timeLimit: '30min', transferTime: '--', updateTime: '2026-11-01 16:00' },
    { id: 'cfg-11', repairType: '高压柜', dispatchType: '自动', assignee: '李姚明', timeLimit: '20min', transferTime: '1min', updateTime: '2026-10-31 10:00' },
    { id: 'cfg-12', repairType: '发电机组', dispatchType: '手动', assignee: '王工', timeLimit: '30min', transferTime: '--', updateTime: '2026-10-30 14:15' },
    { id: 'cfg-13', repairType: '冷水机组', dispatchType: '自动', assignee: '陈工', timeLimit: '25min', transferTime: '2min', updateTime: '2026-10-29 09:30' },
    { id: 'cfg-14', repairType: '新风机组', dispatchType: '手动', assignee: '赵主管', timeLimit: '40min', transferTime: '--', updateTime: '2026-10-28 15:10' },
    { id: 'cfg-15', repairType: '水泵控制柜', dispatchType: '自动', assignee: '刘大牛', timeLimit: '30min', transferTime: '1min', updateTime: '2026-10-27 11:00' },
    { id: 'cfg-16', repairType: '气体灭火', dispatchType: '自动', assignee: '李小花', timeLimit: '10min', transferTime: '1min', updateTime: '2026-10-26 16:20' },
    { id: 'cfg-17', repairType: '道闸闸机', dispatchType: '手动', assignee: '张海波', timeLimit: '30min', transferTime: '--', updateTime: '2026-10-25 10:00' },
    { id: 'cfg-18', repairType: '光伏逆变器', dispatchType: '自动', assignee: '李姚明', timeLimit: '30min', transferTime: '1min', updateTime: '2026-10-24 14:30' },
    { id: 'cfg-19', repairType: '扶梯控制盒', dispatchType: '自动', assignee: '王工', timeLimit: '15min', transferTime: '1min', updateTime: '2026-10-23 09:15' },
    { id: 'cfg-20', repairType: '温湿度传感器', dispatchType: '手动', assignee: '陈工', timeLimit: '45min', transferTime: '--', updateTime: '2026-10-22 13:00' },
    { id: 'cfg-21', repairType: '烟感警报器', dispatchType: '自动', assignee: '赵主管', timeLimit: '10min', transferTime: '1min', updateTime: '2026-10-21 15:40' },
    { id: 'cfg-22', repairType: '无负压加压泵', dispatchType: '手动', assignee: '刘大牛', timeLimit: '30min', transferTime: '--', updateTime: '2026-10-20 10:20' },
    { id: 'cfg-23', repairType: 'LED景观大屏', dispatchType: '手动', assignee: '李小花', timeLimit: '60min', transferTime: '--', updateTime: '2026-10-19 19:30' },
    { id: 'cfg-24', repairType: '核心交换机', dispatchType: '自动', assignee: '张海波', timeLimit: '20min', transferTime: '1min', updateTime: '2026-10-18 14:00' },
    { id: 'cfg-25', repairType: '周界红外', dispatchType: '自动', assignee: '陈工', timeLimit: '15min', transferTime: '1min', updateTime: '2026-10-17 09:00' },
];
