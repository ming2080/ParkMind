/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Cpu, 
  Clock, 
  GitBranch, 
  Plus, 
  Power, 
  CheckCircle2, 
  Sliders, 
  Play, 
  Calendar, 
  Zap, 
  Layers, 
  Wind, 
  Sun, 
  Droplets, 
  Gauge, 
  Thermometer, 
  ShieldCheck, 
  Activity, 
  ChevronRight, 
  ChevronDown,
  Lightbulb,
  Fan,
  Edit3,
  Trash2,
  X,
  Check
} from 'lucide-react';
import { OperationMode, ScheduleItem, LinkageRule, DeviceItem } from '../types/ibms';
import {
  INITIAL_FRESH_AIR_UNITS,
  filterFreshAirUnits,
  summarizeFreshAirUnits,
} from '../data/freshAirUnits';
import {
  INITIAL_SUPPLY_FANS,
  filterSupplyFans,
  summarizeSupplyFans,
} from '../data/supplyFans';
import {
  INITIAL_EXHAUST_FANS,
  filterExhaustFans,
  summarizeExhaustFans,
} from '../data/exhaustFans';
import {
  INITIAL_INDOOR_LIGHTS,
  filterIndoorLights,
  listIndoorLightModes,
  summarizeIndoorLights,
} from '../data/indoorLights';
import {
  INITIAL_AUTOMATION_MODES,
  INITIAL_CYCLE_PLANS,
  filterCyclePlans,
  summarizeCyclePlans,
} from '../data/automationModes';

interface AutomationViewProps {
  modes: OperationMode[];
  schedules: ScheduleItem[];
  rules: LinkageRule[];
  devices?: DeviceItem[];
  onToggleMode: (id: string) => void;
  onToggleSchedule: (id: string) => void;
  onToggleRule: (id: string) => void;
  onTriggerRuleSimulation: (rule: LinkageRule) => void;
}

export const AutomationView: React.FC<AutomationViewProps> = ({
  modes,
  schedules,
  rules,
  devices = [],
  onToggleMode,
  onToggleSchedule,
  onToggleRule,
  onTriggerRuleSimulation
}) => {
  // Left menu states: 
  const [activeSubsystem, setActiveSubsystem] = useState<string>('暖通空调');
  const [activeTertiaryItem, setActiveTertiaryItem] = useState<string>('组合式空调');
  const [isHvacExpanded, setIsHvacExpanded] = useState<boolean>(true);
  const [isLightingExpanded, setIsLightingExpanded] = useState<boolean>(true);

  // Mode Management States (Matching image_ae041ec0.png)
  const [activeModeCard, setActiveModeCard] = useState<string>('mode-1');
  const [modeList, setModeList] = useState(INITIAL_AUTOMATION_MODES);

  // 10 rich cycle plans
  const [cyclePlans, setCyclePlans] = useState(INITIAL_CYCLE_PLANS);

  // 周期计划查询条件
  const [cyclePlanKeyword, setCyclePlanKeyword] = useState<string>('');

  // 周期计划统计与过滤后的列表
  const cyclePlanSummary = useMemo(() => summarizeCyclePlans(cyclePlans), [cyclePlans]);
  const filteredCyclePlans = useMemo(
    () => filterCyclePlans(cyclePlans, { keyword: cyclePlanKeyword }),
    [cyclePlans, cyclePlanKeyword],
  );

  // Modal States
  const [isAddModeModalOpen, setIsAddModeModalOpen] = useState<boolean>(false);
  const [isEditModeModalOpen, setIsEditModeModalOpen] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isGroupControlModalOpen, setIsGroupControlModalOpen] = useState<boolean>(false);
  const [selectedPlanForGroup, setSelectedPlanForGroup] = useState<any>(null);

  // Form Inputs for Add/Edit Mode
  const [modalModeName, setModalModeName] = useState<string>('');
  const [modalModeDesc, setModalModeDesc] = useState<string>('');

  const [toastMessage, setToastMessage] = useState<string>('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  const handleSetDefaultMode = (id: string) => {
    setModeList(prev => prev.map(m => ({ ...m, isDefault: m.id === id })));
    const target = modeList.find(m => m.id === id);
    triggerToast(`已成功将 [${target?.name || '模式'}] 设为默认模式`);
  };

  const handleAddModeSubmit = () => {
    if (!modalModeName.trim()) return;
    const newId = `mode-${Date.now()}`;
    setModeList(prev => [...prev, { id: newId, name: modalModeName, isDefault: false, desc: modalModeDesc || '自定义组合式空调运行模式' }]);
    setIsAddModeModalOpen(false);
    setModalModeName('');
    setModalModeDesc('');
    triggerToast(`成功新增组合式空调运行模式: ${modalModeName}`);
  };

  const handleEditModeSubmit = () => {
    if (!modalModeName.trim()) return;
    setModeList(prev => prev.map(m => m.id === activeModeCard ? { ...m, name: modalModeName, desc: modalModeDesc } : m));
    setIsEditModeModalOpen(false);
    triggerToast(`模式修改成功`);
  };

  const handleDeleteMode = () => {
    if (modeList.length <= 1) {
      triggerToast('至少需要保留一个运行模式');
      setIsDeleteModalOpen(false);
      return;
    }
    setModeList(prev => prev.filter(m => m.id !== activeModeCard));
    setActiveModeCard(modeList.find(m => m.id !== activeModeCard)?.id || '');
    setIsDeleteModalOpen(false);
    triggerToast('已成功删除选中模式');
  };

  // 10 Rich Fresh Air Units
  const [fauUnits, setFauUnits] = useState(INITIAL_FRESH_AIR_UNITS);

  // 新风机查询条件
  const [fauSearchText, setFauSearchText] = useState<string>('');
  const [fauStatusFilter, setFauStatusFilter] = useState<'全部' | '运行' | '停机'>('全部');

  // 新风机统计与过滤后的列表
  const fauSummary = useMemo(() => summarizeFreshAirUnits(fauUnits), [fauUnits]);
  const filteredFauUnits = useMemo(
    () => filterFreshAirUnits(fauUnits, { keyword: fauSearchText, status: fauStatusFilter }),
    [fauUnits, fauSearchText, fauStatusFilter],
  );

  // 8 Supply Fans
  const [supplyFans, setSupplyFans] = useState(INITIAL_SUPPLY_FANS);

  // 送风机查询条件
  const [sfSearchText, setSfSearchText] = useState<string>('');
  const [sfStatusFilter, setSfStatusFilter] = useState<'全部' | '运行' | '停机'>('全部');

  // 送风机统计与过滤后的列表
  const sfSummary = useMemo(() => summarizeSupplyFans(supplyFans), [supplyFans]);
  const filteredSupplyFans = useMemo(
    () => filterSupplyFans(supplyFans, { keyword: sfSearchText, status: sfStatusFilter }),
    [supplyFans, sfSearchText, sfStatusFilter],
  );

  // Exhaust Fan Filter States
  const [efSearchText, setEfSearchText] = useState<string>('');
  const [efZoneFilter, setEfZoneFilter] = useState<string>('全部');
  const [efStatusFilter, setEfStatusFilter] = useState<string>('全部');

  // 24 Exhaust Fans (排风机与消防排烟机组全覆盖)
  const [exhaustFans, setExhaustFans] = useState(INITIAL_EXHAUST_FANS);

  // 排风机统计与过滤后的列表
  const efSummary = useMemo(() => summarizeExhaustFans(exhaustFans), [exhaustFans]);
  const filteredExhaustFans = useMemo(
    () => filterExhaustFans(exhaustFans, { keyword: efSearchText, zone: efZoneFilter, status: efStatusFilter }),
    [exhaustFans, efSearchText, efZoneFilter, efStatusFilter],
  );

  // 10 Indoor Lighting circuits
  const [indoorLights, setIndoorLights] = useState(INITIAL_INDOOR_LIGHTS);

  // 室内照明查询条件（关键字 / 控制模式 / 开关状态）
  const [lightKeyword, setLightKeyword] = useState<string>('');
  const [lightModeFilter, setLightModeFilter] = useState<string>('全部');
  const [lightPowerFilter, setLightPowerFilter] = useState<'全部' | '已开启' | '已关闭'>('全部');

  // 室内照明回路统计与过滤后的列表（模式选项、筛选汇总均由数据推导）
  const lightSummary = useMemo(() => summarizeIndoorLights(indoorLights), [indoorLights]);
  const lightModeOptions = useMemo(() => listIndoorLightModes(indoorLights), [indoorLights]);
  const filteredIndoorLights = useMemo(
    () => filterIndoorLights(indoorLights, { keyword: lightKeyword, mode: lightModeFilter, power: lightPowerFilter }),
    [indoorLights, lightKeyword, lightModeFilter, lightPowerFilter],
  );
  const filteredLightSummary = useMemo(
    () => summarizeIndoorLights(filteredIndoorLights),
    [filteredIndoorLights],
  );

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-[#040b1a] text-slate-100 overflow-hidden font-sans select-none">
      
      {/* ===================== LEFT SIDEBAR: 设备自控子菜单 ===================== */}
      <aside className="w-60 bg-[#06122d] border-r border-[#133063] flex flex-col shrink-0">
        <div className="p-3.5 border-b border-[#133063] bg-[#040e24] flex items-center justify-between">
          <span className="text-xs font-bold text-cyan-300 tracking-wider flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>设备自控系统 (BAS)</span>
          </span>
          <span className="text-[10px] text-cyan-400 font-mono">5个子菜单</span>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          
          {/* Category 1: 暖通空调 (HVAC) */}
          <div className="space-y-0.5">
            <button
              onClick={() => {
                setActiveSubsystem('暖通空调');
                setIsHvacExpanded(!isHvacExpanded);
              }}
              className={`w-full px-3 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-between border ${
                activeSubsystem === '暖通空调'
                  ? 'bg-gradient-to-r from-[#0050b3] via-[#006d77] to-[#003a8c] text-white border-cyan-400 shadow-[0_0_12px_rgba(0,180,216,0.4)]'
                  : 'bg-[#081b42]/70 hover:bg-[#0c265e] text-slate-300 hover:text-white border-[#15386f]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-teal-300" />
                <span>暖通空调</span>
              </div>
              {isHvacExpanded ? <ChevronDown className="w-3.5 h-3.5 text-cyan-300" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
            </button>

            {/* Tertiary Subitems for 暖通空调 */}
            {isHvacExpanded && (
              <div className="pl-6 space-y-1 border-l-2 border-[#163a76] ml-4 my-1">
                {['组合式空调', '新风机', '送风机', '排风机'].map((tert) => {
                  const isActive = activeSubsystem === '暖通空调' && activeTertiaryItem === tert;
                  return (
                    <button
                      key={tert}
                      onClick={() => {
                        setActiveSubsystem('暖通空调');
                        setActiveTertiaryItem(tert);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded text-xs font-semibold transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black shadow-[0_0_10px_rgba(6,182,212,0.6)] border-l-4 border-cyan-300'
                          : 'text-slate-400 hover:text-white hover:bg-[#0c285e]'
                      }`}
                    >
                      <span>{tert}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Category 2: 智慧照明 (Smart Lighting) */}
          <div className="space-y-0.5">
            <button
              onClick={() => {
                setActiveSubsystem('智慧照明');
                setIsLightingExpanded(!isLightingExpanded);
                setActiveTertiaryItem('室内照明');
              }}
              className={`w-full px-3 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-between border ${
                activeSubsystem === '智慧照明'
                  ? 'bg-gradient-to-r from-[#0050b3] via-[#006d77] to-[#003a8c] text-white border-cyan-400 shadow-[0_0_12px_rgba(0,180,216,0.4)]'
                  : 'bg-[#081b42]/70 hover:bg-[#0c265e] text-slate-300 hover:text-white border-[#15386f]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-300" />
                <span>智慧照明</span>
              </div>
              {isLightingExpanded ? <ChevronDown className="w-3.5 h-3.5 text-cyan-300" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
            </button>

            {isLightingExpanded && (
              <div className="pl-6 space-y-1 border-l-2 border-[#163a76] ml-4 my-1">
                {['室内照明'].map((tert) => {
                  const isActive = activeSubsystem === '智慧照明' && activeTertiaryItem === tert;
                  return (
                    <button
                      key={tert}
                      onClick={() => {
                        setActiveSubsystem('智慧照明');
                        setActiveTertiaryItem(tert);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded text-xs font-semibold transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black shadow-[0_0_10px_rgba(6,182,212,0.6)] border-l-4 border-cyan-300'
                          : 'text-slate-400 hover:text-white hover:bg-[#0c285e]'
                      }`}
                    >
                      <span>{tert}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ===================== RIGHT MAIN CONTENT AREA (Optimized spacing for full screen) ===================== */}
      <main className="flex-1 flex flex-col overflow-y-auto p-4 lg:p-5 bg-[#040b1a] space-y-4">
        
        {toastMessage && (
          <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-200 text-xs flex items-center gap-2 shadow-lg animate-in fade-in slide-in-from-top-1 z-50">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* 1. 组合式空调 (Mode Management with 10 rich cycle plans) */}
        {activeSubsystem === '暖通空调' && activeTertiaryItem === '组合式空调' ? (
          <div className="space-y-4">
            
            <div className="flex items-center justify-between">
              <div className="text-cyan-400 font-bold text-sm tracking-wider flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-cyan-400 rounded-xs shadow-[0_0_8px_#22d3ee]" />
                <span className="text-white text-base">模式管理 (组合式空调 - 园区级)</span>
                <span className="text-[11px] font-sans font-normal text-slate-400">共 <span className="text-cyan-300 font-bold">{modeList.length}</span> 个模式 · 默认：{modeList.find((m) => m.isDefault)?.name || '未设置'}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const current = modeList.find(m => m.id === activeModeCard);
                    setModalModeName(current?.name || '');
                    setModalModeDesc(current?.desc || '');
                    setIsEditModeModalOpen(true);
                  }}
                  className="px-4 py-1.5 rounded-lg bg-[#082252] hover:bg-[#0c3075] text-cyan-300 border border-cyan-500/50 text-xs font-bold transition-all shadow-[0_0_10px_rgba(6,182,212,0.2)] flex items-center gap-1.5 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>模式修改</span>
                </button>

                <button
                  onClick={() => {
                    setModalModeName('');
                    setModalModeDesc('');
                    setIsAddModeModalOpen(true);
                  }}
                  className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(6,182,212,0.4)] border border-cyan-400 flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>模式新增</span>
                </button>

                <button
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="px-4 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/80 text-red-300 border border-red-500/50 text-xs font-bold transition-all shadow-[0_0_10px_rgba(239,68,68,0.2)] flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>模式删除</span>
                </button>
              </div>
            </div>

            {/* Mode Cards Grid */}
            <div className="grid grid-cols-3 gap-4">
              {modeList.map((mode) => {
                const isActive = activeModeCard === mode.id;
                return (
                  <div
                    key={mode.id}
                    onClick={() => setActiveModeCard(mode.id)}
                    className={`relative overflow-hidden rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between h-32 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#062454] via-[#093273] to-[#041638] border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.4)]'
                        : 'bg-[#05112c]/80 border-[#133063] hover:border-cyan-500/50'
                    }`}
                  >
                    {mode.isDefault && (
                      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none">
                        <div className="absolute transform rotate-45 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] py-0.5 right-[-35px] top-[12px] w-[100px] text-center shadow">
                          默认
                        </div>
                      </div>
                    )}

                    <div className="space-y-1">
                      <h3 className="text-white font-bold text-base tracking-wide">{mode.name}</h3>
                      <p className="text-slate-400 text-[11px] truncate">{mode.desc}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-cyan-500/20">
                      <span className="text-[10px] font-mono text-cyan-300">
                        {mode.isDefault ? '系统默认运行策略' : '可选自定义模式'}
                      </span>
                      {!mode.isDefault && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSetDefaultMode(mode.id);
                          }}
                          className="px-2.5 py-1 rounded bg-[#030a1c] border border-cyan-500/50 text-cyan-300 text-[10px] font-bold hover:bg-cyan-600 hover:text-white transition-all cursor-pointer"
                        >
                          设为默认
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cycle Plans Table with 10 rich items */}
            <div className="bg-[#05112c]/90 border border-[#133063] rounded-2xl overflow-hidden shadow-xl">
              <div className="flex flex-wrap items-center gap-3 px-5 py-3 border-b border-[#133063] bg-[#081d4a]/60">
                <div className="relative">
                  <input
                    type="text"
                    value={cyclePlanKeyword}
                    onChange={(e) => setCyclePlanKeyword(e.target.value)}
                    placeholder="搜索计划名称..."
                    className="w-56 px-3 py-1.5 pl-8 rounded-xl bg-[#030a1c] border border-[#1b448a] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                  />
                  <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                </div>
                <span className="text-xs text-slate-400">共 <span className="text-cyan-300 font-bold">{cyclePlanSummary.total}</span> 项计划 · 已勾选 <span className="text-cyan-300 font-bold">{cyclePlanSummary.checked}</span> 项 · 未勾选 <span className="text-cyan-300 font-bold">{cyclePlanSummary.unchecked}</span> 项</span>
                {cyclePlanKeyword.trim() && (
                  <span className="text-xs text-slate-400">符合条件 <span className="text-cyan-300 font-bold">{filteredCyclePlans.length}</span> 项</span>
                )}
              </div>
              <div className="max-h-[calc(100vh-22rem)] overflow-y-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#081d4a]/95 text-cyan-300 font-bold border-b border-[#133063] sticky top-0 z-10">
                    <tr>
                      <th className="px-5 py-3 w-12 text-center">
                        <input 
                          type="checkbox" 
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setCyclePlans(prev => prev.map(p => ({ ...p, checked })));
                          }}
                          className="accent-cyan-400 cursor-pointer" 
                        />
                      </th>
                      <th className="px-4 py-3">序号</th>
                      <th className="px-4 py-3">计划名称</th>
                      <th className="px-4 py-3">开始时间</th>
                      <th className="px-4 py-3">结束时间</th>
                      <th className="px-5 py-3 text-right">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#133063] font-mono">
                    {filteredCyclePlans.map((plan, idx) => (
                      <tr key={plan.id} className="hover:bg-[#081b42]/80 transition-colors">
                        <td className="px-5 py-3 text-center">
                          <input 
                            type="checkbox" 
                            checked={plan.checked}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              setCyclePlans(prev => prev.map(p => p.id === plan.id ? { ...p, checked } : p));
                            }}
                            className="accent-cyan-400 cursor-pointer" 
                          />
                        </td>
                        <td className="px-4 py-3 text-cyan-300 font-bold">{idx + 1}</td>
                        <td className="px-4 py-3 font-sans font-bold text-white">{plan.name}</td>
                        <td className="px-4 py-3 text-cyan-300">{plan.startTime}</td>
                        <td className="px-4 py-3 text-cyan-300">{plan.endTime}</td>
                        <td className="px-5 py-3 text-right font-sans">
                          <button
                            onClick={() => {
                              setSelectedPlanForGroup(plan);
                              setIsGroupControlModalOpen(true);
                            }}
                            className="px-3.5 py-1 rounded-lg bg-[#062454] hover:bg-[#0a3374] text-cyan-300 border border-cyan-500/60 text-xs font-bold transition-all shadow-[0_0_10px_rgba(6,182,212,0.3)] cursor-pointer"
                          >
                            组控数据
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        ) : activeSubsystem === '暖通空调' && activeTertiaryItem === '新风机' ? (
          /* 2. 新风机 (10 Rich Park-level FAU Units) */
          <div className="space-y-4">
            {/* Top Stat Cards Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-cyan-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">新风机组总数</div>
                  <div className="text-2xl font-bold font-mono text-cyan-300 mt-1">{fauSummary.total} <span className="text-xs font-sans text-slate-400 font-normal">台</span></div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                  <Fan className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-emerald-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">正常运行中</div>
                  <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                    {fauSummary.running} <span className="text-xs font-sans text-slate-400 font-normal">台</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-slate-700 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">已停机</div>
                  <div className="text-2xl font-bold font-mono text-slate-300 mt-1">
                    {fauSummary.stopped} <span className="text-xs font-sans text-slate-400 font-normal">台</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-600 flex items-center justify-center text-slate-400">
                  <Power className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-teal-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">运行机组平均CO2</div>
                  <div className="text-2xl font-bold font-mono text-teal-300 mt-1">{fauSummary.avgCo2} <span className="text-xs font-sans text-slate-400 font-normal">ppm</span></div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300">
                  <Wind className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-cyan-400 rounded-xs shadow-[0_0_8px_#22d3ee]" />
                <span>园区新风机组集群智能自控监控 ({fauSummary.total}台全园区覆盖)</span>
              </h3>
              <button onClick={() => triggerToast(`全部${fauSummary.total}台新风机组群控下发成功`)} className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold shadow">
                一键下发群控
              </button>
            </div>

            {/* Filter Toolbar & Search Bar */}
            <div className="bg-[#06122d] border border-cyan-500/40 rounded-2xl p-4 shadow-xl">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <input
                    type="text"
                    value={fauSearchText}
                    onChange={(e) => setFauSearchText(e.target.value)}
                    placeholder="搜索机组名称/编号..."
                    className="w-56 px-3 py-1.5 pl-8 rounded-xl bg-[#030a1c] border border-[#1b448a] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                  />
                  <Fan className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="font-bold text-slate-400">状态:</span>
                  <select
                    value={fauStatusFilter}
                    onChange={(e) => setFauStatusFilter(e.target.value as '全部' | '运行' | '停机')}
                    className="px-3 py-1.5 rounded-xl bg-[#030a1c] border border-[#1b448a] text-cyan-300 font-bold text-xs focus:outline-none focus:border-cyan-400 cursor-pointer"
                  >
                    <option value="全部">全部状态</option>
                    <option value="运行">仅看运行中</option>
                    <option value="停机">仅看停机</option>
                  </select>
                </div>

                <span className="text-xs text-slate-400">共 <span className="text-cyan-300 font-bold">{filteredFauUnits.length}</span> 台符合条件</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 max-h-[calc(100vh-14rem)] overflow-y-auto pr-2">
              {filteredFauUnits.map((fau, idx) => (
                <div key={fau.id} className="bg-[#06122d] border border-cyan-500/40 rounded-2xl p-4 shadow-xl space-y-3">
                  <div className="flex justify-between items-center border-b border-[#133063] pb-2">
                    <div>
                      <h4 className="text-sm font-bold text-white">{fau.name}</h4>
                      <span className="text-[10px] font-mono text-cyan-400">{fau.code}</span>
                    </div>
                    <button
                      onClick={() => {
                        setFauUnits(prev => prev.map(u => u.id === fau.id ? { ...u, power: !u.power, status: !u.power ? '运行' : '停机' } : u));
                        triggerToast(`${fau.name} 开关状态已切换`);
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                        fau.power ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      <Power className="w-3.5 h-3.5" />
                      <span>{fau.power ? '运行中 (ON)' : '已停机 (OFF)'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="bg-[#030a1c] p-2.5 rounded-xl border border-[#133063]">
                      <span className="text-slate-400 block text-[10px] font-sans">送风温度</span>
                      <span className="text-cyan-300 font-bold text-sm">{fau.temp} ℃</span>
                    </div>
                    <div className="bg-[#030a1c] p-2.5 rounded-xl border border-[#133063]">
                      <span className="text-slate-400 block text-[10px] font-sans">CO2浓度</span>
                      <span className="text-cyan-300 font-bold text-sm">{fau.co2} ppm</span>
                    </div>
                    <div className="bg-[#030a1c] p-2.5 rounded-xl border border-[#133063]">
                      <span className="text-slate-400 block text-[10px] font-sans">变频频率</span>
                      <span className="text-cyan-300 font-bold text-sm">{fau.freq} Hz</span>
                    </div>
                    <div className="bg-[#030a1c] p-2.5 rounded-xl border border-[#133063]">
                      <span className="text-slate-400 block text-[10px] font-sans">运行状态</span>
                      <span className={`${fau.status === '运行' ? 'text-emerald-400' : 'text-slate-400'} font-bold text-sm font-sans`}>{fau.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeSubsystem === '暖通空调' && activeTertiaryItem === '送风机' ? (
          /* 3. 送风机 (8 Supply Fans) */
          <div className="space-y-4">
            {/* Top Stat Cards Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-cyan-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">送风机总数</div>
                  <div className="text-2xl font-bold font-mono text-cyan-300 mt-1">{sfSummary.total} <span className="text-xs font-sans text-slate-400 font-normal">台</span></div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                  <Fan className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-emerald-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">正常运行中</div>
                  <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                    {sfSummary.running} <span className="text-xs font-sans text-slate-400 font-normal">台</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-teal-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">运行机组平均频率</div>
                  <div className="text-2xl font-bold font-mono text-teal-300 mt-1">{sfSummary.avgFreq.toFixed(1)} <span className="text-xs font-sans text-slate-400 font-normal">Hz</span></div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300">
                  <Gauge className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-amber-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">运行机组平均静压</div>
                  <div className="text-2xl font-bold font-mono text-amber-300 mt-1">{sfSummary.avgPressure} <span className="text-xs font-sans text-slate-400 font-normal">Pa</span></div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                  <Activity className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-cyan-400 rounded-xs shadow-[0_0_8px_#22d3ee]" />
                <span>地下车库与各楼栋送风机变频控制 ({sfSummary.total}台全园区覆盖)</span>
              </h3>
              <button onClick={() => triggerToast('全部送风机群控下发成功')} className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold shadow">
                下发送风群控
              </button>
            </div>

            {/* Filter Toolbar & Search Bar */}
            <div className="bg-[#06122d] border border-cyan-500/40 rounded-2xl p-4 shadow-xl">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <input
                    type="text"
                    value={sfSearchText}
                    onChange={(e) => setSfSearchText(e.target.value)}
                    placeholder="搜索风机名称..."
                    className="w-56 px-3 py-1.5 pl-8 rounded-xl bg-[#030a1c] border border-[#1b448a] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                  />
                  <Fan className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="font-bold text-slate-400">状态:</span>
                  <select
                    value={sfStatusFilter}
                    onChange={(e) => setSfStatusFilter(e.target.value as '全部' | '运行' | '停机')}
                    className="px-3 py-1.5 rounded-xl bg-[#030a1c] border border-[#1b448a] text-cyan-300 font-bold text-xs focus:outline-none focus:border-cyan-400 cursor-pointer"
                  >
                    <option value="全部">全部状态</option>
                    <option value="运行">仅看运行中</option>
                    <option value="停机">仅看停机</option>
                  </select>
                </div>

                <span className="text-xs text-slate-400">共 <span className="text-cyan-300 font-bold">{filteredSupplyFans.length}</span> 台符合条件</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 max-h-[calc(100vh-14rem)] overflow-y-auto pr-2">
              {filteredSupplyFans.map((sf, idx) => (
                <div key={sf.id} className="bg-[#06122d] border border-cyan-500/40 rounded-2xl p-4 shadow-xl space-y-3">
                  <div className="flex justify-between items-center border-b border-[#133063] pb-2">
                    <h4 className="text-sm font-bold text-white truncate max-w-[140px]" title={sf.name}>{sf.name}</h4>
                    <span className={`text-[10px] font-mono ${sf.power ? 'text-emerald-400' : 'text-slate-400'}`}>{sf.power ? '运行中' : '已停机'}</span>
                  </div>
                  <div className="space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between text-slate-300">
                      <span className="font-sans">变频频率:</span>
                      <span className="text-cyan-300 font-bold">{sf.freq} Hz</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span className="font-sans">静压反馈:</span>
                      <span className="text-cyan-300 font-bold">{sf.pressure} Pa</span>
                    </div>
                  </div>
                  <button
                    onClick={() => triggerToast(`${sf.name}：送风变频调节指令已下发`)}
                    className="w-full py-1.5 bg-[#062454] hover:bg-[#0a3374] text-cyan-300 border border-cyan-500/60 rounded-xl text-xs font-bold transition-all"
                  >
                    调节频率
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : activeSubsystem === '暖通空调' && activeTertiaryItem === '排风机' ? (
          /* 4. 排风机 (24 Exhaust Fans - Comprehensive Campus Coverage) */
          <div className="space-y-4">
            {/* Top Stat Cards Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-cyan-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">全园区排风设备总数</div>
                  <div className="text-2xl font-bold font-mono text-cyan-300 mt-1">{efSummary.total} <span className="text-xs font-sans text-slate-400 font-normal">台</span></div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                  <Fan className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-emerald-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">正常运行中</div>
                  <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                    {efSummary.running} <span className="text-xs font-sans text-slate-400 font-normal">台</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-amber-500/40 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">待机 / 消防备用</div>
                  <div className="text-2xl font-bold font-mono text-amber-300 mt-1">
                    {efSummary.standby} <span className="text-xs font-sans text-slate-400 font-normal">台</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                  <Clock className="w-5 h-5" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#06122d] border border-slate-700 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs text-slate-400 font-bold">检修 / 维护中</div>
                  <div className="text-2xl font-bold font-mono text-slate-300 mt-1">
                    {efSummary.maintenance} <span className="text-xs font-sans text-slate-400 font-normal">台</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-600 flex items-center justify-center text-slate-400">
                  <Sliders className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Filter Toolbar & Search Bar */}
            <div className="bg-[#06122d] border border-cyan-500/40 rounded-2xl p-4 space-y-3 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Search Input */}
                  <div className="relative">
                    <input
                      type="text"
                      value={efSearchText}
                      onChange={(e) => setEfSearchText(e.target.value)}
                      placeholder="搜索风机名称/编号/位置..."
                      className="w-56 px-3 py-1.5 pl-8 rounded-xl bg-[#030a1c] border border-[#1b448a] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                    />
                    <Fan className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>

                  {/* Zone Filter dropdown */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <span className="font-bold text-slate-400">区域:</span>
                    <select
                      value={efZoneFilter}
                      onChange={(e) => setEfZoneFilter(e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-[#030a1c] border border-[#1b448a] text-cyan-300 font-bold text-xs focus:outline-none focus:border-cyan-400 cursor-pointer"
                    >
                      <option value="全部">全部区域 ({efSummary.total}台)</option>
                      <option value="1号楼">1号楼</option>
                      <option value="2号楼">2号楼</option>
                      <option value="3号楼">3号楼</option>
                      <option value="地下车库">地下车库</option>
                      <option value="公共与服务区">公共与服务区</option>
                    </select>
                  </div>

                  {/* Status Filter dropdown */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <span className="font-bold text-slate-400">状态:</span>
                    <select
                      value={efStatusFilter}
                      onChange={(e) => setEfStatusFilter(e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-[#030a1c] border border-[#1b448a] text-cyan-300 font-bold text-xs focus:outline-none focus:border-cyan-400 cursor-pointer"
                    >
                      <option value="全部">全部状态</option>
                      <option value="运行">仅看运行中</option>
                      <option value="待机">仅看待机</option>
                      <option value="维护">仅看维护</option>
                    </select>
                  </div>
                </div>

                {/* Batch Action Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setExhaustFans(prev => prev.map(f => f.status !== '维护' ? { ...f, power: true, status: '运行', freq: f.freq === 0 ? 50.0 : f.freq } : f));
                      triggerToast('已批量开启全区排风风机');
                    }}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow cursor-pointer transition-all flex items-center gap-1"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>一键开启</span>
                  </button>
                  <button
                    onClick={() => {
                      setExhaustFans(prev => prev.map(f => ({ ...f, power: false, status: '待机', freq: 0.0 })));
                      triggerToast('已一键安全停用全区排风');
                    }}
                    className="px-3 py-1.5 bg-amber-700 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow cursor-pointer transition-all flex items-center gap-1"
                  >
                    <Power className="w-3.5 h-3.5" />
                    <span>一键全停</span>
                  </button>
                  <button
                    onClick={() => {
                      setExhaustFans(prev => prev.map(f => f.status !== '维护' ? { ...f, power: true, status: '运行', freq: 50.0 } : f));
                      triggerToast('已一键下发 50Hz 强排风组指令');
                    }}
                    className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold shadow cursor-pointer transition-all"
                  >
                    一键强排 (50Hz)
                  </button>
                </div>
              </div>
            </div>

            {/* Grid Container for 24 Exhaust Fans */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[calc(100vh-17.5rem)] overflow-y-auto pr-2">
              {filteredExhaustFans
                .map((ef) => (
                  <div key={ef.id} className={`bg-[#06122d] border rounded-2xl p-4 shadow-xl space-y-3 transition-all ${ef.power ? 'border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'border-[#133063] opacity-85'}`}>
                    {/* Header */}
                    <div className="flex justify-between items-start border-b border-[#133063] pb-2.5">
                      <div>
                        <h4 className="text-xs font-bold text-white leading-snug truncate max-w-[150px]" title={ef.name}>{ef.name}</h4>
                        <div className="text-[10px] font-mono text-cyan-400/80 mt-0.5">{ef.code}</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border flex items-center gap-1 ${
                        ef.status === '运行' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                        ef.status === '待机' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                        'bg-slate-700/50 text-slate-300 border-slate-600'
                      }`}>
                        {ef.status === '运行' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
                        {ef.status}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 text-xs font-mono">
                      <div className="flex justify-between text-slate-400">
                        <span className="font-sans">位置:</span>
                        <span className="text-slate-200 font-sans truncate max-w-[130px]" title={ef.location}>{ef.location}</span>
                      </div>

                      {/* Frequency Adjustment Slider */}
                      <div className="space-y-1 bg-[#030a1c] p-2 rounded-xl border border-[#133063]">
                        <div className="flex justify-between text-slate-300">
                          <span className="font-sans text-[11px]">变频频率:</span>
                          <span className="text-cyan-300 font-bold text-[11px]">{ef.freq.toFixed(1)} Hz</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="60"
                          step="0.5"
                          value={ef.freq}
                          disabled={!ef.power}
                          onChange={(e) => {
                            const newFreq = parseFloat(e.target.value);
                            setExhaustFans(prev => prev.map(item => item.id === ef.id ? { ...item, freq: newFreq } : item));
                          }}
                          className="w-full accent-cyan-400 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                        />
                      </div>

                      <div className="flex justify-between text-slate-300">
                        <span className="font-sans">风量 / 温度:</span>
                        <span className="text-slate-200">{ef.airVolume} · <span className="text-cyan-300">{ef.temp}℃</span></span>
                      </div>

                      <div className="flex justify-between text-slate-300">
                        <span className="font-sans">控制模式:</span>
                        <span className="text-cyan-300 font-bold">{ef.mode}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => {
                          const nextPower = !ef.power;
                          setExhaustFans(prev => prev.map(item => {
                            if (item.id === ef.id) {
                              return {
                                ...item,
                                power: nextPower,
                                status: nextPower ? '运行' : '待机',
                                freq: nextPower ? (item.freq === 0 ? 50.0 : item.freq) : 0.0
                              };
                            }
                            return item;
                          }));
                          triggerToast(`${ef.name} 已${nextPower ? '开启运行' : '关机待机'}`);
                        }}
                        className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1 cursor-pointer ${
                          ef.power
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                        }`}
                      >
                        <Power className="w-3.5 h-3.5" />
                        <span>{ef.power ? '运行中' : '点击开启'}</span>
                      </button>

                      <button
                        onClick={() => {
                          setExhaustFans(prev => prev.map(item => item.id === ef.id ? { ...item, power: true, status: '运行', freq: 50.0 } : item));
                          triggerToast(`${ef.name} 已设定为 50Hz 强排`);
                        }}
                        className="px-3 py-1.5 bg-[#062454] hover:bg-[#0a3374] text-cyan-300 border border-cyan-500/60 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
                      >
                        强排
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ) : activeSubsystem === '智慧照明' && activeTertiaryItem === '室内照明' ? (
          /* 5. 室内照明 (10 DALI Circuits) */
          <div className="bg-[#06122d] border border-cyan-500/40 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#133063] pb-3">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-300" />
                  <span>全园区室内智能照明回路群控 ({lightSummary.total}大区域全覆盖)</span>
                </h3>
                <div className="text-[11px] text-slate-400 pl-6">共 {lightSummary.total} 回路 · 已开启 {lightSummary.poweredOn} · 平均亮度 {lightSummary.avgBrightness}% · 当前显示 {filteredLightSummary.total} 回路（已开启 {filteredLightSummary.poweredOn} · 平均亮度 {filteredLightSummary.avgBrightness}%）</div>
              </div>
              <button
                onClick={() => {
                  setIndoorLights(prev => prev.map(l => ({ ...l, power: true })));
                  triggerToast(`全部${lightSummary.total}个室内照明回路已执行一键全开`);
                }}
                className="px-4 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold shadow transition-all"
              >
                一键全开照明
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                value={lightKeyword}
                onChange={(e) => setLightKeyword(e.target.value)}
                placeholder="搜索回路名称或控制模式"
                className="px-3 py-1.5 rounded-xl bg-[#030a1c] border border-[#133063] text-xs text-white placeholder:text-slate-500 outline-none focus:border-amber-400/70 w-56"
              />
              <select
                value={lightModeFilter}
                onChange={(e) => setLightModeFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-xl bg-[#030a1c] border border-[#133063] text-xs text-slate-200 outline-none focus:border-amber-400/70"
              >
                {lightModeOptions.map((mode) => (
                  <option key={mode} value={mode}>{mode === '全部' ? '全部模式' : mode}</option>
                ))}
              </select>
              <select
                value={lightPowerFilter}
                onChange={(e) => setLightPowerFilter(e.target.value as '全部' | '已开启' | '已关闭')}
                className="px-2.5 py-1.5 rounded-xl bg-[#030a1c] border border-[#133063] text-xs text-slate-200 outline-none focus:border-amber-400/70"
              >
                <option value="全部">全部状态</option>
                <option value="已开启">已开启</option>
                <option value="已关闭">已关闭</option>
              </select>
              {(lightKeyword || lightModeFilter !== '全部' || lightPowerFilter !== '全部') && (
                <button
                  onClick={() => { setLightKeyword(''); setLightModeFilter('全部'); setLightPowerFilter('全部'); }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all"
                >
                  清除筛选
                </button>
              )}
            </div>

            <div className="space-y-2.5 max-h-[calc(100vh-16rem)] overflow-y-auto pr-2">
              {filteredIndoorLights.length === 0 && (
                <div className="p-6 rounded-xl bg-[#030a1c] border border-[#133063] text-center text-xs text-slate-400">
                  没有符合筛选条件的室内照明回路
                </div>
              )}
              {filteredIndoorLights.map((light) => (
                <div key={light.id} className="p-3.5 rounded-xl bg-[#030a1c] border border-[#133063] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center">
                      <Lightbulb className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{light.name}</div>
                      <span className="text-[10px] font-mono text-slate-400">回路编码: DALI-CIR-{light.id.replace('l-', '').padStart(2, '0')} · 控制模式: {light.mode}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">亮度调光:</span>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={light.brightness}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setIndoorLights(prev => prev.map(l => l.id === light.id ? { ...l, brightness: val } : l));
                        }}
                        className="w-28 accent-amber-400 cursor-pointer"
                      />
                      <span className="text-xs font-mono text-amber-300 font-bold w-9 text-right">{light.brightness}%</span>
                    </div>

                    <button
                      onClick={() => {
                        setIndoorLights(prev => prev.map(l => l.id === light.id ? { ...l, power: !l.power } : l));
                        triggerToast(`${light.name} 开关状态已切换`);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        light.power ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {light.power ? '已开启 ON' : '已关闭 OFF'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeSubsystem === '运行模式' ? (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-cyan-300">运行模式配置中心</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {modes.map((mode) => (
                <div key={mode.id} className="p-5 rounded-2xl bg-[#06122d] border border-cyan-500/30 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-white">{mode.name}</span>
                    <button
                      onClick={() => {
                        onToggleMode(mode.id);
                        triggerToast(`模式 [${mode.name}] 状态已更新`);
                      }}
                      className={`px-3 py-1 rounded text-xs font-bold ${mode.isEnabled ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'}`}
                    >
                      {mode.isEnabled ? '生效中' : '启用'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-300">{mode.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : activeSubsystem === '定时排程' ? (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-cyan-300">定时排程策略管理</h3>
            <div className="bg-[#06122d] border border-cyan-500/30 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#081d4a] text-cyan-300">
                  <tr>
                    <th className="px-4 py-3">排程名称</th>
                    <th className="px-4 py-3">系统分类</th>
                    <th className="px-4 py-3">时段</th>
                    <th className="px-4 py-3">动作</th>
                    <th className="px-4 py-3 text-right">开关</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#133063] font-mono">
                  {schedules.map((sch) => (
                    <tr key={sch.id} className="hover:bg-[#081b42]">
                      <td className="px-4 py-3 font-sans font-bold text-white">{sch.name}</td>
                      <td className="px-4 py-3 font-sans text-slate-300">{sch.subsystem}</td>
                      <td className="px-4 py-3 text-cyan-300">{sch.timeRange}</td>
                      <td className="px-4 py-3 font-sans text-emerald-400">{sch.action}</td>
                      <td className="px-4 py-3 text-right font-sans">
                        <button onClick={() => onToggleSchedule(sch.id)} className={`px-2.5 py-1 rounded text-xs ${sch.isEnabled ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                          {sch.isEnabled ? '启用中' : '已停用'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-cyan-300">{activeSubsystem} / {activeTertiaryItem}</h3>
            <p className="text-xs text-slate-400">自控联动策略执行中。</p>
          </div>
        )}

      </main>

      {/* ===================== MODALS ===================== */}
      {isAddModeModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#061638] border border-cyan-500/60 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-5 py-4 bg-[#081d4a] border-b border-[#133063] flex items-center justify-between">
              <h3 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                <Plus className="w-4 h-4 text-cyan-400" />
                <span>新增组合式空调运行模式</span>
              </h3>
              <button onClick={() => setIsAddModeModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-semibold">模式名称</label>
                <input
                  type="text"
                  value={modalModeName}
                  onChange={(e) => setModalModeName(e.target.value)}
                  placeholder="例如：冬季深度供暖模式"
                  className="w-full px-3 py-2 bg-[#030a1c] border border-[#1b448a] rounded-xl text-white focus:outline-none focus:border-cyan-400 font-sans"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-slate-300 font-semibold">模式说明与描述</label>
                <textarea
                  value={modalModeDesc}
                  onChange={(e) => setModalModeDesc(e.target.value)}
                  placeholder="请输入该运行模式下的送风、回风控制策略..."
                  rows={3}
                  className="w-full px-3 py-2 bg-[#030a1c] border border-[#1b448a] rounded-xl text-white focus:outline-none focus:border-cyan-400 font-sans resize-none"
                />
              </div>
            </div>
            <div className="px-5 py-3.5 bg-[#040e24] border-t border-[#133063] flex justify-end gap-3">
              <button onClick={() => setIsAddModeModalOpen(false)} className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-bold">取消</button>
              <button onClick={handleAddModeSubmit} className="px-5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow">确认新增</button>
            </div>
          </div>
        </div>
      )}

      {isEditModeModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#061638] border border-cyan-500/60 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-5 py-4 bg-[#081d4a] border-b border-[#133063] flex items-center justify-between">
              <h3 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-cyan-400" />
                <span>修改组合式空调运行模式</span>
              </h3>
              <button onClick={() => setIsEditModeModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-semibold">模式名称</label>
                <input
                  type="text"
                  value={modalModeName}
                  onChange={(e) => setModalModeName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#030a1c] border border-[#1b448a] rounded-xl text-white focus:outline-none focus:border-cyan-400 font-sans"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-slate-300 font-semibold">模式说明与描述</label>
                <textarea
                  value={modalModeDesc}
                  onChange={(e) => setModalModeDesc(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-[#030a1c] border border-[#1b448a] rounded-xl text-white focus:outline-none focus:border-cyan-400 font-sans resize-none"
                />
              </div>
            </div>
            <div className="px-5 py-3.5 bg-[#040e24] border-t border-[#133063] flex justify-end gap-3">
              <button onClick={() => setIsEditModeModalOpen(false)} className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-bold">取消</button>
              <button onClick={handleEditModeSubmit} className="px-5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow">保存修改</button>
            </div>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#061638] border border-red-500/60 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-5 py-4 bg-red-950/80 border-b border-red-500/40 flex items-center justify-between">
              <h3 className="text-sm font-bold text-red-300 flex items-center gap-2">
                <Trash2 className="w-4 h-4 text-red-400" />
                <span>确认删除模式</span>
              </h3>
              <button onClick={() => setIsDeleteModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 text-xs text-slate-300 space-y-2">
              <p>您确定要删除当前选中的运行模式吗？删除后将无法恢复，关联的周期计划将自动解绑。</p>
            </div>
            <div className="px-5 py-3.5 bg-[#040e24] border-t border-[#133063] flex justify-end gap-3">
              <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-bold">取消</button>
              <button onClick={handleDeleteMode} className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow">确认删除</button>
            </div>
          </div>
        </div>
      )}

      {isGroupControlModalOpen && selectedPlanForGroup && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#061638] border border-cyan-500/60 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-5 py-4 bg-[#081d4a] border-b border-[#133063] flex items-center justify-between">
              <h3 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <span>组控数据配置 - {selectedPlanForGroup.name}</span>
              </h3>
              <button onClick={() => setIsGroupControlModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs font-mono">
              <div className="bg-[#030a1c] p-3 rounded-xl border border-[#133063] space-y-2">
                <div className="flex justify-between text-slate-300">
                  <span className="font-sans">计划时段:</span>
                  <span className="text-cyan-300">{selectedPlanForGroup.startTime} ~ {selectedPlanForGroup.endTime}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="font-sans">关联组合式空调总数:</span>
                  <span className="text-cyan-400 font-bold">6 台</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-slate-300">组控送风温度设定 (℃)</span>
                  <input type="number" defaultValue={22.5} className="w-24 px-2 py-1 bg-[#030a1c] border border-cyan-500/40 rounded text-cyan-300 text-right font-bold" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-sans text-slate-300">冷冻水电动调节阀开度 (%)</span>
                  <input type="number" defaultValue={65.0} className="w-24 px-2 py-1 bg-[#030a1c] border border-cyan-500/40 rounded text-cyan-300 text-right font-bold" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-sans text-slate-300">变频风机运行频率 (Hz)</span>
                  <input type="number" defaultValue={48.5} className="w-24 px-2 py-1 bg-[#030a1c] border border-cyan-500/40 rounded text-cyan-300 text-right font-bold" />
                </div>
              </div>
            </div>
            <div className="px-5 py-3.5 bg-[#040e24] border-t border-[#133063] flex justify-end gap-3">
              <button onClick={() => setIsGroupControlModalOpen(false)} className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-bold">关闭</button>
              <button 
                onClick={() => {
                  setIsGroupControlModalOpen(false);
                  triggerToast(`${selectedPlanForGroup.name} 组控数据已成功下发至底层DDC控制器`);
                }} 
                className="px-5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow"
              >
                下发组控指令
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
