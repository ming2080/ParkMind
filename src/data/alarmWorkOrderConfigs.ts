/**
 * 告警工单派单配置数据：工单管理-工单配置页「告警工单」页签的派单规则列表。
 */
import type { WorkOrderConfigItem } from '../types/ibms';

export const INITIAL_ALARM_WORK_ORDER_CONFIGS: WorkOrderConfigItem[] = [
    { id: 'acfg-1', repairType: '火灾烟感告警派单', dispatchType: '自动', assignee: '消防应急值班组 (王工)', timeLimit: '5min', transferTime: '1min', updateTime: '2026-11-06 18:00' },
    { id: 'acfg-2', repairType: '冷水机组超温告警', dispatchType: '自动', assignee: '暖通机电组 (张海波)', timeLimit: '15min', transferTime: '2min', updateTime: '2026-11-06 16:30' },
    { id: 'acfg-3', repairType: '给排水管网水压异常告警', dispatchType: '自动', assignee: '给排水班组 (刘大牛)', timeLimit: '20min', transferTime: '2min', updateTime: '2026-11-05 11:45' },
    { id: 'acfg-4', repairType: '变压器超载告警', dispatchType: '自动', assignee: '强电值班班组 (李姚明)', timeLimit: '10min', transferTime: '1min', updateTime: '2026-11-05 09:20' },
    { id: 'acfg-5', repairType: '门禁强行闯入告警', dispatchType: '手动', assignee: '安防监控组 (赵主管)', timeLimit: '10min', transferTime: '--', updateTime: '2026-11-04 22:10' },
    { id: 'acfg-6', repairType: '电梯困人紧急告警', dispatchType: '自动', assignee: '电梯应急救援组 (罗工)', timeLimit: '5min', transferTime: '1min', updateTime: '2026-11-04 15:30' },
    { id: 'acfg-7', repairType: '地下车库排风机故障告警', dispatchType: '手动', assignee: '机电设备组 (陈工)', timeLimit: '30min', transferTime: '--', updateTime: '2026-11-03 14:15' },
    { id: 'acfg-8', repairType: '弱电机房UPS断电告警', dispatchType: '自动', assignee: '弱电运维组 (张海波)', timeLimit: '10min', transferTime: '1min', updateTime: '2026-11-03 08:00' },
    { id: 'acfg-9', repairType: '照明回路过载告警', dispatchType: '手动', assignee: '照明班组 (赵小乐)', timeLimit: '45min', transferTime: '--', updateTime: '2026-11-02 17:50' },
    { id: 'acfg-10', repairType: ' perimeter 防区越界告警', dispatchType: '自动', assignee: '安防应急班组', timeLimit: '15min', transferTime: '2min', updateTime: '2026-11-01 23:30' },
    { id: 'acfg-11', repairType: '消防喷淋水压过低告警', dispatchType: '自动', assignee: '消防应急值班组 (王工)', timeLimit: '10min', transferTime: '1min', updateTime: '2026-10-31 08:20' },
    { id: 'acfg-12', repairType: '高压柜弧光保护告警', dispatchType: '自动', assignee: '强电值班班组 (李姚明)', timeLimit: '5min', transferTime: '1min', updateTime: '2026-10-30 16:40' },
    { id: 'acfg-13', repairType: '集水井超高水位告警', dispatchType: '自动', assignee: '给排水班组 (刘大牛)', timeLimit: '15min', transferTime: '1min', updateTime: '2026-10-29 11:10' },
    { id: 'acfg-14', repairType: '冷冻水流量低下告警', dispatchType: '自动', assignee: '暖通机电组 (张海波)', timeLimit: '20min', transferTime: '2min', updateTime: '2026-10-28 14:50' },
    { id: 'acfg-15', repairType: '视频监控信号丢失告警', dispatchType: '手动', assignee: '安防监控组 (赵主管)', timeLimit: '30min', transferTime: '--', updateTime: '2026-10-27 09:30' },
    { id: 'acfg-16', repairType: '弱电核心路由宕机告警', dispatchType: '自动', assignee: '弱电运维组 (李小花)', timeLimit: '10min', transferTime: '1min', updateTime: '2026-10-26 13:15' },
    { id: 'acfg-17', repairType: '电梯安全回路断开告警', dispatchType: '自动', assignee: '电梯救援组 (罗工)', timeLimit: '5min', transferTime: '1min', updateTime: '2026-10-25 17:00' },
    { id: 'acfg-18', repairType: '夜景亮化断路器跳闸告警', dispatchType: '手动', assignee: '照明班组 (陈工)', timeLimit: '40min', transferTime: '--', updateTime: '2026-10-24 21:00' },
    { id: 'acfg-19', repairType: '配电房气体灭火喷放告警', dispatchType: '自动', assignee: '消防应急班组 (王工)', timeLimit: '5min', transferTime: '1min', updateTime: '2026-10-23 10:40' },
    { id: 'acfg-20', repairType: '生活水泵变频器故障告警', dispatchType: '自动', assignee: '给排水班组 (刘大牛)', timeLimit: '20min', transferTime: '2min', updateTime: '2026-10-22 15:20' },
    { id: 'acfg-21', repairType: '人脸闸机尾随强闯告警', dispatchType: '手动', assignee: '安防监控组 (赵主管)', timeLimit: '15min', transferTime: '--', updateTime: '2026-10-21 11:00' },
    { id: 'acfg-22', repairType: '精密空调高湿告警', dispatchType: '自动', assignee: '弱电运维组 (张海波)', timeLimit: '20min', transferTime: '1min', updateTime: '2026-10-20 16:30' },
    { id: 'acfg-23', repairType: '发电机燃油低油位告警', dispatchType: '手动', assignee: '强电班组 (李姚明)', timeLimit: '30min', transferTime: '--', updateTime: '2026-10-19 08:50' },
    { id: 'acfg-24', repairType: '新风压差开关过堵告警', dispatchType: '自动', assignee: '暖通班组 (陈工)', timeLimit: '30min', transferTime: '2min', updateTime: '2026-10-18 14:10' },
    { id: 'acfg-25', repairType: '车库CO气体超标告警', dispatchType: '自动', assignee: '机电应急组 (刘大牛)', timeLimit: '15min', transferTime: '1min', updateTime: '2026-10-17 12:00' },
];
