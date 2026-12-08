/**
 * 部门数据：系统管理-人员配置-部门管理页的部门列表。
 * 演示数据与 SystemView 内的部门管理口径一致，部门总数与人员总数均由数据算出。
 */
import type { Department, DepartmentSummary } from '../types/ibms';

export const DEPARTMENTS: Department[] = [
  { id: 'd-1', name: '工程部', manager: '刘卫军', func: '负责园区工程维修', phone: '13242772221', count: 12, location: '1栋1层103' },
  { id: 'd-2', name: '工程一队', manager: '刘卫军', func: '负责BA设备运维', phone: '13898912334', count: 7, location: '1栋1层103' },
  { id: 'd-3', name: '安保部', manager: '张小明', func: '负责园区安全管理', phone: '13568844566', count: 8, location: '1栋1层104' },
  { id: 'd-4', name: '安保二队', manager: '李大军', func: '负责园区消防安全', phone: '132567894467', count: 4, location: '1栋1层104' },
  { id: 'd-5', name: '调度指挥中心', manager: '张工', func: '负责全局IBMS应急指挥与派单', phone: '13911223344', count: 15, location: '2栋3层301' },
  { id: 'd-6', name: '暖通维保工程队', manager: '陈工', func: '负责冷热源主机与空调保养', phone: '13822334455', count: 10, location: '1栋1层105' },
  { id: 'd-7', name: '变配电工程组', manager: '赵工', func: '负责高低压配电与电力变压器', phone: '13733445566', count: 8, location: '地下1层B102' },
  { id: 'd-8', name: '给排水维保组', manager: '王工', func: '负责给排水管道与水箱检测', phone: '13644556677', count: 6, location: '地下1层B105' },
  { id: 'd-9', name: '综合能耗优化组', manager: '周工', func: '负责能耗分项计量与碳排统计', phone: '13555667788', count: 5, location: '2栋2层208' },
  { id: 'd-10', name: '环境与保洁组', manager: '孙主管', func: '负责公共区域卫生与垃圾分类', phone: '13466778899', count: 20, location: '1栋1层101' },
  { id: 'd-11', name: '弱电智能化运维队', manager: '钱工', func: '负责传感器门禁与网络设备', phone: '13377889900', count: 9, location: '2栋3层302' },
  { id: 'd-12', name: '行政综合后勤部', manager: '吴经理', func: '负责园区后勤保障与会务支持', phone: '13288990011', count: 11, location: '2栋1层102' },
];

/** 部门汇总：部门总数与人员总数由部门列表推导，增删部门后联动更新。 */
export function calcDepartmentSummary(departments: Department[]): DepartmentSummary {
  return {
    totalDepartments: departments.length,
    totalStaff: departments.reduce((sum, dept) => sum + dept.count, 0),
  };
}

/** 部门名称下拉选项：由部门列表去重生成，增删部门后联动更新。 */
export function getDepartmentNames(departments: Department[]): string[] {
  return Array.from(new Set(departments.map((dept) => dept.name)));
}
