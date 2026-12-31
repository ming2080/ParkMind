export type MainModule = 
  | 'dashboard'          // 数据看板
  | 'graphical-control'  // 图形化控制
  | 'automation'         // 设备自控
  | 'maintenance'        // 设备运维
  | 'alarms'             // 告警管理
  | 'system';            // 系统管理

export type SubsystemType = 
  | '视频监控'
  | '防盗告警'
  | '门禁系统'
  | '停车场系统'
  | '暖通空调'
  | '智慧照明'
  | '环境监测'
  | '冷热源'
  | '给排水'
  | '变配电'
  | '电梯系统'
  | '能耗计量'
  | '能耗'
  | '信息网络'
  | '智能照明'
  | '安防监控'
  | '消防安全'
  | '电梯监控';

export type AlarmLevel = '紧急' | '重要' | '次要' | '提示';
export type AlarmStatus = '未确认' | '处理中' | '已恢复' | '已转工单';

export interface AlarmItem {
  id: string;
  code: string;              // 告警编号 如 ALM-20261106-0042
  level: AlarmLevel;         // 告警级别
  subsystem: SubsystemType;  // 所属子系统
  deviceId: string;          // 设备ID
  deviceName: string;        // 设备名称
  deviceCode: string;        // 设备编码
  location: string;          // 告警位置
  content: string;           // 告警内容
  triggerTime: string;       // 产生时间
  status: AlarmStatus;       // 处理状态
  assignee?: string;         // 责任人
  workOrderId?: string;      // 关联工单号
  recoveryTime?: string;     // 恢复时间
  remark?: string;           // 处理备注
}

export type DeviceStatus = '运行' | '待机' | '停机' | '告警' | '离线';
export type ControlModeType = '自动' | '手动' | '远程锁定';

export interface DeviceTelemetry {
  temp?: number;             // 温度 ℃
  targetTemp?: number;       // 设定温度
  humidity?: number;         // 湿度 %
  pressure?: number;         // 压力 MPa
  frequency?: number;        // 频率 Hz
  valveOpening?: number;     // 阀门开度 %
  power?: number;            // 功率 kW
  voltage?: number;          // 电压 V
  current?: number;          // 电流 A
  liquidLevel?: number;      // 液位 m / %
  brightness?: number;       // 照度 Lux / 亮度 %
  currentFloor?: number;     // 电梯当前楼层
  direction?: 'up' | 'down' | 'idle'; // 电梯方向
  runHours?: number;         // 累计运行小时
  switchOn?: boolean;        // 开关状态
}

export interface DeviceItem {
  id: string;
  code: string;              // 设备编号 如 AHU-A1-0301
  name: string;              // 设备名称
  category: string;          // 设备类别
  subsystem: SubsystemType;  // 所属子系统
  building: string;          // 楼栋
  floor: string;             // 楼层
  location: string;          // 安装具体空间
  model: string;             // 规格型号
  manufacturer: string;      // 制造厂商
  installDate: string;       // 安装/启用日期
  status: DeviceStatus;      // 运行状态
  controlMode: ControlModeType; // 自控模式
  telemetry: DeviceTelemetry;// 遥测实时参数
  lastMaintenanceDate: string;// 上次维保
  nextMaintenanceDate: string;// 下次维保
  manager: string;           // 运维责任人
  position?: { x: number; y: number }; // 组态图坐标 (百分比 0-100)
}

export type WorkOrderType = '故障报修' | '告警派单' | '巡检异常' | '例行保养';
export type WorkOrderPriority = '特急' | '紧急' | '普通';
export type WorkOrderStatus = '待接单' | '处理中' | '待验收' | '已完成';

export interface WorkOrderItem {
  id: string;
  code: string;              // 工单编号 如 WO-20261106-003
  title: string;             // 工单标题
  type: WorkOrderType;       // 工单类型
  subsystem: SubsystemType;  // 所属系统
  deviceCode: string;        // 报修设备编号
  deviceName: string;        // 报修设备名称
  location: string;          // 发生位置
  priority: WorkOrderPriority;// 优先级
  reporter: string;          // 报修人员/系统
  reportTime: string;        // 派发时间
  assignee: string;          // 处理工程师
  status: WorkOrderStatus;   // 工单状态
  description: string;       // 故障描述
  resolution?: string;       // 处理反馈结果
  finishTime?: string;       // 完成时间
}

export interface InspectionTask {
  id: string;
  code: string;              // 任务编号
  name: string;              // 计划名称
  cycle: '每日巡检' | '每周例检' | '月度大检' | '专项安全巡检';
  routeName: string;         // 巡检路线
  totalPoints: number;       // 点位总数
  checkedPoints: number;     // 已巡点位
  abnormalPoints: number;    // 异常点位
  executor: string;          // 执行责任人
  status: '执行中' | '已完成' | '待执行' | '逾期';
  planDate: string;          // 计划日期
  completionRate: number;    // 完成率 %
}

export interface MaintenancePlan {
  id: string;
  code: string;              // 维保编号
  name: string;              // 保养计划名称
  deviceCategory: string;    // 设备类别
  subsystem: SubsystemType;  // 所属系统
  level: '一级保养' | '二级保养' | '专业大修';
  cycleDays: number;         // 周期天数
  lastDate: string;          // 上次保养日期
  nextDate: string;          // 下次保养日期
  executor: string;          // 维保单位/负责人
  status: '正常' | '待执行' | '临期提醒' | '逾期未保';
}

export interface OperationMode {
  id: string;
  code: string;
  name: string;              // 模式名称 如 夏季工作日制冷模式
  targetSubsystem: SubsystemType;
  description: string;
  activeTimeRange: string;   // 适用时间段 如 07:30 - 19:30
  scheduleType: string;      // 工作日/周末/全天
  isEnabled: boolean;        // 是否启用
  priority: number;
  activeDeviceCount: number; // 受控设备数
  updatedAt: string;
}

export interface ScheduleItem {
  id: string;
  name: string;              // 排程计划名称
  target: string;            // 受控目标
  subsystem: SubsystemType;
  daysOfWeek: string;        // 执行周期 如 周一至周五
  timeRange: string;         // 执行时间段
  action: string;            // 控制动作指令
  isEnabled: boolean;
  statusText: string;
  updatedAt: string;
}

export interface LinkageRule {
  id: string;
  name: string;              // 联动规则名称
  sourceSubsystem: SubsystemType;
  triggerCondition: string;  // 触发条件 IF
  targetSubsystem: SubsystemType;
  actionCommand: string;     // 联动执行 THEN
  targetDevices: string;     // 目标设备集
  isEnabled: boolean;
  priority: '高' | '中' | '低';
  triggerCount: number;      // 累计触发次数
  lastTriggeredTime: string; // 最近触发时间
}

export interface AuditLog {
  id: string;
  operator: string;          // 操作人员
  role: string;              // 角色
  actionType: string;        // 操作类型 (如: 远程启停, 模式切换, 参数修改, 告警确认, 工单指派)
  targetModule: string;      // 对应模块
  targetObject: string;      // 操作对象
  details: string;           // 详细记录
  ipAddress: string;         // 操作IP
  timestamp: string;         // 操作时间
  result: '成功' | '失败';
}

export interface UserAccount {
  id: string;
  username: string;
  realName: string;
  department: string;
  role: string;
  phone: string;
  status: '正常' | '禁用';
  lastLogin: string;
}

export interface SystemParam {
  id: string;
  category: string;
  paramKey: string;
  paramName: string;
  paramValue: string;
  defaultValue: string;
  description: string;
  updatedAt: string;
}

// 维保计划列表项（设备维保-维保计划页表格行）
export interface MaintenancePlanListItem {
  id: string;
  name: string;            // 计划名称
  type: '周期计划' | '临时计划' | '专项计划'; // 计划类型
  deviceType: string;      // 设备类型
  startDate: string;       // 计划开始执行日期 YYYY-MM-DD
  endDate: string;         // 计划结束执行日期 YYYY-MM-DD
  frequency: '日检' | '周检' | '月检' | '季检' | '半年检' | '年检' | '年保' | '季保' | '月保' | '周保' | '日保'; // 执行频率（列表用“检”，新增表单用“保”）
  status: '启用' | '停用'; // 状态
  creator: string;         // 创建人
}

// 维保计划查询条件
export interface MaintenancePlanQuery {
  name: string;      // 计划名称关键字（为空不过滤）
  type: string;      // 计划类型（为空不过滤）
  startDate: string; // 开始日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 开始日期上限 YYYY-MM-DD（为空不过滤）
}

// 维保计划统计
export interface MaintenancePlanSummary {
  total: number;        // 计划总数
  enabledCount: number; // 启用中的计划数
}

// 巡检计划列表项（设备巡检-巡检计划页表格行）
export interface InspectionPlanListItem {
  id: string;
  name: string;            // 计划名称
  type: '周期计划' | '临时计划' | '专项计划'; // 计划类型
  deviceType: string;      // 设备类型
  startDate: string;       // 计划开始执行日期 YYYY-MM-DD
  endDate: string;         // 计划结束执行日期 YYYY-MM-DD
  frequency: '日检' | '周检' | '月检' | '季检' | '半年检' | '年检'; // 执行频率
  status: '启用' | '停用'; // 状态
  creator: string;         // 创建人
}

// 巡检计划查询条件
export interface InspectionPlanQuery {
  name: string;      // 计划名称关键字（为空不过滤）
  type: string;      // 计划类型（为空不过滤）
  startDate: string; // 开始日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 开始日期上限 YYYY-MM-DD（为空不过滤）
}

// 巡检计划统计
export interface InspectionPlanSummary {
  total: number;        // 计划总数
  enabledCount: number; // 启用中的计划数
}

// 巡检记录列表项（设备巡检-巡检记录页表格行）
export interface InspectionRecordListItem {
  id: string;
  name: string;       // 计划名称
  deviceType: string; // 设备类型
  type: string;       // 巡检类型：日检 / 周检 / 月检 / 季检 / 半年检
  planTime: string;   // 计划巡检时间 YYYY-MM-DD HH:mm
  executor: string;   // 执行人
  inspectTime: string; // 实际巡检时间 YYYY-MM-DD HH:mm 或 YYYY-MM-DD
  status: '进行中' | '已完成'; // 巡检状态
}

// 巡检记录查询条件
export interface InspectionRecordQuery {
  executor: string;  // 执行人关键字（为空不过滤）
  startDate: string; // 计划巡检日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 计划巡检日期上限 YYYY-MM-DD（为空不过滤）
}

// 巡检记录统计（本月口径：以记录中最晚的计划巡检月份为准）
export interface InspectionRecordSummary {
  total: number;      // 本月任务总数
  completed: number;  // 本月已完成数
  inProgress: number; // 本月进行中数
}

// 维修工单列表项（设备运维-维修工单页表格行）
export interface RepairWorkOrderListItem {
  id: string;
  code: string;       // 工单号
  type: string;       // 工单类型：维修工单_设备类型
  reporter: string;   // 提单人
  company: string;    // 所属公司
  reportTime: string; // 提单时间 YYYY-MM-DD HH:mm:ss
  assignee: string;   // 接单人（未派单为 --）
  status: '待派单' | '处理中' | '已完成' | '挂单'; // 工单状态
}

// 维修工单查询条件
export interface RepairWorkOrderQuery {
  keyword: string;   // 提单人 / 工单号关键字（为空不过滤）
  status: string;    // 工单状态（全部不过滤）
  startDate: string; // 提单日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 提单日期上限 YYYY-MM-DD（为空不过滤）
}

// 维修工单统计
export interface RepairWorkOrderSummary {
  total: number;     // 报修总数
  pending: number;   // 待处理派单数
  completed: number; // 已闭环完成数
}

// 巡检工单列表项（工单管理-巡检工单页表格行）
export interface InspectionWorkOrderListItem {
  id: string;
  name?: string;      // 工单名称（个别演示数据带此字段）
  code: string;       // 工单号
  type: string;       // 工单类型：巡检工单_设备类型
  reporter: string;   // 提单人
  company: string;    // 所属公司
  reportTime: string; // 提单时间 YYYY-MM-DD HH:mm:ss
  assignee: string;   // 接单人（未派单为 --）
  status: '待派单' | '处理中' | '已完成' | '挂单'; // 工单状态
}

// 维保工单列表项（工单管理-维保工单页表格行）
export interface MaintenanceWorkOrderListItem {
  id: string;
  code: string;       // 工单号
  type: string;       // 工单类型：维保工单_设备类型
  reporter: string;   // 提单人
  company: string;    // 所属公司
  reportTime: string; // 提单时间 YYYY-MM-DD HH:mm:ss
  assignee: string;   // 接单人（未派单为 --）
  status: '待派单' | '处理中' | '已完成' | '挂单'; // 工单状态
}

// 巡检 / 维保工单查询条件
export interface OpsWorkOrderQuery {
  keyword: string;   // 提单人 / 工单号关键字（为空不过滤）
  status: string;    // 工单状态（全部不过滤）
  startDate: string; // 提单日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 提单日期上限 YYYY-MM-DD（为空不过滤）
}

// 巡检 / 维保工单统计
export interface OpsWorkOrderSummary {
  total: number;      // 任务总数
  pending: number;    // 待派单数
  inProgress: number; // 处理中数
  completed: number;  // 任务完成总数
}

// 工单配置页签
export type WorkOrderConfigTab = '维修工单' | '巡检工单' | '告警工单';

// 工单派单配置列表项（工单管理-工单配置页表格行）
export interface WorkOrderConfigItem {
  id: string;
  name?: string;         // 规则名称（个别演示数据带此字段）
  repairType: string;    // 报修类型 / 设备大类
  dispatchType: string;  // 派单类型：自动 / 手动
  assignee: string;      // 接单人
  timeLimit: string;     // 处理时限
  transferTime: string;  // 转单时间（手动派单为 --）
  updateTime: string;    // 更新时间 YYYY-MM-DD HH:mm
}

// 工单派单配置统计
export interface WorkOrderConfigSummary {
  total: number;          // 规则总数
  autoDispatch: number;   // 自动派单规则数
  manualDispatch: number; // 手动派单规则数
}

// 维保记录列表项（设备维保-维保记录页表格行）
export interface MaintenanceRecordListItem {
  id: string;
  name: string;       // 计划名称
  deviceType: string; // 设备类型
  type: string;       // 维保类型：月保 / 季保 / 半年保 / 年保
  planTime: string;   // 计划维保时间 YYYY-MM-DD HH:mm
  executor: string;   // 执行人
  inspectTime: string; // 实际维保时间 YYYY-MM-DD HH:mm 或 YYYY-MM-DD
  status: '进行中' | '已完成'; // 维保状态
}

// 维保记录查询条件
export interface MaintenanceRecordQuery {
  executor: string;  // 执行人关键字（为空不过滤）
  startDate: string; // 计划维保日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 计划维保日期上限 YYYY-MM-DD（为空不过滤）
}

// 维保记录统计（本月口径：以记录中最晚的计划维保月份为准）
export interface MaintenanceRecordSummary {
  total: number;      // 本月任务总数
  completed: number;  // 本月已完成数
  inProgress: number; // 本月进行中数
}

// 黑名单告警处理状态
export type BlacklistAlarmStatus = '未处理' | '已处理';

// 人员黑名单告警列表项（安防告警-人员黑名单告警页表格行）
export interface PersonnelBlacklistAlarm {
  id: string;
  code: string;          // 告警编号
  type: '人员黑名单告警'; // 告警类型
  deviceName: string;    // 设备名称
  location: string;      // 设备位置
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人脸抓拍图
}

// 车辆黑名单告警列表项（安防告警-车辆黑名单告警页表格行）
export interface VehicleBlacklistAlarm {
  id: string;
  code: string;          // 告警编号
  type: '车辆黑名单告警'; // 告警类型
  deviceName: string;    // 设备名称
  location: string;      // 设备位置
  plateNo: string;       // 车牌号码
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 车牌抓拍图
}

// 黑名单告警查询条件
export interface BlacklistAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  plateNo: string;   // 车牌关键字（仅车辆黑名单页使用，人员页留空）
}

// 黑名单告警统计
export interface BlacklistAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 入侵告警列表项（安防告警-入侵告警页表格行）
export interface IntrusionAlarm {
  id: string;
  code: string;          // 告警编号
  type: '入侵告警';      // 告警类型
  deviceName: string;    // 设备名称
  location: string;      // 设备位置
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人员抓拍图
}

// 入侵告警查询条件
export interface IntrusionAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 设备名称/编号/位置关键字（包含匹配，为空不过滤）
}

// 入侵告警统计
export interface IntrusionAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 周界告警列表项（安防告警-周界告警页表格行）
export interface PerimeterAlarm {
  id: string;
  code: string;          // 告警编号
  type: '周界告警';      // 告警类型
  deviceName: string;    // 设备名称
  location: string;      // 设备位置
  zone: string;          // 入侵区域
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人员抓拍图
}

// 周界告警查询条件
export interface PerimeterAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 设备名称/编号/区域关键字（包含匹配，为空不过滤）
}

// 周界告警统计
export interface PerimeterAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 温度异常告警列表项（环境告警-温度异常页表格行）
export interface TemperatureAlarm {
  id: string;
  code: string;          // 告警编号
  type: '温度异常告警';  // 告警类型
  deviceName: string;    // 设备名称
  location: string;      // 设备位置
  measuredValue: string; // 监测值
  threshold: string;     // 阈值
  anomalyItem: string;   // 异常项（高温/低温）
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人员抓拍图
}

// 温度异常告警查询条件
export interface TemperatureAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 设备名称/编号/位置/异常项关键字（包含匹配，为空不过滤）
}

// 温度异常告警统计
export interface TemperatureAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 湿度异常告警列表项（环境告警-湿度异常页表格行）
export interface HumidityAlarm {
  id: string;
  code: string;          // 告警编号
  type: '湿度异常告警';  // 告警类型
  deviceName: string;    // 设备名称
  location: string;      // 设备位置
  measuredValue: string; // 实时相对湿度
  threshold: string;     // 环境安全阈值
  anomalyItem: string;   // 异常项（高湿溢限/干燥缺湿）
  percentage: number;    // 相对湿度数值（用于条形比例）
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人员抓拍图
}

// 湿度异常告警查询条件
export interface HumidityAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 设备名称/编号/位置/异常项关键字（包含匹配，为空不过滤）
}

// 湿度异常告警统计
export interface HumidityAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 空气异常告警列表项（环境告警-空气异常页表格行）
export interface AirQualityAlarm {
  id: string;
  code: string;          // 告警编号
  type: '空气异常告警';  // 告警类型
  deviceName: string;    // 设备名称
  location: string;      // 设备位置
  indicator: string;     // 检测指标
  measuredValue: string; // 当前实测值
  threshold: string;     // 国标/安全阈值
  anomalyItem: string;   // 异常项（污染等级评估）
  standard: string;      // 执行标准
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人员抓拍图
}

// 空气异常告警查询条件
export interface AirQualityAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 设备名称/编号/位置/检测指标/异常项关键字（包含匹配，为空不过滤）
}

// 空气异常告警统计
export interface AirQualityAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 液位告警列表项（环境告警-液位告警页表格行）
export interface LiquidLevelAlarm {
  id: string;
  code: string;          // 告警编号
  type: '液位告警';      // 告警类型
  deviceName: string;    // 水池/水箱设备名称
  location: string;      // 设备位置
  measuredValue: string; // 实时监测水位
  safeThreshold: string; // 安全水位区间
  maxCapacity: string;   // 最大容量
  fillPercent: number;   // 水深填充比例
  anomalyState: string;  // 异常状态
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人员抓拍图
}

// 液位告警查询条件
export interface LiquidLevelAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 设备名称/编号/位置/异常状态关键字（包含匹配，为空不过滤）
}

// 液位告警统计
export interface LiquidLevelAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 压力告警列表项（环境告警-压力告警页表格行）
export interface PressureAlarm {
  id: string;
  code: string;          // 告警编号
  type: '压力告警';      // 告警类型
  deviceName: string;    // 管网/阀门设备名称
  location: string;      // 设备位置
  pipePressure: string;  // 实时管道压力
  safeRange: string;     // 额定工作范围
  systemTag: string;     // 所属管线系统
  anomalyDetail: string; // 压差风险说明
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人员抓拍图
}

// 压力告警查询条件
export interface PressureAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 设备名称/编号/位置/管线系统/风险说明关键字（包含匹配，为空不过滤）
}

// 压力告警统计
export interface PressureAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 驾驶舱设备分类统计（核心感知设备分类分布卡片）
export interface DeviceCategoryStat {
  name: string;  // 设备分类名称
  count: number; // 该分类设备台数
  color: string; // 图例与玫瑰图配色
}

// 驾驶舱空间网格告警排行（空间网格告警多发区排行卡片）
export interface SpatialAlarmRanking {
  location: string; // 空间网格位置，如 T1-2F
  count: number;    // 该位置告警次数
}

// 组合式空调运行模式（设备自控-暖通空调-组合式空调模式管理卡片）
export interface AutomationMode {
  id: string;
  name: string;      // 模式名称
  isDefault: boolean; // 是否默认模式
  desc: string;      // 模式说明
}

// 组合式空调周期计划（设备自控-暖通空调-组合式空调周期计划表行）
export interface CyclePlan {
  id: string;
  name: string;      // 计划名称
  startTime: string; // 开始时间 YYYY-MM-DD HH:mm:ss
  endTime: string;   // 结束时间 YYYY-MM-DD HH:mm:ss
  checked: boolean;  // 是否勾选
}

// 周期计划查询条件
export interface CyclePlanQuery {
  keyword: string; // 计划名称关键字（包含匹配，为空不过滤）
}

// 周期计划统计
export interface CyclePlanSummary {
  total: number;   // 计划总数
  checked: number; // 已勾选数
  unchecked: number; // 未勾选数
}

// 系统管理-部门管理（人员配置-部门管理页行）
export interface Department {
  id: string;
  name: string;      // 部门名称
  manager: string;   // 负责人
  func: string;      // 部门功能
  phone: string;     // 联系电话
  count: number;     // 部门人数
  location: string;  // 办公地点
}

// 部门管理统计
export interface DepartmentSummary {
  totalDepartments: number; // 部门总数
  totalStaff: number;       // 部门总人数（各部门人数求和）
}

// 驾驶舱设备运行役龄（设备运行役龄与健康评估卡片）
export interface DeviceLifecycleStat {
  name: string;       // 设备分类名称
  years: number;      // 已运行年数
  months: number;     // 已运行月数（0–11）
  segments: number;   // 柱高段数（0–24，对应 8 年基准寿命）
  totalSegments: number; // 段数上限
  color: string;      // 柱体配色
}

// 驾驶舱设备役龄汇总
export interface DeviceLifecycleSummary {
  averageYears: number;  // 平均役龄年数
  averageMonths: number; // 平均役龄月数（0–11）
  averageShare: number;  // 平均役龄占设计寿命比例（0–1）
  health: string;        // 役龄评估：良好 / 关注
}

// 驾驶舱楼宇空间业态类型（全域楼宇空间业态类型结构分析卡片）
export interface SpaceTypeStat {
  name: string;  // 业态名称
  area: number;  // 该业态面积（m²）
  color: string; // 图例与圆环配色
  radius: number; // 同心圆环半径
}

// 图形化控制-室外景观照明回路节点
export interface LandscapeLightingNode {
  id: string;        // 回路编号
  name: string;      // 回路名称
  code: string;      // 设备编码
  typeId: string;    // 设备类型ID
  x: number;         // 园区平面图横坐标（%）
  y: number;         // 园区平面图纵坐标（%）
  faultAlarm: number; // 回路故障告警（0：正常）
  manualAuto: number; // 回路手自动状态（0：自动）
  defaultState: '开' | '关'; // 回路默认启停状态
}

// 图形化控制-室外泛光照明回路节点
export interface FloodLightingNode {
  id: string;        // 回路编号
  name: string;      // 回路名称
  code: string;      // 设备编码
  typeId: string;    // 设备类型ID
  x: number;         // 园区平面图横坐标（%）
  y: number;         // 园区平面图纵坐标（%）
  defaultBmsMode: number;    // 默认 BA/BMS 模式（0：BA）
  defaultNightStatus: number; // 默认夜景照明状态（0：关）
  desc: string;      // 泛光位置描述
}

// 室外照明汇总：景观回路总数/已开启/已关闭与泛光回路总数
export interface OutdoorLightingSummary {
  landscapeTotal: number; // 景观照明回路总数
  landscapeOn: number;    // 景观照明已开启回路数
  landscapeOff: number;   // 景观照明已关闭回路数
  floodTotal: number;     // 泛光照明回路总数
}

// 系统管理-权限管理-角色绑定用户
export interface RoleUserItem {
  id: string;      // 用户编号
  name: string;    // 用户姓名
  account: string; // 登录账号
  dept: string;    // 所属部门
}

// 系统管理-权限管理-角色记录
export interface RoleRecord {
  id: string;                    // 角色编号
  name: string;                  // 角色名称
  desc: string;                  // 角色说明
  createTime: string;            // 创建时间
  status: '启用' | '停用';       // 角色状态
  permissions: string[];         // 已授权功能点
  boundUsers: RoleUserItem[];    // 绑定用户
}

// 系统管理-人员配置-人员档案
export interface StaffRecord {
  id: string;                          // 人员编号
  name: string;                        // 人员姓名
  avatar: string;                      // 人脸图像
  dept: string;                        // 所属部门
  gender: '男' | '女';                 // 性别
  idCard: string;                      // 身份证号
  phone: string;                       // 手机号码
  status: '在职' | '离职';             // 在职状态
  enablePhoneLogin: '启用' | '禁止';   // 手机登录
  password?: string;                   // 登录密码
}

// 人员汇总：人员总数、在职/离职数、男女数与手机登录启用数
export interface StaffSummary {
  totalStaff: number;        // 人员总数
  activeStaff: number;       // 在职人数
  resignedStaff: number;     // 离职人数
  maleStaff: number;         // 男性人数
  femaleStaff: number;       // 女性人数
  phoneLoginEnabled: number; // 手机登录启用人数
}

// 角色汇总：角色总数、启用/停用数与绑定用户总数
export interface RoleSummary {
  totalRoles: number;      // 角色总数
  enabledRoles: number;    // 启用角色数
  disabledRoles: number;   // 停用角色数
  totalBoundUsers: number; // 绑定用户总数
}

// 故障告警列表项（设备告警-故障告警页表格行）
export interface FaultAlarm {
  id: string;
  code: string;          // 告警编号
  type: '故障告警';      // 告警类型
  deviceName: string;    // 故障设备
  location: string;      // 具体安装位置
  faultCode: string;     // 故障代码
  faultDesc: string;     // 故障描述说明
  impactLevel: string;   // 影响严重级别
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人员抓拍图
}

// 故障告警查询条件
export interface FaultAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 故障设备/编号/位置/故障代码/描述/影响级别关键字（包含匹配，为空不过滤）
}

// 故障告警统计
export interface FaultAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 离线告警列表项（设备告警-离线告警页表格行）
export interface OfflineAlarm {
  id: string;
  code: string;          // 告警编号
  type: '离线告警';      // 告警类型
  deviceName: string;    // 离线设备
  location: string;      // 具体位置
  ipAddress: string;     // 通讯协议/IP
  duration: string;      // 离线时长
  cause: string;         // 失联原因初判
  triggerTime: string;   // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;      // 人员抓拍图
}

// 离线告警查询条件
export interface OfflineAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 离线设备/编号/位置/通讯协议/IP/失联原因关键字（包含匹配，为空不过滤）
}

// 离线告警统计
export interface OfflineAlarmSummary {
  total: number;         // 告警总数
  handledCount: number;  // 已处理数
  unhandledCount: number; // 未处理数
}

// 异常告警列表项（设备告警-异常告警页表格行）
export interface AbnormalAlarm {
  id: string;
  code: string;              // 告警编号
  type: '异常告警';          // 告警类型
  deviceName: string;        // 预警设备
  location: string;          // 具体位置
  paramItem: string;         // 异常监测参数
  measuredDeviation: string; // 当前偏离度/实测
  healthScore: string;       // 设备健康度评估
  triggerTime: string;       // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;          // 人员抓拍图
}

// 异常告警查询条件
export interface AbnormalAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 预警设备/编号/位置/参数/偏离度/健康度关键字（包含匹配，为空不过滤）
  status: '全部' | BlacklistAlarmStatus; // 处理状态（全部不过滤）
}

// 异常告警统计
export interface AbnormalAlarmSummary {
  total: number;          // 告警总数
  handledCount: number;   // 已处理数
  unhandledCount: number; // 未处理数
  avgHealthScore: number; // 平均健康度百分比
}

// 能耗超标告警列表项（能耗告警-能耗超标页表格行）
export interface EnergyAlarm {
  id: string;
  code: string;              // 告警编号
  type: '能耗超标告警';      // 告警类型
  area: string;              // 监测区域/回路
  deviceName: string;        // 计量设备
  indicator: string;         // 监测指标
  realTimeEnergy: string;    // 实时能耗
  threshold: string;         // 额定限额
  deviationPercent: string;  // 超标偏离率
  triggerTime: string;       // 告警时间 YYYY-MM-DD HH:mm
  status: BlacklistAlarmStatus; // 处理状态
  snapshot: string;          // 人员抓拍图
}

// 能耗超标告警查询条件
export interface EnergyAlarmQuery {
  startDate: string; // 触发日期下限 YYYY-MM-DD（为空不过滤）
  endDate: string;   // 触发日期上限 YYYY-MM-DD（为空不过滤）
  keyword: string;   // 监测区域/计量设备/编号/指标/偏离率关键字（包含匹配，为空不过滤）
  status: '全部' | BlacklistAlarmStatus; // 处理状态（全部不过滤）
}

// 能耗超标告警统计
export interface EnergyAlarmSummary {
  total: number;               // 告警总数
  handledCount: number;        // 已处理数
  unhandledCount: number;      // 未处理数
  avgDeviationPercent: number; // 平均超标偏离率百分比
}

// 供应商列表项（供应商管理-供应商列表页表格行）
export interface Supplier {
  id: string;
  deviceType: string;    // 设备类型
  name: string;          // 供应商名称
  servicePhone: string;  // 售后服务电话
  repairPerson: string;  // 维修人员
  repairPhone: string;   // 维修人员电话
  engineer: string;      // 工程师
  engineerPhone: string; // 工程师电话
  salesManager: string;  // 销售经理
  salesPhone: string;    // 销售经理电话
  updateTime: string;    // 更新时间 YYYY-MM-DD HH:mm
}

// 供应商查询条件
export interface SupplierQuery {
  deviceType: string;  // 设备类型（「全部」或为空时不过滤）
  nameKeyword: string; // 供应商名称关键字（包含匹配，为空不过滤）
}

// 供应商统计
export interface SupplierSummary {
  total: number;           // 供应商总数
  deviceTypeCount: number; // 覆盖的设备类型总数
}

// 登录页页脚徽章
export interface LoginFooterBadge {
  id: string;
  label: string; // 徽章文案
}

// 登录页右侧能力卡片
export interface LoginFeatureCard {
  id: string;
  title: string;       // 卡片标题
  description: string; // 卡片说明
}

// 登录页配置（品牌文案、默认账号、校验口径与右侧展示内容）
export interface LoginConfig {
  systemName: string;
  systemNameEn: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  loginTabLabel: string;
  defaultUsername: string;
  defaultPassword: string;
  validUsername: string;   // 唯一允许登录的账号
  validPassword: string;   // 唯一允许登录的密码
  defaultRememberMe: boolean;
  loginDelayMs: number;    // 登录加载时长（毫秒）
  usernameLabel: string;
  usernamePlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  rememberLabel: string;
  forgotLabel: string;
  submitLabel: string;
  loadingLabel: string;
  emptyUsernameMessage: string;
  emptyPasswordMessage: string;
  invalidCredentialsMessage: string;
  footerBadges: LoginFooterBadge[];
  copyright: string;
  heroImageSrc: string;
  heroImageAlt: string;
  heroFallbackSrc: string;
  telemetryStatusLabel: string;
  deviceOnlineRateLabel: string;
  deviceOnlineRate: string;
  heroBadge: string;
  heroTitle: string;
  heroDescription: string;
  featureCards: LoginFeatureCard[];
  forgotTitle: string;
  forgotDescription: string;
  serviceHotlineLabel: string;
  serviceHotline: string;
  forgotConfirmLabel: string;
}

// 顶部导航项（左右两组，module 与 MainModule 对应）
export interface HeaderNavItem {
  module: MainModule;
  label: string;
}

// 顶部健康/安全指数（grade 由分值按阈值推导，不再写死）
export interface HeaderIndex {
  id: string;
  label: string;
  value: number; // 0-100
}

// 顶部栏配置（标题、导航、当前用户与指数）
export interface HeaderConfig {
  title: string;
  alarmBellTitle: string;
  leftNav: HeaderNavItem[];
  rightNav: HeaderNavItem[];
  weekdayLabels: string[]; // 周日到周六
  refreshDelayMs: number;
  userDisplayName: string;
  userRoleLabel: string;
  simulationLabel: string;
  simulationOnLabel: string;
  simulationOffLabel: string;
  refreshLabel: string;
  enterFullscreenLabel: string;
  exitFullscreenLabel: string;
  logoutLabel: string;
  indices: HeaderIndex[];
}

// 表单字段配置（派单/告警处置/登录共用：标签、占位与必填口径）
export interface FormFieldConfig {
  id: string;
  label: string;
  placeholder?: string;
  required?: boolean;
}

// 表单填写进度汇总（由字段配置与当前值推导，不写死计数）
export interface FormProgressSummary {
  total: number;
  filled: number;
  requiredTotal: number;
  requiredFilled: number;
  missingRequiredLabels: string[];
  percent: number; // 已填占比 0-100
  requiredComplete: boolean;
}

// 告警处置可选状态（附状态说明，选中时在弹窗内联动展示）
export interface AlarmStatusOption {
  status: AlarmStatus;
  description: string;
}

// 告警处置弹窗配置（可选状态、快捷备注与提交文案）
export interface AlarmHandleConfig {
  title: string;
  selectableStatuses: AlarmStatus[];
  statusOptions: AlarmStatusOption[];
  statusLabel: string;
  locateLabel: string;
  convertTitle: string;
  convertDescription: string;
  convertLabel: string;
  quickRemarkLabel: string;
  quickRemarks: string[]; // 快捷处置结论，点击填入备注
  remarkLabel: string;
  remarkPlaceholder: string;
  cancelLabel: string;
  submitLabel: string;
  submittingLabel: string;
  submitDelayMs: number;
}

// 告警级别色调（处置弹窗图标与级别徽标共用同一映射）
export interface AlarmLevelTone {
  iconClass: string;
  badgeClass: string;
}

// 遥测波动模拟参数（定时波动与手动刷新共用幅度口径）
export interface TelemetrySimulationConfig {
  intervalMs: number;          // 定时波动间隔
  skippedStatuses: DeviceStatus[]; // 不参与波动的设备状态
  tempAmplitude: number;       // 温度单次波动幅度 ℃
  pressureAmplitude: number;   // 压力单次波动幅度 MPa
  pressureFloor: number;       // 压力下限 MPa
  powerAmplitude: number;      // 功率单次波动幅度 kW
  powerFloor: number;          // 功率下限 kW
  refreshTempAmplitude: number;  // 手动刷新温度波动幅度 ℃
  refreshPowerAmplitude: number; // 手动刷新功率波动幅度 kW
}

// 审计日志操作人（应用内各动作统一记账口径）
export interface AuditActorConfig {
  operator: string;
  role: string;
  ipAddress: string;
  result: AuditLog['result'];
}

// 应用运行时配置（默认模块、遥测模拟、审计与告警转工单映射）
export interface AppRuntimeConfig {
  defaultModule: MainModule;   // 登录后与火警定位默认进入的模块
  telemetry: TelemetrySimulationConfig;
  auditActor: AuditActorConfig;
  alarmWorkOrderPriority: Record<AlarmLevel, WorkOrderPriority>; // 告警级别转工单优先级
  defaultAlarmAssignee: string;  // 告警未指定责任人时的默认派单人
  deviceAlarmPriority: WorkOrderPriority;  // 告警状态设备报修优先级
  deviceNormalPriority: WorkOrderPriority; // 非告警状态设备报修优先级
  batchConfirmStatus: AlarmStatus; // 批量确认后告警状态
  batchConfirmRemark: string;      // 批量确认备注
}

// 工单优先级色调（弹窗按色调映射按钮样式）
export type WorkOrderPriorityTone = 'danger' | 'warning' | 'primary';

// 派发工单弹窗优先级选项
export interface WorkOrderPriorityOption {
  priority: WorkOrderPriority;
  tone: WorkOrderPriorityTone;
}

// 派发工单弹窗所属系统选项（切换系统时自动匹配推荐责任工程师）
export interface WorkOrderSubsystemOption {
  subsystem: SubsystemType;
  recommendedAssignee: string; // 该系统推荐的责任工程师 / 班组
}

// 派发工单弹窗默认值与校验文案
export interface WorkOrderFormDefaults {
  subsystem: SubsystemType;
  type: WorkOrderType;
  priority: WorkOrderPriority;
  location: string;
  fallbackDeviceCode: string;    // 未填设备编号时的兜底编号
  reporter: string;
  status: WorkOrderStatus;
  fallbackDescription: string;   // 未填故障描述时的兜底文案
  titleRequiredMessage: string;
  deviceNameRequiredMessage: string;
}

// 室内照明回路（设备自控-智慧照明-室内照明）
export interface IndoorLight {
  id: string;
  name: string;
  brightness: number; // 0-100
  power: boolean;
  mode: string; // 控制模式：自动/定时/手动/常亮/光控/雷达感应等
}

// 室内照明回路汇总（由回路列表推导）
export interface IndoorLightSummary {
  total: number;
  poweredOn: number;
  avgBrightness: number; // 已开启回路平均亮度
}

// 室内照明回路筛选条件（关键字匹配名称/模式，power 为全部/已开启/已关闭）
export interface IndoorLightFilter {
  keyword?: string;
  mode?: string;
  power?: '全部' | '已开启' | '已关闭';
}

// 驾驶舱数字孪生楼宇热点状态
export type BuildingHotspotStatus = 'normal' | 'warning';

// 驾驶舱数字孪生楼宇热点（位置为画布百分比坐标）
export interface BuildingHotspot {
  id: string;
  name: string;
  x: string;
  y: string;
  status: BuildingHotspotStatus;
  load: string;
  temp: string;
  devices: number;
  subsystem: string;
}

// 楼宇热点汇总（由热点列表推导）
export interface BuildingHotspotSummary {
  total: number;
  normal: number;
  warning: number;
  totalDevices: number;
}

// 空间单元通行人气记录（名次由通行次数排序推导，不再写死）
export interface SpacePopularityRow {
  room: string;
  building: string;
  count: number;
}

// 核心出租空间去化（未出租面积与出租率由总面积、已出租面积推导）
export interface SpaceLease {
  totalArea: number;
  leasedArea: number;
}

// 设备远程控制滑杆范围（目标温度 / 阀门开度 / 调光亮度共用）
export interface DeviceControlRange {
  min: number;
  max: number;
  step: number;
  defaultValue: number; // 设备未上报该点位时的兜底设定值
  recommendedValue?: number; // 推荐值（滑杆下方标注）
  recommendedLabel?: string;
}

// 设备控制弹窗配置（模式选项、设定范围、文案与下发时序）
export interface DeviceControlConfig {
  controlModes: ControlModeType[];
  targetTempRange: DeviceControlRange;
  valveOpeningRange: DeviceControlRange;
  brightnessRange: DeviceControlRange;
  applyDelayMs: number;   // 模拟指令下发耗时
  successHoldMs: number;  // 成功提示停留时长
  permissionLabel: string;
  alarmWarning: string;
  successMessage: string;
  noChangeLabel: string;
  pendingChangeLabel: string;
}

// 设备控制草稿（弹窗内待下发的设定，与设备当前值比对推导变更）
export interface DeviceControlDraft {
  switchOn: boolean;
  controlMode: ControlModeType;
  targetTemp: number;
  valveOpening: number;
  brightness: number;
}

// 待下发变更汇总（由草稿与设备当前值逐项比对推导，不再写死）
export interface DeviceControlChangeSummary {
  count: number;
  items: string[]; // 逐项变更描述，如「目标温度 24.0℃ → 26.0℃」
}

// 设备遥测字段定义（弹窗遥测卡片由字段表驱动渲染）
export interface DeviceTelemetryField {
  id: 'temp' | 'pressure' | 'frequency' | 'power' | 'currentFloor' | 'runHours';
  label: string;
  unit: string;
  decimals: number; // 显示小数位
}

// 设备遥测读数（字段定义与设备遥测值合并后的展示行）
export interface DeviceTelemetryReading {
  id: DeviceTelemetryField['id'];
  label: string;
  unit: string;
  valueText: string;
}

// 图形化控制-门禁系统人行道闸控制模式
export type TurnstileMode = '关' | '开' | '常开';

// 图形化控制人行道闸节点（坐标为画布百分比，默认模式供初始状态推导）
export interface TurnstileNode {
  id: string;
  code: string;
  name: string;
  typeId: string;
  x: number;
  y: number;
  intrusion: number;
  onlineStatus: string;
  scannerStatus: number;
  defaultMode: TurnstileMode;
}

// 人行道闸汇总（由当前楼层节点与控制状态推导）
export interface TurnstileSummary {
  total: number;
  online: number;
  alwaysOpen: number;
  open: number;
  closed: number;
  intrusion: number;
}

// 图形化控制人脸门禁节点（坐标为画布百分比，默认开关供初始状态推导）
export interface FaceAccessNode {
  id: string;
  code: string;
  name: string;
  typeId: string;
  x: number;
  y: number;
  intrusion: number;
  onlineStatus: string;
  scannerStatus: number;
  defaultOpen: boolean;
}

// 人脸门禁汇总（由当前楼层节点与开关状态推导）
export interface FaceAccessSummary {
  total: number;
  online: number;
  open: number;
  closed: number;
  intrusion: number;
}

// 图形化控制-停车场闸机杆状态
export type ParkingArmState = '抬杆' | '落杆';

// 停车场单区车位统计
export interface ParkingZoneStats {
  total: number;
  free: number;
  occupied: number;
  locked: number;
}

// 停车场闸机节点（坐标为画布百分比，默认杆状态供初始状态推导）
export interface ParkingGateNode {
  id: string;
  name: string;
  code: string;
  typeId: string;
  x: number;
  y: number;
  alarmState: number;
  faultAlarm: number;
  defaultArmState: ParkingArmState;
}

// 停车场车位与闸机数据（总数由各区统计求和推导）
export interface ParkingSpaceData {
  totalSpaces: number;
  freeSpaces: number;
  occupiedSpaces: number;
  lockedSpaces: number;
  zones: { A: ParkingZoneStats; B: ParkingZoneStats; C: ParkingZoneStats };
  gateNodes: ParkingGateNode[];
}

// 停车场汇总（占用率与闸机杆状态数量由车位数据推导）
export interface ParkingSummary {
  occupancyRate: number; // 已占用占总车位百分比
  gateTotal: number;
  raised: number;
  lowered: number;
}

// 系统管理-事件管理事件规则（阈值条件触发告警的监测规则）
export interface SystemEventRule {
  id: string;
  name: string;
  subsystem: string;
  deviceType: string;
  monitorDev: string;
  valName: string;
  duration: string;
  condition: string;
  threshold: string;
  unit: string;
  status: '启用' | '停用';
}

// 事件规则汇总（总数、启停数与涉及子系统数由列表推导）
export interface SystemEventSummary {
  total: number;
  enabledCount: number;
  disabledCount: number;
  subsystemCount: number;
}

// 系统管理-告警设置左侧告警大类树分组
export interface AlarmCategoryGroup {
  group: string;
  alarms: string[];
}

// 告警设置监测事件（某告警下勾选参与监测的事件项）
export interface AlarmSettingEvent {
  id: string;
  name: string;
  subsystem: string;
  deviceType: string;
  monitorVal: string;
  desc: string;
  selected: boolean;
}

// 单个告警的设置参数（启用时段、通知方式、说明与监测事件）
export interface AlarmSettingConfig {
  start: string;
  end: string;
  mode: string;
  desc: string;
  events: AlarmSettingEvent[];
}

// 告警设置监测事件汇总（总数、已勾选数与涉及子系统数由列表推导）
export interface AlarmSettingSummary {
  total: number;
  selectedCount: number;
  subsystemCount: number;
}

// 系统管理-联动设置联动策略（事件触发后自动执行设备联动）
export interface LinkageConfig {
  id: string;
  name: string;
  subsystem: string;
  deviceType: string;
  monitorDev: string;
  alarmType: string;
  eventName: string;
  valName: string;
  duration: string;
  condition: string;
  threshold: string;
  unit: string;
  status: '启用' | '停用';
  isEnabled: boolean;
}

// 联动策略汇总（总数、启停数与涉及告警类型数由列表推导）
export interface LinkageSummary {
  total: number;
  enabledCount: number;
  disabledCount: number;
  alarmTypeCount: number;
}

// 设备自控侧栏导航分组（图标以键标识，页面映射为图标组件）
export interface AutomationNavCategory {
  id: string;
  name: string;
  icon: 'wind' | 'sun';
  defaultItem: string;
  items: string[];
}

// 设备自控侧栏汇总（分组数与三级菜单总数由配置推导）
export interface AutomationNavSummary {
  categoryCount: number;
  itemCount: number;
}

// 图形化控制-防盗告警节点（周界点位与入侵防区共用结构）
export interface GraphicalAlarmNode {
  id: string;
  code: string;
  name: string;
  typeId: string;
  x: number;
  y: number;
}

// 防区布防汇总（总数、已布防/已撤防数与布防覆盖率由节点与布防状态推导）
export interface DefenseZoneSummary {
  total: number;
  armedCount: number;
  disarmedCount: number;
  armRate: number; // 已布防占总数百分比（整数）
}

// 系统管理侧栏菜单分组（图标以键标识，页面映射为图标组件）
export interface SystemMenuSection {
  title: string;
  icon: 'cpu' | 'map' | 'shieldAlert' | 'users' | 'shieldCheck';
  submenus: string[];
}

// 系统管理-设备列表左侧设备大类树节点（图标以键标识）
export interface DeviceSubsystemNode {
  subsystem: string;
  icon: 'video' | 'shield' | 'doorClosed' | 'car' | 'wind' | 'sun' | 'thermometer' | 'cpu' | 'droplets' | 'zap';
  categories: string[];
}

// 系统管理导航汇总（菜单分组/子菜单与设备子系统/分类数由配置推导）
export interface SystemNavSummary {
  sectionCount: number;
  submenuCount: number;
  subsystemCount: number;
  categoryCount: number;
}

// 系统管理-设备列表单台设备
export interface SystemDevice {
  id: string;
  category: string;
  seq: number;
  code: string;
  name: string;
  building: string;
  floor: string;
  location: string;
  brand: string;
  ip: string;
  status: string;
}

// 当前分类设备汇总（总数、在线/离线/故障数与在线率由清单推导）
export interface SystemDeviceSummary {
  total: number;
  onlineCount: number;
  offlineCount: number;
  faultCount: number;
  onlineRate: number; // 在线占总数百分比（整数）
}
