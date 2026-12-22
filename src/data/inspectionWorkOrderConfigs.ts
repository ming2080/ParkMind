/**
 * 巡检工单派单配置数据：工单管理-工单配置页「巡检工单」页签的派单规则列表。
 */
import type { WorkOrderConfigItem } from '../types/ibms';

export const INITIAL_INSPECTION_WORK_ORDER_CONFIGS: WorkOrderConfigItem[] = [
    { id: 'icfg-1', repairType: '水箱巡检点位', dispatchType: '自动', assignee: '巡检一组 (赵小乐)', timeLimit: '60min', transferTime: '5min', updateTime: '2026-11-06 10:00' },
    { id: 'icfg-2', repairType: '空调机房日常巡检', dispatchType: '自动', assignee: '暖通班组 (张海波)', timeLimit: '45min', transferTime: '2min', updateTime: '2026-11-06 09:15' },
    { id: 'icfg-3', repairType: '变配电高低压柜巡检', dispatchType: '手动', assignee: '强电班组 (李姚明)', timeLimit: '30min', transferTime: '--', updateTime: '2026-11-05 14:00' },
    { id: 'icfg-4', repairType: '消防喷淋系统巡检', dispatchType: '自动', assignee: '消防班组 (王工)', timeLimit: '30min', transferTime: '2min', updateTime: '2026-11-05 11:30' },
    { id: 'icfg-5', repairType: '电梯运行安全巡检', dispatchType: '手动', assignee: '特种设备组 (赵主管)', timeLimit: '20min', transferTime: '--', updateTime: '2026-11-04 16:00' },
    { id: 'icfg-6', repairType: '公共区域照明巡检', dispatchType: '自动', assignee: '照明运维组 (陈工)', timeLimit: '60min', transferTime: '5min', updateTime: '2026-11-04 08:30' },
    { id: 'icfg-7', repairType: '弱电机房温湿度巡检', dispatchType: '自动', assignee: '弱电班组 (刘大牛)', timeLimit: '30min', transferTime: '1min', updateTime: '2026-11-03 15:20' },
    { id: 'icfg-8', repairType: '给排水管网巡检', dispatchType: '手动', assignee: '给排水班组 (李小花)', timeLimit: '60min', transferTime: '--', updateTime: '2026-11-03 10:00' },
    { id: 'icfg-9', repairType: '安防监控摄像头巡检', dispatchType: '自动', assignee: '安防班组 (张工)', timeLimit: '45min', transferTime: '3min', updateTime: '2026-11-02 13:10' },
    { id: 'icfg-10', repairType: '夜间综合亮化巡检', dispatchType: '手动', assignee: '夜班巡检组', timeLimit: '90min', transferTime: '--', updateTime: '2026-11-01 20:00' },
    { id: 'icfg-11', repairType: '配电室地沟防鼠网巡检', dispatchType: '自动', assignee: '强电班组 (李姚明)', timeLimit: '30min', transferTime: '2min', updateTime: '2026-10-31 09:30' },
    { id: 'icfg-12', repairType: '冷却塔风机振动巡检', dispatchType: '自动', assignee: '暖通班组 (张海波)', timeLimit: '40min', transferTime: '2min', updateTime: '2026-10-30 11:15' },
    { id: 'icfg-13', repairType: '应急疏散指示标志巡检', dispatchType: '手动', assignee: '消防班组 (王工)', timeLimit: '60min', transferTime: '--', updateTime: '2026-10-29 14:00' },
    { id: 'icfg-14', repairType: '生活水泵止回阀测试巡检', dispatchType: '手动', assignee: '给排水班组 (李小花)', timeLimit: '45min', transferTime: '--', updateTime: '2026-10-28 10:20' },
    { id: 'icfg-15', repairType: '周界脉冲电子围栏巡检', dispatchType: '自动', assignee: '安防班组 (张工)', timeLimit: '30min', transferTime: '1min', updateTime: '2026-10-27 15:40' },
    { id: 'icfg-16', repairType: '数据中心核心机柜巡检', dispatchType: '自动', assignee: '弱电班组 (刘大牛)', timeLimit: '30min', transferTime: '1min', updateTime: '2026-10-26 08:50' },
    { id: 'icfg-17', repairType: '扶梯裙板安全开关巡检', dispatchType: '手动', assignee: '特种设备组 (赵主管)', timeLimit: '20min', transferTime: '--', updateTime: '2026-10-25 13:10' },
    { id: 'icfg-18', repairType: '车库防爆排风机巡检', dispatchType: '自动', assignee: '暖通班组 (陈工)', timeLimit: '45min', transferTime: '3min', updateTime: '2026-10-24 16:00' },
    { id: 'icfg-19', name: '光伏防雷接地巡检', repairType: '电气设备', dispatchType: '手动', assignee: '强电班组 (李姚明)', timeLimit: '60min', transferTime: '--', updateTime: '2026-10-23 10:30' },
    { id: 'icfg-20', repairType: '防火卷帘下落联动巡检', dispatchType: '自动', assignee: '消防班组 (王工)', timeLimit: '30min', transferTime: '2min', updateTime: '2026-10-22 14:20' },
    { id: 'icfg-21', repairType: '排水井浮球液位计巡检', dispatchType: '手动', assignee: '给排水班组 (刘大牛)', timeLimit: '30min', transferTime: '--', updateTime: '2026-10-21 09:10' },
    { id: 'icfg-22', repairType: '门禁读卡器红外对射巡检', dispatchType: '自动', assignee: '弱电班组 (李小花)', timeLimit: '30min', transferTime: '1min', updateTime: '2026-10-20 11:45' },
    { id: 'icfg-23', repairType: '观光电梯玻璃井道巡检', dispatchType: '手动', assignee: '特种设备组 (赵主管)', timeLimit: '30min', transferTime: '--', updateTime: '2026-10-19 15:00' },
    { id: 'icfg-24', repairType: '智能照明控制器巡检', dispatchType: '自动', assignee: '照明运维组 (陈工)', timeLimit: '45min', transferTime: '2min', updateTime: '2026-10-18 10:10' },
    { id: 'icfg-25', repairType: '蓄电池房氢气检测计巡检', dispatchType: '自动', assignee: '强电班组 (张海波)', timeLimit: '20min', transferTime: '1min', updateTime: '2026-10-17 14:30' },
];
