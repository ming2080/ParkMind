/**
 * 派发运维维修工单表单：工单类型、所属系统、优先级、责任工程师
 * 与默认值集中维护，弹窗只负责渲染与交互状态。
 * 所属系统与责任工程师联动：每个系统有推荐工程师，切换系统时
 * 自动匹配；初始系统不在可选清单内时补一条，避免下拉无选中项。
 */
import type {
  FormFieldConfig,
  SubsystemType,
  WorkOrderFormDefaults,
  WorkOrderPriorityOption,
  WorkOrderSubsystemOption,
  WorkOrderType,
} from '../types/ibms';

export const WORK_ORDER_TYPES: WorkOrderType[] = [
  '故障报修',
  '告警派单',
  '巡检异常',
  '例行保养',
];

export const WORK_ORDER_SUBSYSTEM_OPTIONS: WorkOrderSubsystemOption[] = [
  { subsystem: '暖通空调', recommendedAssignee: '张海波 (暖通工程师)' },
  { subsystem: '给排水', recommendedAssignee: '刘建国 (给排水运维组)' },
  { subsystem: '变配电', recommendedAssignee: '王振华 (供配电工程师)' },
  { subsystem: '智能照明', recommendedAssignee: '孙立新 (机电综合维修)' },
  { subsystem: '安防监控', recommendedAssignee: '陈敏 (安防技术值班)' },
  { subsystem: '消防安全', recommendedAssignee: '李永强 (消防安全主管)' },
  { subsystem: '电梯监控', recommendedAssignee: '日立维保驻场组' },
];

export const WORK_ORDER_ASSIGNEES: string[] = [
  '张海波 (暖通工程师)',
  '李永强 (消防安全主管)',
  '王振华 (供配电工程师)',
  '刘建国 (给排水运维组)',
  '孙立新 (机电综合维修)',
  '陈敏 (安防技术值班)',
  '日立维保驻场组',
];

export const WORK_ORDER_PRIORITIES: WorkOrderPriorityOption[] = [
  { priority: '特急', tone: 'danger' },
  { priority: '紧急', tone: 'warning' },
  { priority: '普通', tone: 'primary' },
];

export const WORK_ORDER_FORM_DEFAULTS: WorkOrderFormDefaults = {
  subsystem: '暖通空调',
  type: '故障报修',
  priority: '普通',
  location: 'A座研发大楼 3层',
  fallbackDeviceCode: 'DEV-MANUAL-01',
  reporter: '陈工 (IBMS综合调度台)',
  status: '待接单',
  fallbackDescription: '设备巡检/用户报修异常，请现场工程师尽快核查处置。',
  titleRequiredMessage: '请填写工单标题',
  deviceNameRequiredMessage: '请填写报修设备名称',
};

/** 派单弹窗字段清单：标签、占位与必填口径集中维护，进度由此推导。 */
export const WORK_ORDER_FORM_FIELDS: FormFieldConfig[] = [
  { id: 'title', label: '工单标题', placeholder: '例如：A座3F冷水机组二通调节阀卡死故障检修', required: true },
  { id: 'type', label: '工单类型' },
  { id: 'subsystem', label: '所属系统' },
  { id: 'deviceCode', label: '报修设备编号', placeholder: '例如：AHU-A-0301' },
  { id: 'deviceName', label: '设备名称', placeholder: '例如：3F组合式空调处理机组', required: true },
  { id: 'location', label: '空间安装位置', placeholder: '例如：A座研发大楼 3层 东南空调机房' },
  { id: 'priority', label: '工单优先级' },
  { id: 'assignee', label: '指派责任工程师 / 班组' },
  { id: 'description', label: '故障具体现象与处置要求', placeholder: '请详细描述现场异常现象、已尝试的排查措施或需携带的备件...' },
];

export const WORK_ORDER_FORM_TEXT = {
  title: '派发运维维修工单',
  progressLabel: '填写进度',
  requiredLabel: '必填',
  missingPrefix: '还缺必填：',
  cancelLabel: '取消',
  submitLabel: '立即派发工单',
};

/** 某所属系统的推荐责任工程师；不在清单内时回退到默认系统的推荐人。 */
export function getRecommendedAssignee(subsystem: SubsystemType): string {
  const option = WORK_ORDER_SUBSYSTEM_OPTIONS.find(
    (item) => item.subsystem === subsystem,
  );
  if (option) return option.recommendedAssignee;
  const fallback = WORK_ORDER_SUBSYSTEM_OPTIONS.find(
    (item) => item.subsystem === WORK_ORDER_FORM_DEFAULTS.subsystem,
  );
  return fallback ? fallback.recommendedAssignee : WORK_ORDER_ASSIGNEES[0];
}

/**
 * 所属系统下拉选项：初始系统（如由设备带入的冷热源）不在清单内时
 * 补在最前面，推荐人沿用当前指派人，保证下拉有选中项且不改原系统。
 */
export function getWorkOrderSubsystemOptions(
  current: SubsystemType,
  currentAssignee: string,
): WorkOrderSubsystemOption[] {
  if (WORK_ORDER_SUBSYSTEM_OPTIONS.some((item) => item.subsystem === current)) {
    return WORK_ORDER_SUBSYSTEM_OPTIONS;
  }
  return [
    { subsystem: current, recommendedAssignee: currentAssignee },
    ...WORK_ORDER_SUBSYSTEM_OPTIONS,
  ];
}
