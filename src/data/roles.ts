/**
 * 角色数据：系统管理-权限管理-角色管理页的角色列表。
 * 演示数据与 SystemView 内的角色管理口径一致，角色总数、启用/停用数与绑定用户总数均由数据算出。
 */
import type { RoleRecord, RoleSummary } from '../types/ibms';

export const ROLES: RoleRecord[] = [
  {
    id: 'rol-1',
    name: '超级系统管理员',
    desc: '管理系统基面设置',
    createTime: '2026-11-05 16:00:09',
    status: '启用',
    permissions: ['园区首页', '设备管理', '人流数据', '车流数据', '能耗数据', '环境数据', '安全数据', '空间数据', '3D楼宇地图', '设备布点编辑', '图层开关', '空调自控', '照明策略', '变配电监测', '设备台账', '工单派发', '巡检计划', '实时告警', '告警配置', '联动规则'],
    boundUsers: [
      { id: 'usr-1', name: '李小光', account: '13242772221', dept: '工程部' },
      { id: 'usr-2', name: '赵大牛', account: '1378965478', dept: '工程部' },
      { id: 'usr-3', name: '陈伟中', account: '1316863556', dept: '工程部' },
    ]
  },
  {
    id: 'rol-2',
    name: '园区管理员',
    desc: '园区业务管理，权限管理',
    createTime: '2026-11-06 16:10:09',
    status: '启用',
    permissions: ['园区首页', '设备管理', '人流数据', '车流数据', '能耗数据', '环境数据', '安全数据', '空间数据', '3D楼宇地图', '设备台账', '巡检计划', '实时告警'],
    boundUsers: [
      { id: 'usr-4', name: '张小明', account: '13568844566', dept: '安保部' },
      { id: 'usr-5', name: '刘卫军', account: '13898912334', dept: '工程部' },
    ]
  },
  {
    id: 'rol-3',
    name: '工程管理员',
    desc: '工程业务管理',
    createTime: '2026-11-06 13:00:09',
    status: '启用',
    permissions: ['园区首页', '设备管理', '能耗数据', '空调自控', '照明策略', '变配电监测', '设备台账', '工单派发', '巡检计划'],
    boundUsers: [
      { id: 'usr-6', name: '陈工', account: '13822334455', dept: '暖通维保工程队' },
      { id: 'usr-7', name: '赵工', account: '13733445566', dept: '变配电工程组' },
    ]
  },
  {
    id: 'rol-4',
    name: '安保管理员',
    desc: '安保业务管理',
    createTime: '2026-11-07 12:10:01',
    status: '启用',
    permissions: ['园区首页', '人流数据', '车流数据', '安全数据', '实时告警', '告警配置', '联动规则'],
    boundUsers: [
      { id: 'usr-8', name: '李大军', account: '132567894467', dept: '安保二队' },
    ]
  },
  {
    id: 'rol-5',
    name: '普通用户',
    desc: '查看权限',
    createTime: '2026-11-07 11:10:01',
    status: '启用',
    permissions: ['园区首页', '设备管理', '人流数据', '环境数据'],
    boundUsers: [
      { id: 'usr-9', name: '吴经理', account: '13288990011', dept: '行政综合后勤部' },
    ]
  },
  {
    id: 'rol-6',
    name: '消防急救调度员',
    desc: '消防告警响应与派单指挥',
    createTime: '2026-11-07 10:15:30',
    status: '启用',
    permissions: ['园区首页', '安全数据', '实时告警', '工单派发'],
    boundUsers: []
  },
  {
    id: 'rol-7',
    name: '暖通机电专员',
    desc: 'BA风机冷机远程反控与预警',
    createTime: '2026-11-07 09:40:12',
    status: '启用',
    permissions: ['设备管理', '能耗数据', '空调自控', '设备台账'],
    boundUsers: []
  },
  {
    id: 'rol-8',
    name: '综合能效分析师',
    desc: '园区分项能耗计费与碳足迹',
    createTime: '2026-11-07 08:30:00',
    status: '启用',
    permissions: ['园区首页', '能耗数据'],
    boundUsers: []
  },
  {
    id: 'rol-9',
    name: '停车场外包主管',
    desc: '车牌识别闸机放行与收费管理',
    createTime: '2026-11-06 18:20:45',
    status: '启用',
    permissions: ['车流数据', '安全数据'],
    boundUsers: []
  },
  {
    id: 'rol-10',
    name: '环境监测巡检员',
    desc: '空气质量温湿度传感器查看',
    createTime: '2026-11-06 17:10:10',
    status: '启用',
    permissions: ['环境数据', '巡检计划'],
    boundUsers: []
  },
  {
    id: 'rol-11',
    name: '访客门禁管理员',
    desc: '临时访客刷脸授权与通道门禁',
    createTime: '2026-11-06 15:05:22',
    status: '启用',
    permissions: ['人流数据', '安全数据'],
    boundUsers: []
  },
  {
    id: 'rol-12',
    name: '系统只读审计员',
    desc: '操作日志与告警记录只读导出',
    createTime: '2026-11-05 14:00:00',
    status: '停用',
    permissions: ['园区首页'],
    boundUsers: []
  },
];

/** 角色汇总：角色总数、启用/停用数与绑定用户总数由角色列表推导，增删角色或绑定用户后联动更新。 */
export function calcRoleSummary(roles: RoleRecord[]): RoleSummary {
  return {
    totalRoles: roles.length,
    enabledRoles: roles.filter((role) => role.status === '启用').length,
    disabledRoles: roles.filter((role) => role.status === '停用').length,
    totalBoundUsers: roles.reduce((sum, role) => sum + role.boundUsers.length, 0),
  };
}
