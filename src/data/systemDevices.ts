import type { SystemDevice, SystemDeviceSummary } from '../types/ibms';

// 系统管理-设备列表初始设备清单（每个分类 10 条），页面只按数据渲染与增删改
export const INITIAL_SYSTEM_DEVICES: SystemDevice[] = [
  // 摄像头 (10条)
  { id: 'cam-1', category: '摄像头', seq: 1, code: 'fh12jfaj1312345', name: '大厅摄像头001', building: 'T1', floor: '1F', location: '东南角', brand: '华为NO01', ip: '116.1.0.123', status: '在线' },
  { id: 'cam-2', category: '摄像头', seq: 2, code: 'fh12jfaj1312346', name: '大厅摄像头002', building: 'T2', floor: '1F', location: '西北角', brand: '华为NO01', ip: '116.1.0.124', status: '在线' },
  { id: 'cam-3', category: '摄像头', seq: 3, code: 'fh12jfaj1312347', name: '电梯口枪机摄像头', building: 'T1', floor: '2F', location: '电梯厅正门', brand: '海康威视DS-2CD', ip: '116.1.0.125', status: '在线' },
  { id: 'cam-4', category: '摄像头', seq: 4, code: 'fh12jfaj1312348', name: '周界西侧红外枪机', building: 'T3', floor: '1F', location: '西侧围墙', brand: '大华DH-IPC', ip: '116.1.0.126', status: '离线' },
  { id: 'cam-5', category: '摄像头', seq: 5, code: 'fh12jfaj1312349', name: '地库主通道球机', building: 'B1', floor: 'B1', location: 'A区主干道', brand: '海康威视DS-2DE', ip: '116.1.0.127', status: '在线' },
  { id: 'cam-6', category: '摄像头', seq: 6, code: 'fh12jfaj1312350', name: '顶楼平台监控枪机', building: 'T1', floor: '3F', location: '顶楼天台', brand: '华为NO02', ip: '116.1.0.128', status: '在线' },
  { id: 'cam-7', category: '摄像头', seq: 7, code: 'fh12jfaj1312351', name: '中控室室内半球机', building: 'T2', floor: '2F', location: '中控大厅', brand: '海康威视DS-2CD', ip: '116.1.0.129', status: '在线' },
  { id: 'cam-8', category: '摄像头', seq: 8, code: 'fh12jfaj1312352', name: '南门岗卡口抓拍枪机', building: 'T1', floor: '1F', location: '南门出口', brand: '宇视科技HIC', ip: '116.1.0.130', status: '在线' },
  { id: 'cam-9', category: '摄像头', seq: 9, code: 'fh12jfaj1312353', name: '东侧巡逻路线全景球机', building: 'T3', floor: '1F', location: '东侧主道', brand: '大华DH-IPC', ip: '116.1.0.131', status: '故障' },
  { id: 'cam-10', category: '摄像头', seq: 10, code: 'fh12jfaj1312354', name: '数据中心核心区高清半球', building: 'T2', floor: '3F', location: '3F机房', brand: '华为NO01', ip: '116.1.0.132', status: '在线' },

  // 红外探测器 (10条)
  { id: 'ir-1', category: '红外探测器', seq: 1, code: 'IR-DET-001', name: '周界东侧红外对射01', building: 'T1', floor: '1F', location: '东墙10米处', brand: '博世ISC-BD', ip: '192.168.12.10', status: '在线' },
  { id: 'ir-2', category: '红外探测器', seq: 2, code: 'IR-DET-002', name: '周界东侧红外对射02', building: 'T1', floor: '1F', location: '东墙30米处', brand: '博世ISC-BD', ip: '192.168.12.11', status: '在线' },
  { id: 'ir-3', category: '红外探测器', seq: 3, code: 'IR-DET-003', name: '研发楼一楼红外幕帘', building: 'T2', floor: '1F', location: '一楼落地窗', brand: '霍尼韦尔IS30', ip: '192.168.12.12', status: '在线' },
  { id: 'ir-4', category: '红外探测器', seq: 4, code: 'IR-DET-004', name: '机房防盗双鉴探测器', building: 'T1', floor: '3F', location: '3F机房通道', brand: '博世ISC-BD', ip: '192.168.12.13', status: '故障' },
  { id: 'ir-5', category: '红外探测器', seq: 5, code: 'IR-DET-005', name: '财务室被动红外探测器', building: 'T2', floor: '2F', location: '财务保险库', brand: '霍尼韦尔IS30', ip: '192.168.12.14', status: '在线' },
  { id: 'ir-6', category: '红外探测器', seq: 6, code: 'IR-DET-006', name: '档案室吸顶双鉴探头', building: 'T3', floor: '2F', location: '档案室中央', brand: '艾礼富ALE', ip: '192.168.12.15', status: '在线' },
  { id: 'ir-7', category: '红外探测器', seq: 7, code: 'IR-DET-007', name: '变电所门口激光微波对射', building: 'B1', floor: 'B1', location: '变电所门', brand: '博世ISC-BD', ip: '192.168.12.16', status: '在线' },
  { id: 'ir-8', category: '红外探测器', seq: 8, code: 'IR-DET-008', name: '西侧围墙防入侵微波探头', building: 'T3', floor: '1F', location: '西侧栅栏', brand: '艾礼富ALE', ip: '192.168.12.17', status: '离线' },
  { id: 'ir-9', category: '红外探测器', seq: 9, code: 'IR-DET-009', name: '数据中心防盗门磁探头', building: 'T2', floor: '3F', location: '数据中心门', brand: '霍尼韦尔IS30', ip: '192.168.12.18', status: '在线' },
  { id: 'ir-10', category: '红外探测器', seq: 10, code: 'IR-DET-010', name: '行政楼防盗报警主机点', building: 'T1', floor: '2F', location: '行政控制箱', brand: '博世ISC-BD', ip: '192.168.12.19', status: '在线' },

  // 门禁闸机 (10条)
  { id: 'acc-1', category: '门禁闸机', seq: 1, code: 'ACC-GATE-001', name: 'T1主入口人脸识别速通门01', building: 'T1', floor: '1F', location: '大堂东道闸', brand: '捷顺JST-01', ip: '192.168.14.21', status: '在线' },
  { id: 'acc-2', category: '门禁闸机', seq: 2, code: 'ACC-GATE-002', name: 'T1主入口人脸识别速通门02', building: 'T1', floor: '1F', location: '大堂西道闸', brand: '捷顺JST-01', ip: '192.168.14.22', status: '在线' },
  { id: 'acc-3', category: '门禁闸机', seq: 3, code: 'ACC-GATE-003', name: 'T2研发大楼VIP考勤闸机', building: 'T2', floor: '1F', location: '研发楼大堂', brand: '海康威视DS-K', ip: '192.168.14.23', status: '在线' },
  { id: 'acc-4', category: '门禁闸机', seq: 4, code: 'ACC-GATE-004', name: 'B1地库员工通行单向转闸', building: 'B1', floor: 'B1', location: '电梯厅旁', brand: '捷顺JST-01', ip: '192.168.14.24', status: '在线' },
  { id: 'acc-5', category: '门禁闸机', seq: 5, code: 'ACC-GATE-005', name: '3F机房指纹掌静脉双门互锁', building: 'T1', floor: '3F', location: '机房前室', brand: '达实智能DS', ip: '192.168.14.25', status: '在线' },
  { id: 'acc-6', category: '门禁闸机', seq: 6, code: 'ACC-GATE-006', name: 'T3后勤楼员工考勤卡机', building: 'T3', floor: '1F', location: '后勤东门', brand: '捷顺JST-01', ip: '192.168.14.26', status: '在线' },
  { id: 'acc-7', category: '门禁闸机', seq: 7, code: 'ACC-GATE-007', name: '行政大楼VIP刷卡控制器', building: 'T2', floor: '2F', location: '行政通道', brand: '海康威视DS-K', ip: '192.168.14.27', status: '离线' },
  { id: 'acc-8', category: '门禁闸机', seq: 8, code: 'ACC-GATE-008', name: '数据中心安全防尾随闸机', building: 'T2', floor: '3F', location: '机房主门', brand: '达实智能DS', ip: '192.168.14.28', status: '在线' },
  { id: 'acc-9', category: '门禁闸机', seq: 9, code: 'ACC-GATE-009', name: 'T1-2F研发部智能门禁控制器', building: 'T1', floor: '2F', location: '2F正门', brand: '捷顺JST-01', ip: '192.168.14.29', status: '故障' },
  { id: 'acc-10', category: '门禁闸机', seq: 10, code: 'ACC-GATE-010', name: '消防安全通道紧急电磁门禁', building: 'T3', floor: '3F', location: '东安全梯', brand: '达实智能DS', ip: '192.168.14.30', status: '在线' },

  // 车牌抓拍机 (10条)
  { id: 'pr-1', category: '车牌抓拍机', seq: 1, code: 'PR-CAM-001', name: '东门出口高精抓拍一体机', building: 'T1', floor: '1F', location: '东门车道01', brand: '臻识科技ZCP', ip: '192.168.16.101', status: '在线' },
  { id: 'pr-2', category: '车牌抓拍机', seq: 2, code: 'PR-CAM-002', name: '东门入口高精抓拍一体机', building: 'T1', floor: '1F', location: '东门车道02', brand: '臻识科技ZCP', ip: '192.168.16.102', status: '在线' },
  { id: 'pr-3', category: '车牌抓拍机', seq: 3, code: 'PR-CAM-003', name: '西门车牌识别自动档杆机', building: 'T3', floor: '1F', location: '西门入口', brand: '捷顺JST-PR', ip: '192.168.16.103', status: '在线' },
  { id: 'pr-4', category: '车牌抓拍机', seq: 4, code: 'PR-CAM-004', name: '地库B1层车位引导摄像头01', building: 'B1', floor: 'B1', location: 'B1-A区通道', brand: '海康威视DS-TC', ip: '192.168.16.104', status: '在线' },
  { id: 'pr-5', category: '车牌抓拍机', seq: 5, code: 'PR-CAM-005', name: '地库B1层车位引导摄像头02', building: 'B1', floor: 'B1', location: 'B1-B区通道', brand: '海康威视DS-TC', ip: '192.168.16.106', status: '在线' },
  { id: 'pr-6', category: '车牌抓拍机', seq: 6, code: 'PR-CAM-006', name: '地下B2层新能源充电车位抓拍', building: 'B1', floor: 'B1', location: 'B2-E充电区', brand: '臻识科技ZCP', ip: '192.168.16.107', status: '离线' },
  { id: 'pr-7', category: '车牌抓拍机', seq: 7, code: 'PR-CAM-007', name: '货运通道雷达测速识别相机', building: 'T3', floor: '1F', location: '后勤卸货区', brand: '大华DH-ITC', ip: '192.168.16.108', status: '在线' },
  { id: 'pr-8', category: '车牌抓拍机', seq: 8, code: 'PR-CAM-008', name: 'VIP专享通道反向寻车相机', building: 'B1', floor: 'B1', location: 'B1-VIP区域', brand: '捷顺JST-PR', ip: '192.168.16.109', status: '在线' },
  { id: 'pr-9', category: '车牌抓拍机', seq: 9, code: 'PR-CAM-009', name: '南门岗卡口抓拍与计费控制器', building: 'T1', floor: '1F', location: '南门匝道', brand: '臻识科技ZCP', ip: '192.168.16.110', status: '在线' },
  { id: 'pr-10', category: '车牌抓拍机', seq: 10, code: 'PR-CAM-010', name: '地库坡道限高超速预警抓拍机', building: 'B1', floor: 'B1', location: '地库入口坡道', brand: '海康威视DS-TC', ip: '192.168.16.111', status: '故障' },

  // 空调风机 (10条)
  { id: 'ahu-1', category: '空调风机', seq: 1, code: 'AHU-FAN-001', name: '1#大堂变频送风机组', building: 'T1', floor: '1F', location: '1F空调机房', brand: '开利Carrier', ip: 'MODBUS-AHU01', status: '在线' },
  { id: 'ahu-2', category: '空调风机', seq: 2, code: 'AHU-FAN-002', name: '2#大堂排风循环风机', building: 'T1', floor: '1F', location: '1F空调机房', brand: '开利Carrier', ip: 'MODBUS-AHU02', status: '在线' },
  { id: 'ahu-3', category: '空调风机', seq: 3, code: 'AHU-FAN-003', name: '3F核心机房精密风机箱01', building: 'T1', floor: '3F', location: '3F数据中心', brand: '艾默生Emerson', ip: '192.168.22.31', status: '在线' },
  { id: 'ahu-4', category: '空调风机', seq: 4, code: 'AHU-FAN-004', name: '3F核心机房精密风机箱02', building: 'T1', floor: '3F', location: '3F数据中心', brand: '艾默生Emerson', ip: '192.168.22.32', status: '在线' },
  { id: 'ahu-5', category: '空调风机', seq: 5, code: 'AHU-FAN-005', name: 'T2-2F办公区新风换气机组', building: 'T2', floor: '2F', location: '2F空调夹层', brand: '约克York', ip: 'MODBUS-AHU05', status: '在线' },
  { id: 'ahu-6', category: '空调风机', seq: 6, code: 'AHU-FAN-006', name: 'B1层地下车库诱导风机箱', building: 'B1', floor: 'B1', location: 'B1机房', brand: '特灵Trane', ip: '192.168.22.35', status: '离线' },
  { id: 'ahu-7', category: '空调风机', seq: 7, code: 'AHU-FAN-007', name: 'T3-3F会议中心组合式风机', building: 'T3', floor: '3F', location: '3F空调间', brand: '特灵Trane', ip: '192.168.22.36', status: '在线' },
  { id: 'ahu-8', category: '空调风机', seq: 8, code: 'AHU-FAN-008', name: '食堂油烟加压排风风机', building: 'T3', floor: '1F', location: '厨房排风井', brand: '开利Carrier', ip: 'MODBUS-AHU08', status: '在线' },
  { id: 'ahu-9', category: '空调风机', seq: 9, code: 'AHU-FAN-009', name: '消防正压送风风机控制器', building: 'T2', floor: '3F', location: '屋顶风机房', brand: '约克York', ip: '192.168.22.38', status: '故障' },
  { id: 'ahu-10', category: '空调风机', seq: 10, code: 'AHU-FAN-010', name: 'T1大楼顶层排烟风机02', building: 'T1', floor: '3F', location: '顶层风机房', brand: '开利Carrier', ip: 'MODBUS-AHU10', status: '在线' },

  // 照明灯具 (10条)
  { id: 'lgt-1', category: '照明灯具', seq: 1, code: 'LGT-DEV-001', name: 'T1大堂LED艺术吊灯控制器', building: 'T1', floor: '1F', location: '大堂天花板', brand: '飞利浦Philips', ip: 'DALI-GW01', status: '在线' },
  { id: 'lgt-2', category: '照明灯具', seq: 2, code: 'LGT-DEV-002', name: 'T1-2F办公室智能调光模组', building: 'T1', floor: '2F', location: '2F配电箱', brand: '施耐德Schneider', ip: '192.168.30.12', status: '在线' },
  { id: 'lgt-3', category: '照明灯具', seq: 3, code: 'LGT-DEV-003', name: '园区景观庭院灯时控网关', building: 'T1', floor: '1F', location: '室外景观带', brand: '雷士照明NVC', ip: '192.168.30.13', status: '在线' },
  { id: 'lgt-4', category: '照明灯具', seq: 4, code: 'LGT-DEV-004', name: 'B1地库感应雷达LED灯管组', building: 'B1', floor: 'B1', location: 'B1全区车道', brand: '三雄极光', ip: 'DALI-GW04', status: '在线' },
  { id: 'lgt-5', category: '照明灯具', seq: 5, code: 'LGT-DEV-005', name: 'T2大楼外立面夜景亮化控制器', building: 'T2', floor: '3F', location: 'T2楼顶楼', brand: '飞利浦Philips', ip: '192.168.30.15', status: '在线' },
  { id: 'lgt-6', category: '照明灯具', seq: 6, code: 'LGT-DEV-006', name: '3F大会议室RGB场景控制面板', building: 'T3', floor: '3F', location: '大会议室', brand: '施耐德Schneider', ip: 'DALI-GW06', status: '故障' },
  { id: 'lgt-7', category: '照明灯具', seq: 7, code: 'LGT-DEV-007', name: 'T3后勤通道应急照明蓄电池组', building: 'T3', floor: '1F', location: '应急疏散道', brand: '雷士照明NVC', ip: '192.168.30.17', status: '在线' },
  { id: 'lgt-8', category: '照明灯具', seq: 8, code: 'LGT-DEV-008', name: '地下车库坡道防眩光指示灯箱', building: 'B1', floor: 'B1', location: '地库出口', brand: '三雄极光', ip: 'DALI-GW08', status: '在线' },
  { id: 'lgt-9', category: '照明灯具', seq: 9, code: 'LGT-DEV-009', name: '中控指挥大厅无主灯调光驱动', building: 'T2', floor: '2F', location: '中控室', brand: '飞利浦Philips', ip: '192.168.30.19', status: '离线' },
  { id: 'lgt-10', category: '照明灯具', seq: 10, code: 'LGT-DEV-010', name: '楼宇逃生安全指示灯回路箱', building: 'T1', floor: '2F', location: '2F楼梯间', brand: '施耐德Schneider', ip: 'DALI-GW10', status: '在线' },

  // 温湿度传感器 (10条)
  { id: 'env-1', category: '温湿度传感器', seq: 1, code: 'ENV-TH-001', name: '3F机房A区温湿度变送器01', building: 'T1', floor: '3F', location: '3F机房A1架', brand: '西门子Siemens', ip: '192.168.42.11', status: '在线' },
  { id: 'env-2', category: '温湿度传感器', seq: 2, code: 'ENV-TH-002', name: '3F机房B区温湿度变送器02', building: 'T1', floor: '3F', location: '3F机房B3架', brand: '西门子Siemens', ip: '192.168.42.12', status: '在线' },
  { id: 'env-3', category: '温湿度传感器', seq: 3, code: 'ENV-TH-003', name: 'T1大堂空气质量与湿敏传感器', building: 'T1', floor: '1F', location: '大堂休息区', brand: '霍尼韦尔Honeywell', ip: '192.168.42.13', status: '在线' },
  { id: 'env-4', category: '温湿度传感器', seq: 4, code: 'ENV-TH-004', name: '10kV变电所变压器温控仪', building: 'B1', floor: 'B1', location: '变电所1#柜', brand: '施耐德Schneider', ip: 'MODBUS-TH04', status: '在线' },
  { id: 'env-5', category: '温湿度传感器', seq: 5, code: 'ENV-TH-005', name: 'T2-2F研发部多功能环境监测仪', building: 'T2', floor: '2F', location: '研发开放区', brand: '霍尼韦尔Honeywell', ip: '192.168.42.15', status: '在线' },
  { id: 'env-6', category: '温湿度传感器', seq: 6, code: 'ENV-TH-006', name: '档案室高精度温湿度记录仪', building: 'T3', floor: '2F', location: '机密档案库', brand: '西门子Siemens', ip: '192.168.42.16', status: '离线' },
  { id: 'env-7', category: '温湿度传感器', seq: 7, code: 'ENV-TH-007', name: 'B2层水泵房浸水与湿度探头', building: 'B1', floor: 'B1', location: 'B2泵房', brand: '江森自控Johnson', ip: 'MODBUS-TH07', status: '在线' },
  { id: 'env-8', category: '温湿度传感器', seq: 8, code: 'ENV-TH-008', name: '冷站冷却塔室外环境气象站', building: 'T1', floor: '3F', location: '楼顶气象站', brand: '西门子Siemens', ip: '192.168.42.18', status: '在线' },
  { id: 'env-9', category: '温湿度传感器', seq: 9, code: 'ENV-TH-009', name: '药品试剂库红外温湿度探头', building: 'T3', floor: '1F', location: '后勤仓库', brand: '霍尼韦尔Honeywell', ip: '192.168.42.19', status: '故障' },
  { id: 'env-10', category: '温湿度传感器', seq: 10, code: 'ENV-TH-010', name: 'T2大楼中庭挑高环境感应器', building: 'T2', floor: '1F', location: '中庭上方', brand: '江森自控Johnson', ip: '192.168.42.20', status: '在线' },

  // 冷水机组 (10条)
  { id: 'ch-1', category: '冷水机组', seq: 1, code: 'HVAC-CH-001', name: '1#螺杆式高效离心冷水机组', building: 'B1', floor: 'B1', location: '冷站中心', brand: '约克York', ip: '192.168.50.10', status: '在线' },
  { id: 'ch-2', category: '冷水机组', seq: 2, code: 'HVAC-CH-002', name: '2#螺杆式变频冷水主机', building: 'B1', floor: 'B1', location: '冷站中心', brand: '开利Carrier', ip: '192.168.50.11', status: '在线' },
  { id: 'ch-3', category: '冷水机组', seq: 3, code: 'HVAC-CH-003', name: '3#磁悬浮无油冷水机组', building: 'B1', floor: 'B1', location: '冷站中心', brand: '特灵Trane', ip: '192.168.50.12', status: '在线' },
  { id: 'ch-4', category: '冷水机组', seq: 4, code: 'HVAC-CH-004', name: '数据中心专用风冷冷水机组', building: 'T1', floor: '3F', location: '3F露台区', brand: '麦克维尔McQuay', ip: '192.168.50.13', status: '在线' },
  { id: 'ch-5', category: '冷水机组', seq: 5, code: 'HVAC-CH-005', name: '1#冷却塔变频风机控制柜', building: 'T1', floor: '3F', location: '顶楼冷却塔', brand: '约克York', ip: 'MODBUS-CH05', status: '在线' },
  { id: 'ch-6', category: '冷水机组', seq: 6, code: 'HVAC-CH-006', name: '冷冻水循环水泵组PLC控制器', building: 'B1', floor: 'B1', location: '冷站控制室', brand: '西门子Siemens', ip: '192.168.50.15', status: '在线' },
  { id: 'ch-7', category: '冷水机组', seq: 7, code: 'HVAC-CH-007', name: '2#冷却水循环泵高压变频器', building: 'B1', floor: 'B1', location: '冷站配电房', brand: 'ABB-ACS880', ip: '192.168.50.16', status: '离线' },
  { id: 'ch-8', category: '冷水机组', seq: 8, code: 'HVAC-CH-008', name: '冷站板式换热机组电动调节阀', building: 'B1', floor: 'B1', location: '换热间', brand: '丹佛斯Danfoss', ip: 'MODBUS-CH08', status: '在线' },
  { id: 'ch-9', category: '冷水机组', seq: 9, code: 'HVAC-CH-009', name: '冷站自动补水脱气定压装置', building: 'B1', floor: 'B1', location: '补水泵房', brand: '开利Carrier', ip: '192.168.50.18', status: '故障' },
  { id: 'ch-10', category: '冷水机组', seq: 10, code: 'HVAC-CH-010', name: '4#备用螺杆冷水机组PLC控制器', building: 'B1', floor: 'B1', location: '冷站中心', brand: '特灵Trane', ip: '192.168.50.19', status: '在线' },

  // 水泵 (10条)
  { id: 'pmp-1', category: '水泵', seq: 1, code: 'PMP-SYS-001', name: '1#生活给水变频恒压水泵', building: 'B1', floor: 'B1', location: 'B1生活水泵房', brand: '格兰富Grundfos', ip: '192.168.60.21', status: '在线' },
  { id: 'pmp-2', category: '水泵', seq: 2, code: 'PMP-SYS-002', name: '2#生活给水加压水泵', building: 'B1', floor: 'B1', location: 'B1生活水泵房', brand: '格兰富Grundfos', ip: '192.168.60.22', status: '在线' },
  { id: 'pmp-3', category: '水泵', seq: 3, code: 'PMP-SYS-003', name: 'B2地库主消火栓加压泵', building: 'B1', floor: 'B1', location: 'B2消防泵房', brand: '连成水泵', ip: '192.168.60.23', status: '在线' },
  { id: 'pmp-4', category: '水泵', seq: 4, code: 'PMP-SYS-004', name: 'B2喷淋系统稳压加压泵箱', building: 'B1', floor: 'B1', location: 'B2消防泵房', brand: '南方泵业FCN', ip: '192.168.60.24', status: '在线' },
  { id: 'pmp-5', category: '水泵', seq: 5, code: 'PMP-SYS-005', name: 'B1层集水坑排污潜水泵01', building: 'B1', floor: 'B1', location: 'B1集水坑A', brand: '威乐Wilo', ip: 'MODBUS-PMP05', status: '在线' },
  { id: 'pmp-6', category: '水泵', seq: 6, code: 'PMP-SYS-006', name: 'B1层集水坑排污潜水泵02', building: 'B1', floor: 'B1', location: 'B1集水坑B', brand: '威乐Wilo', ip: 'MODBUS-PMP06', status: '在线' },
  { id: 'pmp-7', category: '水泵', seq: 7, code: 'PMP-SYS-007', name: '顶楼高位消防水箱补水泵', building: 'T1', floor: '3F', location: '顶楼水箱间', brand: '格兰富Grundfos', ip: '192.168.60.27', status: '故障' },
  { id: 'pmp-8', category: '水泵', seq: 8, code: 'PMP-SYS-008', name: '景观喷泉循环加压泵', building: 'T1', floor: '1F', location: '室外景观池', brand: '南方泵业FCN', ip: 'MODBUS-PMP08', status: '在线' },
  { id: 'pmp-9', category: '水泵', seq: 9, code: 'PMP-SYS-009', name: '雨水收集与回用过滤泵组', building: 'B1', floor: 'B1', location: '雨水处理站', brand: '威乐Wilo', ip: '192.168.60.29', status: '离线' },
  { id: 'pmp-10', category: '水泵', seq: 10, code: 'PMP-SYS-010', name: '3#生活水箱软化水处理循环泵', building: 'B1', floor: 'B1', location: '水处理间', brand: '格兰富Grundfos', ip: '192.168.60.30', status: '在线' },

  // 高压开关柜 (10条)
  { id: 'pwr-1', category: '高压开关柜', seq: 1, code: 'PWR-SW-001', name: '10kV AH01高压进线开关柜', building: 'B1', floor: 'B1', location: '10kV变电所', brand: 'ABB Unigeard', ip: 'MODBUS-PWR01', status: '在线' },
  { id: 'pwr-2', category: '高压开关柜', seq: 2, code: 'PWR-SW-002', name: '10kV AH02高压进线开关柜', building: 'B1', floor: 'B1', location: '10kV变电所', brand: 'ABB Unigeard', ip: 'MODBUS-PWR02', status: '在线' },
  { id: 'pwr-3', category: '高压开关柜', seq: 3, code: 'PWR-SW-003', name: 'AH03母线联络微机保护柜', building: 'B1', floor: 'B1', location: '10kV变电所', brand: '施耐德Schneider', ip: 'MODBUS-PWR03', status: '在线' },
  { id: 'pwr-4', category: '高压开关柜', seq: 4, code: 'PWR-SW-004', name: '1#干式变压器高压出线柜', building: 'B1', floor: 'B1', location: '10kV变电所', brand: '西门子Siemens', ip: 'MODBUS-PWR04', status: '在线' },
  { id: 'pwr-5', category: '高压开关柜', seq: 5, code: 'PWR-SW-005', name: '2#干式变压器高压出线柜', building: 'B1', floor: 'B1', location: '10kV变电所', brand: '西门子Siemens', ip: 'MODBUS-PWR05', status: '在线' },
  { id: 'pwr-6', category: '高压开关柜', seq: 6, code: 'PWR-SW-006', name: '0.4kV 低压进线总开关柜AA01', building: 'B1', floor: 'B1', location: '低压配电房', brand: '施耐德Schneider', ip: '192.168.70.16', status: '在线' },
  { id: 'pwr-7', category: '高压开关柜', seq: 7, code: 'PWR-SW-007', name: '0.4kV 低压进线总开关柜AA02', building: 'B1', floor: 'B1', location: '低压配电房', brand: '施耐德Schneider', ip: '192.168.70.17', status: '在线' },
  { id: 'pwr-8', category: '高压开关柜', seq: 8, code: 'PWR-SW-008', name: 'AP01无功功率自动补偿柜', building: 'B1', floor: 'B1', location: '低压配电房', brand: 'ABB Unigeard', ip: '192.168.70.18', status: '在线' },
  { id: 'pwr-9', category: '高压开关柜', seq: 9, code: 'PWR-SW-009', name: '核心数据中心UPS输出总配电柜', building: 'T1', floor: '3F', location: '3F配电间', brand: '施耐德Schneider', ip: '192.168.70.19', status: '故障' },
  { id: 'pwr-10', category: '高压开关柜', seq: 10, code: 'PWR-SW-010', name: '应急柴油发电机自动切换柜ATS', building: 'B1', floor: 'B1', location: '发电机房', brand: '康明斯Cummins', ip: '192.168.70.20', status: '在线' }
];

export interface SystemDeviceFilter {
  category: string;
  building: string;
  floor: string;
  keyword: string;
}

// 设备查询：分类、楼栋、楼层与关键字（名称/编号/位置/品牌）真实过滤
export function filterSystemDevices(devices: SystemDevice[], filter: SystemDeviceFilter): SystemDevice[] {
  const kw = filter.keyword.trim().toLowerCase();
  return devices.filter((d) => {
    if (d.category !== filter.category) return false;
    if (filter.building !== '全部' && d.building !== filter.building) return false;
    if (filter.floor !== '全部' && d.floor !== filter.floor) return false;
    if (kw && ![d.name, d.code, d.location, d.brand].some((v) => v.toLowerCase().includes(kw))) return false;
    return true;
  });
}

// 当前分类设备汇总：总数、在线/离线/故障数与在线率由清单推导
export function summarizeSystemDevices(devices: SystemDevice[], category: string): SystemDeviceSummary {
  const items = devices.filter((d) => d.category === category);
  const onlineCount = items.filter((d) => d.status === '在线').length;
  return {
    total: items.length,
    onlineCount,
    offlineCount: items.filter((d) => d.status === '离线').length,
    faultCount: items.filter((d) => d.status === '故障').length,
    onlineRate: items.length ? Math.round((onlineCount / items.length) * 100) : 0,
  };
}

// 当前分类实际出现的楼栋/楼层选项（去重并保持清单顺序），供筛选下拉联动
export function listSystemDeviceBuildings(devices: SystemDevice[], category: string): string[] {
  return [...new Set(devices.filter((d) => d.category === category).map((d) => d.building))];
}

export function listSystemDeviceFloors(devices: SystemDevice[], category: string): string[] {
  return [...new Set(devices.filter((d) => d.category === category).map((d) => d.floor))];
}
