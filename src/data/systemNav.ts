import type { DeviceSubsystemNode, SystemMenuSection, SystemNavSummary } from '../types/ibms';

// 系统管理侧栏菜单：分组与子菜单集中配置，页面只按配置渲染
export const SYSTEM_MENU_SECTIONS: SystemMenuSection[] = [
  { title: '设备管理', icon: 'cpu', submenus: ['设备列表'] },
  { title: '地图管理', icon: 'map', submenus: ['地图编辑'] },
  { title: '告警管理', icon: 'shieldAlert', submenus: ['事件管理', '告警设置', '联动设置'] },
  { title: '人员配置', icon: 'users', submenus: ['部门管理', '人员列表'] },
  { title: '权限管理', icon: 'shieldCheck', submenus: ['角色管理'] },
];

// 设备列表左侧设备大类树：子系统与设备分类集中配置
export const DEVICE_SUBSYSTEM_TREE: DeviceSubsystemNode[] = [
  { subsystem: '视频监控', icon: 'video', categories: ['摄像头'] },
  { subsystem: '防盗告警', icon: 'shield', categories: ['红外探测器'] },
  { subsystem: '门禁系统', icon: 'doorClosed', categories: ['门禁闸机'] },
  { subsystem: '停车场系统', icon: 'car', categories: ['车牌抓拍机'] },
  { subsystem: '组合式空调', icon: 'wind', categories: ['空调风机'] },
  { subsystem: '智慧照明', icon: 'sun', categories: ['照明灯具'] },
  { subsystem: '环境监测', icon: 'thermometer', categories: ['温湿度传感器'] },
  { subsystem: '冷热源', icon: 'cpu', categories: ['冷水机组'] },
  { subsystem: '给排水', icon: 'droplets', categories: ['水泵'] },
  { subsystem: '变配电', icon: 'zap', categories: ['高压开关柜'] },
];

// 默认选中与默认展开状态由配置首项/全部分组推导，不再逐项写死
export const DEFAULT_SYSTEM_SECTION = SYSTEM_MENU_SECTIONS[0];
export const DEFAULT_DEVICE_CATEGORY = DEVICE_SUBSYSTEM_TREE[0].categories[0];

export function buildDefaultExpandedSections(): Record<string, boolean> {
  return Object.fromEntries(SYSTEM_MENU_SECTIONS.map((sec) => [sec.title, true]));
}

export function buildDefaultExpandedSubsystems(): Record<string, boolean> {
  return Object.fromEntries(DEVICE_SUBSYSTEM_TREE.map((sys) => [sys.subsystem, true]));
}

// 导航汇总：菜单分组/子菜单与设备子系统/分类数由配置推导
export function summarizeSystemNav(): SystemNavSummary {
  return {
    sectionCount: SYSTEM_MENU_SECTIONS.length,
    submenuCount: SYSTEM_MENU_SECTIONS.reduce((sum, sec) => sum + sec.submenus.length, 0),
    subsystemCount: DEVICE_SUBSYSTEM_TREE.length,
    categoryCount: DEVICE_SUBSYSTEM_TREE.reduce((sum, sys) => sum + sys.categories.length, 0),
  };
}
