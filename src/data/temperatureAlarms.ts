/**
 * 温度异常告警数据：环境告警-温度异常页的列表、查询过滤与统计。
 * 演示数据与 AlarmsView 内的温度异常告警记录口径一致，统计数字均由数据算出。
 */
import type { TemperatureAlarm, TemperatureAlarmQuery, TemperatureAlarmSummary } from '../types/ibms';
import asianMaleImg from '../assets/images/asian_male_portrait_1794054874770.jpg';
import asianFemaleImg from '../assets/images/asian_female_portrait_1794054893192.jpg';
import asianGlassesImg from '../assets/images/asian_man_glasses_1794054909500.jpg';

export const INITIAL_TEMPERATURE_ALARMS: TemperatureAlarm[] = [
    { id: 'tmp-1', code: 'B2009OC001DH001', type: '温度异常告警', deviceName: '环境感应器', location: 'T1-1F西北角', measuredValue: '32°C', threshold: '26°C', anomalyItem: '高温', triggerTime: '2026-11-06 16:00', status: '未处理', snapshot: asianFemaleImg },
    { id: 'tmp-2', code: 'B2009OC001DH002', type: '温度异常告警', deviceName: '环境感应器', location: 'T1-1F东南角', measuredValue: '32°C', threshold: '26°C', anomalyItem: '高温', triggerTime: '2026-11-06 14:09', status: '已处理', snapshot: asianMaleImg },
    { id: 'tmp-3', code: 'B2009OC001DH003', type: '温度异常告警', deviceName: '温湿度传感器01', location: '3F核心机房', measuredValue: '35°C', threshold: '24°C', anomalyItem: '高温', triggerTime: '2026-11-05 11:20', status: '未处理', snapshot: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=120&auto=format&fit=crop&q=80' },
    { id: 'tmp-4', code: 'B2009OC001DH004', type: '温度异常告警', deviceName: '多功能环境探测仪', location: '2F配电房', measuredValue: '33°C', threshold: '25°C', anomalyItem: '高温', triggerTime: '2026-11-05 09:15', status: '已处理', snapshot: asianGlassesImg },
    { id: 'tmp-5', code: 'B2009OC001DH005', type: '温度异常告警', deviceName: '精密空调回风温控器', location: '1F弱电井', measuredValue: '14°C', threshold: '18°C', anomalyItem: '低温', triggerTime: '2026-11-04 15:40', status: '已处理', snapshot: asianFemaleImg },
    { id: 'tmp-6', code: 'B2009OC001DH006', type: '温度异常告警', deviceName: '环境感应器02', location: '4F研发办公室', measuredValue: '31°C', threshold: '26°C', anomalyItem: '高温', triggerTime: '2026-11-04 10:22', status: '未处理', snapshot: asianMaleImg },
    { id: 'tmp-7', code: 'B2009OC001DH007', type: '温度异常告警', deviceName: '温湿度传感器02', location: '地下档案室', measuredValue: '12°C', threshold: '16°C', anomalyItem: '低温', triggerTime: '2026-11-03 16:50', status: '已处理', snapshot: asianGlassesImg },
    { id: 'tmp-8', code: 'B2009OC001DH008', type: '温度异常告警', deviceName: '冷水机组温度探头', location: 'B1制冷机房', measuredValue: '36°C', threshold: '28°C', anomalyItem: '高温', triggerTime: '2026-11-03 13:10', status: '已处理', snapshot: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=120&auto=format&fit=crop&q=80' },
    { id: 'tmp-9', code: 'B2009OC001DH009', type: '温度异常告警', deviceName: '环境感应器03', location: '5F大会议室', measuredValue: '30°C', threshold: '26°C', anomalyItem: '高温', triggerTime: '2026-11-02 08:35', status: '未处理', snapshot: asianFemaleImg },
    { id: 'tmp-10', code: 'B2009OC001DH010', type: '温度异常告警', deviceName: '温湿度传感器03', location: '屋顶太阳能配电箱', measuredValue: '42°C', threshold: '35°C', anomalyItem: '高温', triggerTime: '2026-11-01 19:20', status: '已处理', snapshot: asianMaleImg },
    { id: 'tmp-11', code: 'B2009OC001DH011', type: '温度异常告警', deviceName: '高压电容柜测温线缆', location: '10kV配电室2#柜', measuredValue: '88°C', threshold: '70°C', anomalyItem: '高温', triggerTime: '2026-10-31 17:00', status: '未处理', snapshot: asianGlassesImg },
    { id: 'tmp-12', code: 'B2009OC001DH012', type: '温度异常告警', deviceName: '冷库内部温度变送器', location: 'T3-B1食堂冷库', measuredValue: '8°C', threshold: '2°C', anomalyItem: '高温', triggerTime: '2026-10-31 11:40', status: '已处理', snapshot: asianFemaleImg },
    { id: 'tmp-13', code: 'B2009OC001DH013', type: '温度异常告警', deviceName: '锅炉出水温度传感器', location: 'B2锅炉房主管道', measuredValue: '98°C', threshold: '85°C', anomalyItem: '高温', triggerTime: '2026-10-30 16:10', status: '已处理', snapshot: asianMaleImg },
    { id: 'tmp-14', code: 'B2009OC001DH014', type: '温度异常告警', deviceName: '服务器机柜排风温控', location: 'T1-3F机房A04机柜', measuredValue: '38°C', threshold: '28°C', anomalyItem: '高温', triggerTime: '2026-10-30 09:55', status: '未处理', snapshot: asianGlassesImg },
    { id: 'tmp-15', code: 'B2009OC001DH015', type: '温度异常告警', deviceName: '电池间温度探头', location: 'T2-B1 UPS电池间', measuredValue: '34°C', threshold: '25°C', anomalyItem: '高温', triggerTime: '2026-10-29 18:15', status: '已处理', snapshot: asianFemaleImg },
    { id: 'tmp-16', code: 'B2009OC001DH016', type: '温度异常告警', deviceName: '管道防冻结温度开关', location: '屋顶冷却水补水管', measuredValue: '-2°C', threshold: '4°C', anomalyItem: '低温', triggerTime: '2026-10-29 07:20', status: '已处理', snapshot: asianMaleImg },
    { id: 'tmp-17', code: 'B2009OC001DH017', type: '温度异常告警', deviceName: '电梯机房温度检测器', location: 'T1顶层电梯机房', measuredValue: '37°C', threshold: '30°C', anomalyItem: '高温', triggerTime: '2026-10-28 15:30', status: '未处理', snapshot: asianGlassesImg },
    { id: 'tmp-18', code: 'B2009OC001DH018', type: '温度异常告警', deviceName: '环境感应器06', location: 'T2-4F多功能厅', measuredValue: '29°C', threshold: '25°C', anomalyItem: '高温', triggerTime: '2026-10-28 10:10', status: '已处理', snapshot: asianFemaleImg },
    { id: 'tmp-19', code: 'B2009OC001DH019', type: '温度异常告警', deviceName: '室外变压器油温传感器', location: '园区西侧变压器室', measuredValue: '92°C', threshold: '75°C', anomalyItem: '高温', triggerTime: '2026-10-27 16:45', status: '未处理', snapshot: asianMaleImg },
    { id: 'tmp-20', code: 'B2009OC001DH020', type: '温度异常告警', deviceName: '洁净实验室环境变送器', location: 'T3-4F洁净室B', measuredValue: '28°C', threshold: '22°C', anomalyItem: '高温', triggerTime: '2026-10-27 11:20', status: '已处理', snapshot: asianGlassesImg },
    { id: 'tmp-21', code: 'B2009OC001DH021', type: '温度异常告警', deviceName: '发电机水套水温表', location: '柴油发电机房', measuredValue: '102°C', threshold: '90°C', anomalyItem: '高温', triggerTime: '2026-10-26 17:50', status: '已处理', snapshot: asianFemaleImg },
    { id: 'tmp-22', code: 'B2009OC001DH022', type: '温度异常告警', deviceName: '新风机组送风温度传感器', location: 'T1-2F新风机房', measuredValue: '11°C', threshold: '16°C', anomalyItem: '低温', triggerTime: '2026-10-26 09:35', status: '未处理', snapshot: asianMaleImg },
    { id: 'tmp-23', code: 'B2009OC001DH023', type: '温度异常告警', deviceName: '配电井电缆接头测温探头', location: 'T2-3F强电井', measuredValue: '85°C', threshold: '65°C', anomalyItem: '高温', triggerTime: '2026-10-25 14:10', status: '已处理', snapshot: asianGlassesImg },
    { id: 'tmp-24', code: 'B2009OC001DH024', type: '温度异常告警', deviceName: '档案库温湿度探针03', location: 'T1-B1核心档案库', measuredValue: '26°C', threshold: '20°C', anomalyItem: '高温', triggerTime: '2026-10-25 08:25', status: '未处理', snapshot: asianFemaleImg },
    { id: 'tmp-25', code: 'B2009OC001DH025', type: '温度异常告警', deviceName: '气体灭火瓶组间温度表', location: '1F气体灭火房', measuredValue: '39°C', threshold: '32°C', anomalyItem: '高温', triggerTime: '2026-10-24 13:15', status: '已处理', snapshot: asianMaleImg },
];

/**
 * 按触发日期区间与关键字过滤温度异常告警，并按触发时间倒序排列。
 * 关键字匹配设备名称、告警编号、设备位置或异常项（包含匹配）；任一条件为空时该条件不过滤。
 */
export function filterTemperatureAlarms(
  alarms: TemperatureAlarm[],
  query: TemperatureAlarmQuery,
): TemperatureAlarm[] {
  const keyword = query.keyword.trim();
  return alarms
    .filter((alarm) => {
      const date = alarm.triggerTime.slice(0, 10);
      if (keyword && !alarm.deviceName.includes(keyword) && !alarm.code.includes(keyword) && !alarm.location.includes(keyword) && !alarm.anomalyItem.includes(keyword)) return false;
      if (query.startDate && date < query.startDate) return false;
      if (query.endDate && date > query.endDate) return false;
      return true;
    })
    .sort((a, b) => b.triggerTime.localeCompare(a.triggerTime));
}

/** 由温度异常告警列表汇总统计：告警总数、已处理数与未处理数。 */
export function summarizeTemperatureAlarms(
  alarms: TemperatureAlarm[],
): TemperatureAlarmSummary {
  return {
    total: alarms.length,
    handledCount: alarms.filter((alarm) => alarm.status === '已处理').length,
    unhandledCount: alarms.filter((alarm) => alarm.status === '未处理').length,
  };
}
