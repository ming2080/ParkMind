/**
 * 故障告警数据：设备告警-故障告警页的列表、查询过滤与统计。
 * 演示数据与 AlarmsView 内的故障告警记录口径一致，统计数字均由数据算出。
 */
import type { FaultAlarm, FaultAlarmQuery, FaultAlarmSummary } from '../types/ibms';
import asianMaleImg from '../assets/images/asian_male_portrait_1794054874770.jpg';
import asianFemaleImg from '../assets/images/asian_female_portrait_1794054893192.jpg';
import asianGlassesImg from '../assets/images/asian_man_glasses_1794054909500.jpg';

export const INITIAL_FAULT_ALARMS: FaultAlarm[] = [
    { id: 'flt-1', code: 'FLT-20261106-001', type: '故障告警', deviceName: '1#冷水机组压缩机', location: 'B1冷冻站机房', faultCode: 'ERR-COMP-301', faultDesc: '压缩机排气温度过高过载跳闸', impactLevel: '一级严重 (暖通冷源)', triggerTime: '2026-11-06 16:15', status: '未处理', snapshot: asianFemaleImg },
    { id: 'flt-2', code: 'FLT-20261106-002', type: '故障告警', deviceName: '2#客梯主控制器', location: 'T1大楼电梯机房', faultCode: 'ERR-ELEV-104', faultDesc: '门机锁抱闸门回路异常关断', impactLevel: '二级故障 (垂直交通)', triggerTime: '2026-11-06 13:40', status: '已处理', snapshot: asianMaleImg },
    { id: 'flt-3', code: 'FLT-20261105-003', type: '故障告警', deviceName: '3#消防补水泵变频器', location: 'B2消防水泵房', faultCode: 'ERR-VFD-009', faultDesc: '变频器IGBT过流短路报警', impactLevel: '一级严重 (消防安防)', triggerTime: '2026-11-05 17:25', status: '未处理', snapshot: asianGlassesImg },
    { id: 'flt-4', code: 'FLT-20261105-004', type: '故障告警', deviceName: '变配电10kV高压开关柜', location: '10kV变电所', faultCode: 'ERR-SWG-202', faultDesc: 'SF6气体压力微漏低位报警', impactLevel: '特级电力基础设施', triggerTime: '2026-11-05 10:10', status: '已处理', snapshot: asianFemaleImg },
    { id: 'flt-5', code: 'FLT-20261104-005', type: '故障告警', deviceName: '地下车库排烟风机01', location: 'B1排烟风机房', faultCode: 'ERR-FAN-012', faultDesc: '电机风道风压开关故障', impactLevel: '二级故障 (防排烟)', triggerTime: '2026-11-04 15:50', status: '已处理', snapshot: asianMaleImg },
    { id: 'flt-6', code: 'FLT-20261104-006', type: '故障告警', deviceName: '生活加压泵驱动器', location: 'B1生活水泵房', faultCode: 'ERR-PMP-005', faultDesc: '相间电压不平衡故障', impactLevel: '二级故障 (生活用水)', triggerTime: '2026-11-04 08:30', status: '未处理', snapshot: asianGlassesImg },
    { id: 'flt-7', code: 'FLT-20261103-007', type: '故障告警', deviceName: 'DALI智能照明主控', location: 'T2-3F照明配电箱', faultCode: 'ERR-LGT-031', faultDesc: 'DALI总线总电源短路', impactLevel: '三级故障 (公区照明)', triggerTime: '2026-11-03 16:10', status: '已处理', snapshot: asianFemaleImg },
    { id: 'flt-8', code: 'FLT-20261103-008', type: '故障告警', deviceName: 'AHU-03组合式空调箱', location: 'T1-4F空调机房', faultCode: 'ERR-AHU-007', faultDesc: '初效过滤器堵塞压差告警', impactLevel: '三级故障 (新风循环)', triggerTime: '2026-11-03 11:15', status: '已处理', snapshot: asianMaleImg },
    { id: 'flt-9', code: 'FLT-20261102-009', type: '故障告警', deviceName: '污水提升泵02', location: 'B2地下集水坑', faultCode: 'ERR-STP-018', faultDesc: '电机热过载继电器动作', impactLevel: '二级故障 (防涝排污)', triggerTime: '2026-11-02 14:05', status: '未处理', snapshot: asianGlassesImg },
    { id: 'flt-10', code: 'FLT-20261101-010', type: '故障告警', deviceName: '锅炉点火控制器', location: '锅炉房控制室', faultCode: 'ERR-BLR-002', faultDesc: '燃气阀门反馈失灵', impactLevel: '一级严重 (冬季采暖)', triggerTime: '2026-11-01 09:40', status: '已处理', snapshot: asianFemaleImg },
    { id: 'flt-11', code: 'FLT-20261031-011', type: '故障告警', deviceName: '柴油发电机自动转换开关', location: '柴发配电间', faultCode: 'ERR-ATS-003', faultDesc: 'ATS双电源触头粘连熔焊', impactLevel: '特级备用电源', triggerTime: '2026-10-31 16:40', status: '未处理', snapshot: asianMaleImg },
    { id: 'flt-12', code: 'FLT-20261031-012', type: '故障告警', deviceName: '3#货梯扶梯驱动马达', location: 'T3物流卸货区', faultCode: 'ERR-ESC-201', faultDesc: '驱动链条拉伸超限安全开关动作', impactLevel: '二级故障 (货物运输)', triggerTime: '2026-10-31 10:55', status: '已处理', snapshot: asianGlassesImg },
    { id: 'flt-13', code: 'FLT-20261030-013', type: '故障告警', deviceName: '消防气体灭火控制主机', location: '数据中心防灾控制室', faultCode: 'ERR-FGS-011', faultDesc: '备用蓄电池组断路未连接', impactLevel: '一级严重 (数据中心安防)', triggerTime: '2026-10-30 17:35', status: '已处理', snapshot: asianFemaleImg },
    { id: 'flt-14', code: 'FLT-20261030-014', type: '故障告警', deviceName: '高压电容补偿控制器', location: '变配电所2#电容柜', faultCode: 'ERR-CAP-005', faultDesc: '接触器交流线圈烧毁', impactLevel: '二级故障 (无功补偿)', triggerTime: '2026-10-30 08:45', status: '未处理', snapshot: asianMaleImg },
    { id: 'flt-15', code: 'FLT-20261029-015', type: '故障告警', deviceName: 'T1-屋顶冷却塔风机02', location: 'T1-屋顶平台', faultCode: 'ERR-CT-008', faultDesc: '电机三相缺相保护触发', impactLevel: '二级故障 (散热循环)', triggerTime: '2026-10-29 18:25', status: '已处理', snapshot: asianGlassesImg },
    { id: 'flt-16', code: 'FLT-20261029-016', type: '故障告警', deviceName: '室外智能门禁车道闸门', location: '园区西侧出口道闸', faultCode: 'ERR-BAR-102', faultDesc: '减速机齿轮打滑卡死', impactLevel: '三级故障 (车辆出入)', triggerTime: '2026-10-29 09:30', status: '已处理', snapshot: asianFemaleImg },
    { id: 'flt-17', code: 'FLT-20261028-017', type: '故障告警', deviceName: '地下车库CO联动抽风机', location: 'B2地库1#风机房', faultCode: 'ERR-EF-015', faultDesc: '防火阀熔断闭锁信号丢失', impactLevel: '二级故障 (地库通风)', triggerTime: '2026-10-28 16:50', status: '未处理', snapshot: asianMaleImg },
    { id: 'flt-18', code: 'FLT-20261028-018', type: '故障告警', deviceName: '太阳能热水加压泵', location: 'T2-顶层热泵间', faultCode: 'ERR-HWT-004', faultDesc: '机械密封泄漏过热停机', impactLevel: '三级故障 (热水供应)', triggerTime: '2026-10-28 11:05', status: '已处理', snapshot: asianGlassesImg },
    { id: 'flt-19', code: 'FLT-20261027-019', type: '故障告警', deviceName: '10kV断路器分闸机构', location: '高压进线柜101', faultCode: 'ERR-CBK-901', faultDesc: '分闸弹簧储能电机故障', impactLevel: '特级电力高压', triggerTime: '2026-10-27 15:15', status: '未处理', snapshot: asianFemaleImg },
    { id: 'flt-20', code: 'FLT-20261027-020', type: '故障告警', deviceName: '纯水处理反渗高压泵', location: '实验室水处理房', faultCode: 'ERR-RO-003', faultDesc: '进水缺水保护开关失灵', impactLevel: '二级故障 (科研纯水)', triggerTime: '2026-10-27 10:45', status: '已处理', snapshot: asianMaleImg },
    { id: 'flt-21', code: 'FLT-20261026-021', type: '故障告警', deviceName: 'T2大楼2#观光电梯', location: 'T2大厅天井', faultCode: 'ERR-ELEV-209', faultDesc: '称重传感器零点漂移过载告警', impactLevel: '二级故障 (垂直交通)', triggerTime: '2026-10-26 17:35', status: '已处理', snapshot: asianGlassesImg },
    { id: 'flt-22', code: 'FLT-20261026-022', type: '故障告警', deviceName: '生活饮用水紫外线杀菌仪', location: '水质消毒间', faultCode: 'ERR-UV-001', faultDesc: 'UV灯管寿命到期断丝故障', impactLevel: '三级故障 (水质安全)', triggerTime: '2026-10-26 12:50', status: '未处理', snapshot: asianFemaleImg },
    { id: 'flt-23', code: 'FLT-20261025-023', type: '故障告警', deviceName: '厨余垃圾压实机电机', location: 'T1-B1后勤区', faultCode: 'ERR-MTR-088', faultDesc: '过载保护热继电器跳闸', impactLevel: '三级故障 (垃圾处理)', triggerTime: '2026-10-25 16:10', status: '已处理', snapshot: asianMaleImg },
    { id: 'flt-24', code: 'FLT-20261025-024', type: '故障告警', deviceName: '消防稳压泵组2#泵', location: 'B2稳压泵房', faultCode: 'ERR-FPP-002', faultDesc: '压力控制器触点氧化不良', impactLevel: '一级严重 (消防稳压)', triggerTime: '2026-10-25 08:55', status: '未处理', snapshot: asianGlassesImg },
    { id: 'flt-25', code: 'FLT-20261024-025', type: '故障告警', deviceName: '地库机械车位横移电机', location: 'B2地库C区车位', faultCode: 'ERR-PKG-014', faultDesc: '光电限位开关污染失控', impactLevel: '三级故障 (停车设备)', triggerTime: '2026-10-24 13:40', status: '已处理', snapshot: asianFemaleImg },
];

/**
 * 按触发日期区间与关键字过滤故障告警，并按触发时间倒序排列。
 * 关键字匹配故障设备、告警编号、安装位置、故障代码、故障描述或影响级别（包含匹配）；任一条件为空时该条件不过滤。
 */
export function filterFaultAlarms(
  alarms: FaultAlarm[],
  query: FaultAlarmQuery,
): FaultAlarm[] {
  const keyword = query.keyword.trim();
  return alarms
    .filter((alarm) => {
      const date = alarm.triggerTime.slice(0, 10);
      if (keyword && !alarm.deviceName.includes(keyword) && !alarm.code.includes(keyword) && !alarm.location.includes(keyword) && !alarm.faultCode.includes(keyword) && !alarm.faultDesc.includes(keyword) && !alarm.impactLevel.includes(keyword)) return false;
      if (query.startDate && date < query.startDate) return false;
      if (query.endDate && date > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.triggerTime.localeCompare(a.triggerTime));
}

/** 由故障告警列表汇总统计：告警总数、已处理数与未处理数。 */
export function summarizeFaultAlarms(
  alarms: FaultAlarm[],
): FaultAlarmSummary {
  return {
    total: alarms.length,
    handledCount: alarms.filter((alarm) => alarm.status === '已处理').length,
    unhandledCount: alarms.filter((alarm) => alarm.status === '未处理').length,
  };
}
