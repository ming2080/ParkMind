/**
 * 顶部栏与告警处置弹窗配置：导航、标题、当前用户、健康/安全指数
 * 及处置可选状态集中维护，组件只负责渲染与交互状态。
 * 指数等级与告警角标由数据推导，不再在组件里写死。
 */
import type { AlarmHandleConfig, AlarmItem, AlarmLevel, AlarmLevelTone, HeaderConfig } from '../types/ibms';

export const HEADER_CONFIG: HeaderConfig = {
  title: '园区智能管控系统',
  alarmBellTitle: '实时火警告警中心（点击查看5级消防联动）',
  leftNav: [
    { module: 'dashboard', label: '园区首页' },
    { module: 'graphical-control', label: '图形化控制' },
    { module: 'automation', label: '设备自控' },
  ],
  rightNav: [
    { module: 'maintenance', label: '设备运维' },
    { module: 'alarms', label: '告警管理' },
    { module: 'system', label: '系统管理' },
  ],
  weekdayLabels: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
  refreshDelayMs: 700,
  userDisplayName: '管理员 (陈工)',
  userRoleLabel: '系统超级管理员 · EMP-2026',
  simulationLabel: '动态遥测波动',
  simulationOnLabel: '已开启',
  simulationOffLabel: '已暂停',
  refreshLabel: '刷新最新数据',
  enterFullscreenLabel: '全屏展示',
  exitFullscreenLabel: '退出全屏',
  logoutLabel: '退出登录',
  indices: [
    { id: 'health', label: '健康指数', value: 90 },
    { id: 'safety', label: '安全指数', value: 80 },
  ],
};

export const ALARM_HANDLE_CONFIG: AlarmHandleConfig = {
  title: '告警事件处置确认',
  selectableStatuses: ['未确认', '处理中', '已恢复'],
  statusOptions: [
    { status: '未确认', description: '告警尚未确认，仍在待处置队列中等待值班员认领。' },
    { status: '处理中', description: '已认领并正在现场排查，告警角标继续计入未恢复数。' },
    { status: '已恢复', description: '现场已恢复正常，提交后记录恢复时间并移出未恢复统计。' },
  ],
  statusLabel: '更新处理状态',
  locateLabel: '在图形组态中定位 >',
  convertTitle: '联动故障运维工单',
  convertDescription: '自动提取设备编号、位置及故障现象派发给对应机电维修班组',
  convertLabel: '一键转工单',
  quickRemarkLabel: '快捷结论（点击填入备注）',
  quickRemarks: [
    '现场排查正常，为瞬时波动误报，已观察无异常。',
    '已现场处置并恢复，持续观察运行状态。',
    '已转运维工单跟进，等待备件到场更换。',
  ],
  remarkLabel: '处置备注与排查结论',
  remarkPlaceholder: '请输入现场工程师排查结果、消警原因或后续跟踪计划...',
  cancelLabel: '取消',
  submitLabel: '提交处置结论',
  submittingLabel: '保存中...',
  submitDelayMs: 400,
};

/** 告警级别色调：紧急红、重要琥珀、次要与提示蓝，图标与徽标共用。 */
export const ALARM_LEVEL_TONES: Record<AlarmLevel, AlarmLevelTone> = {
  紧急: {
    iconClass: 'text-red-400',
    badgeClass: 'bg-red-500/20 text-red-300 border border-red-500/40',
  },
  重要: {
    iconClass: 'text-amber-400',
    badgeClass: 'bg-amber-500/20 text-amber-300 border border-amber-500/40',
  },
  次要: {
    iconClass: 'text-blue-400',
    badgeClass: 'bg-blue-500/20 text-blue-300 border border-blue-500/40',
  },
  提示: {
    iconClass: 'text-blue-400',
    badgeClass: 'bg-blue-500/20 text-blue-300 border border-blue-500/40',
  },
};

/** 指数等级：90 及以上为优，75 及以上为良，60 及以上为中，其余为差。 */
export function getHeaderIndexGrade(value: number): string {
  if (value >= 90) return '优';
  if (value >= 75) return '良';
  if (value >= 60) return '中';
  return '差';
}

/** 顶部告警角标：未恢复（未确认/处理中/已转工单）的告警数。 */
export function countActiveAlarms(alarms: AlarmItem[]): number {
  return alarms.filter((alarm) => alarm.status !== '已恢复').length;
}
