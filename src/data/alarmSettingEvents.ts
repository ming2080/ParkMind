/**
 * 系统管理-告警管理-告警设置数据：告警大类树、各告警的默认参数与监测事件、勾选汇总。
 * 演示数据与 SystemView 原内联记录口径一致，汇总数字均由数据算出。
 */
import type { AlarmCategoryGroup, AlarmSettingConfig, AlarmSettingEvent, AlarmSettingSummary } from '../types/ibms';

export const ALARM_CATEGORY_GROUPS: AlarmCategoryGroup[] = [
  { group: '安防告警', alarms: ['人员黑名单告警', '车辆黑名单告警', '入侵告警', '周界告警', '消防告警', '液位告警'] },
  { group: '设备告警', alarms: ['故障告警', '离线告警', '异常告警'] },
  { group: '环境告警', alarms: ['温度告警', '湿度告警', '水浸告警', '水污染告警', '大气污染告警', '空气质量告警'] },
  { group: '能耗告警', alarms: ['能耗超标告警'] },
  { group: '业务告警', alarms: ['摊位越界告警', '资产越界告警', '车位占用告警', '停车压力告警'] },
];

export const INITIAL_ALARM_SETTING_EVENTS: AlarmSettingEvent[] = [
  { id: 'ae-1', name: '视频监控人员黑名单', subsystem: '视频监控', deviceType: '安防摄像头', monitorVal: '告警值', desc: '抓拍到黑名单库中人员出没', selected: false },
  { id: 'ae-2', name: '门禁人员黑名单', subsystem: '门禁系统', deviceType: '门禁控制器', monitorVal: '告警值', desc: '黑名单人员刷卡尝试通行', selected: false },
  { id: 'ae-3', name: '周界红外对射报警', subsystem: '防盗告警', deviceType: '红外对射器', monitorVal: '阻断值', desc: '周界红外对射光束被遮挡', selected: false },
  { id: 'ae-4', name: '人脸抓拍比对告警', subsystem: '视频监控', deviceType: 'AI抓拍摄像机', monitorVal: '相似度', desc: '人脸比对相似度超过阈值', selected: false },
  { id: 'ae-5', name: '访客越权通行告警', subsystem: '门禁系统', deviceType: '门禁闸机', monitorVal: '通行状态', desc: '访客尝试进入非授权核心区域', selected: false },
  { id: 'ae-6', name: '出入口道闸强行抬杆', subsystem: '停车场系统', deviceType: '车牌抓拍机', monitorVal: '状态值', desc: '道闸未授权开杆触发报警', selected: false },
  { id: 'ae-7', name: '消防通道违停报警', subsystem: '停车场系统', deviceType: '违停抓相机', monitorVal: '停车时长', desc: '消防通道内车辆停留超过5分钟', selected: false },
  { id: 'ae-8', name: '夜间未授权滞留报警', subsystem: '视频监控', deviceType: '全景球机', monitorVal: '移动侦测', desc: '闭馆后办公区域检测到人员活动', selected: false },
  { id: 'ae-9', name: '高空抛物AI监测告警', subsystem: '视频监控', deviceType: '高空抛物相机', monitorVal: '轨迹异常', desc: '大楼外立面检测到抛物轨迹', selected: false },
  { id: 'ae-10', name: '重点区域防尾随告警', subsystem: '门禁系统', deviceType: '防尾随闸机', monitorVal: '人数统计', desc: '单次刷卡通过多人触发告警', selected: false },
];

/** 已预置参数的告警设置（切换告警时载入）；未预置的告警由 getAlarmSettingConfig 生成默认参数。 */
export const ALARM_SETTING_CONFIGS: Record<string, AlarmSettingConfig> = {
  '人员黑名单告警': { start: '9:00', end: '23:00', mode: '消息提示', desc: '请结合视频监控与门禁系统联动实时核查人员出入合规性', events: [
    { id: 'ae-1', name: '视频监控人员黑名单', subsystem: '视频监控', deviceType: '安防摄像头', monitorVal: '告警值', desc: '抓拍到黑名单库中人员出没', selected: false },
    { id: 'ae-2', name: '门禁人员黑名单', subsystem: '门禁系统', deviceType: '门禁控制器', monitorVal: '告警值', desc: '黑名单人员刷卡尝试通行', selected: false },
  ] },
  '车辆黑名单告警': { start: '0:00', end: '24:00', mode: '消息提示', desc: '车牌自动抓拍比对黑名单车辆并触发道闸拦截', events: [
    { id: 've-1', name: '东门车辆黑名单抓拍', subsystem: '停车场系统', deviceType: '车牌抓拍机', monitorVal: '车牌号比对', desc: '黑名单车辆尝试驶入园区', selected: false },
    { id: 've-2', name: '地库入口黑名单告警', subsystem: '停车场系统', deviceType: '抓拍一体机', monitorVal: '匹配度', desc: '地库入口识别到涉案车辆', selected: false },
  ] },
  '故障告警': { start: '0:00', end: '24:00', mode: '消息提示', desc: '监控机电设备运行状态，故障代码触发自动抢修派单', events: [
    { id: 'fe-1', name: '冷水机组压缩机故障', subsystem: '冷热源', deviceType: '冷水主机', monitorVal: '故障代码', desc: '压缩机排气温度过高过载跳闸', selected: false },
    { id: 'fe-2', name: '消防泵变频器过流', subsystem: '给排水', deviceType: '变频柜', monitorVal: '过流保护', desc: '消防水泵驱动器短路报警', selected: false },
    { id: 'fe-3', name: '高压开关柜SF6气压低', subsystem: '变配电', deviceType: '高压柜', monitorVal: '气压监测', desc: '10kV开关柜SF6微漏告警', selected: false },
  ] },
  '离线告警': { start: '0:00', end: '24:00', mode: '消息提示', desc: '实时监测物联网通信心跳，设备失联触发离线告警', events: [
    { id: 'ofe-1', name: '弱电间交换机离线', subsystem: '视频监控', deviceType: '核心交换机', monitorVal: '心跳丢包', desc: '设备连续丢包超过5分钟无响应', selected: false },
    { id: 'ofe-2', name: '物联网网关箱掉线', subsystem: '环境监测', deviceType: '网关通信箱', monitorVal: '离线状态', desc: '网关模块电源中断或光纤断开', selected: false },
  ] },
  '异常告警': { start: '0:00', end: '24:00', mode: '消息提示', desc: '基于预测性维护诊断设备运行偏离与健康度', events: [
    { id: 'abe-1', name: '循环泵轴承振动超标', subsystem: '冷热源', deviceType: '水泵', monitorVal: '振动速度', desc: '电机轴承磨损异响建议保养', selected: false },
    { id: 'abe-2', name: '变压器绕组温升偏高', subsystem: '变配电', deviceType: '干式变压器', monitorVal: '绕组温度', desc: '负荷偏高需注意散热', selected: false },
  ] },
  '温度告警': { start: '8:00', end: '20:00', mode: '消息提示', desc: '监控机房及办公区温湿度传感器超限预警', events: [
    { id: 'tme-1', name: '3F机房温度过高告警', subsystem: '环境监测', deviceType: '温湿度传感器', monitorVal: '环境温度', desc: '机房局部温度超过32°C上限', selected: false },
  ] },
  '能耗超标告警': { start: '0:00', end: '24:00', mode: '消息提示', desc: '对园区楼栋与分项计量电表进行能耗限额监测', events: [
    { id: 'ene-1', name: '地下车库照明能耗超标', subsystem: '智慧照明', deviceType: '智能电表', monitorVal: '实时功率', desc: 'B1照明回路用电量超出额定限额54%', selected: false },
  ] },
};

/** 取某告警的设置参数：有预置用预置（事件复制一份，避免勾选状态串扰），无预置生成默认参数与一条监测点。 */
export function getAlarmSettingConfig(alarmName: string): AlarmSettingConfig {
  const preset = ALARM_SETTING_CONFIGS[alarmName];
  if (preset) {
    return { ...preset, events: preset.events.map((event) => ({ ...event })) };
  }
  return {
    start: '9:00',
    end: '22:00',
    mode: '消息提示',
    desc: `请对 [${alarmName}] 设定监控规则与联动响应参数`,
    events: [
      { id: `gen-${Date.now()}-1`, name: `${alarmName}监测点01`, subsystem: '综合管理', deviceType: '智能终端', monitorVal: '告警阈值', desc: `${alarmName}触发条件检查`, selected: false },
    ],
  };
}

/** 由监测事件列表汇总统计：事件总数、已勾选数与涉及子系统数。 */
export function summarizeAlarmSettingEvents(events: AlarmSettingEvent[]): AlarmSettingSummary {
  return {
    total: events.length,
    selectedCount: events.filter((event) => event.selected).length,
    subsystemCount: new Set(events.map((event) => event.subsystem)).size,
  };
}
