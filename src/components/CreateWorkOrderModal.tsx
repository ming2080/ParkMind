import React, { useState } from 'react';
import {
  X,
  Wrench,
  Send,
  AlertCircle
} from 'lucide-react';
import {
  WorkOrderItem,
  WorkOrderType,
  WorkOrderPriority,
  WorkOrderPriorityTone,
  SubsystemType
} from '../types/ibms';
import {
  WORK_ORDER_ASSIGNEES,
  WORK_ORDER_FORM_DEFAULTS,
  WORK_ORDER_FORM_FIELDS,
  WORK_ORDER_FORM_TEXT,
  WORK_ORDER_PRIORITIES,
  WORK_ORDER_TYPES,
  getRecommendedAssignee,
  getWorkOrderSubsystemOptions,
} from '../data/workOrderForm';
import { getFormField, summarizeFormProgress } from '../data/formProgress';

const PRIORITY_ACTIVE_CLASS: Record<WorkOrderPriorityTone, string> = {
  danger: 'bg-red-600 text-white border-red-500',
  warning: 'bg-amber-600 text-white border-amber-500',
  primary: 'bg-blue-600 text-white border-blue-500',
};

interface CreateWorkOrderModalProps {
  initialData?: Partial<WorkOrderItem> | null;
  onClose: () => void;
  onSubmit: (newOrder: WorkOrderItem) => void;
}

export const CreateWorkOrderModal: React.FC<CreateWorkOrderModalProps> = ({
  initialData,
  onClose,
  onSubmit
}) => {
  const defaultSubsystem: SubsystemType =
    (initialData?.subsystem as SubsystemType) || WORK_ORDER_FORM_DEFAULTS.subsystem;
  const defaultType: WorkOrderType =
    (initialData?.type as WorkOrderType) || WORK_ORDER_FORM_DEFAULTS.type;
  const defaultPriority: WorkOrderPriority =
    (initialData?.priority as WorkOrderPriority) || WORK_ORDER_FORM_DEFAULTS.priority;

  const [title, setTitle] = useState<string>(initialData?.title || '');
  const [type, setType] = useState<WorkOrderType>(defaultType);
  const [subsystem, setSubsystem] = useState<SubsystemType>(defaultSubsystem);
  const [deviceCode, setDeviceCode] = useState<string>(initialData?.deviceCode || '');
  const [deviceName, setDeviceName] = useState<string>(initialData?.deviceName || '');
  const [location, setLocation] = useState<string>(
    initialData?.location || WORK_ORDER_FORM_DEFAULTS.location,
  );
  const [priority, setPriority] = useState<WorkOrderPriority>(defaultPriority);
  // 未带入指派人时按所属系统推荐，避免系统与责任工程师不匹配
  const [assignee, setAssignee] = useState<string>(
    initialData?.assignee || getRecommendedAssignee(defaultSubsystem),
  );
  const [description, setDescription] = useState<string>(initialData?.description || '');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const subsystemOptions = getWorkOrderSubsystemOptions(subsystem, assignee);
  const assigneeOptions = WORK_ORDER_ASSIGNEES.includes(assignee)
    ? WORK_ORDER_ASSIGNEES
    : [assignee, ...WORK_ORDER_ASSIGNEES];
  const recommendedAssignee =
    subsystemOptions.find((item) => item.subsystem === subsystem)
      ?.recommendedAssignee ?? getRecommendedAssignee(subsystem);

  const field = (id: string) => getFormField(WORK_ORDER_FORM_FIELDS, id);
  const progress = summarizeFormProgress(WORK_ORDER_FORM_FIELDS, {
    title, type, subsystem, deviceCode, deviceName, location, priority, assignee, description,
  });

  // 切换所属系统时联动匹配该系统的推荐责任工程师，仍可再手动改选
  const handleSubsystemChange = (next: SubsystemType) => {
    setSubsystem(next);
    setAssignee(getRecommendedAssignee(next));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!progress.requiredComplete) {
      setErrorMsg(
        progress.missingRequiredLabels[0] === field('title').label
          ? WORK_ORDER_FORM_DEFAULTS.titleRequiredMessage
          : WORK_ORDER_FORM_DEFAULTS.deviceNameRequiredMessage,
      );
      return;
    }

    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const timeStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const codeRand = Math.floor(100 + Math.random() * 900);
    const newCode = `WO-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${codeRand}`;

    const newOrder: WorkOrderItem = {
      id: `wo-${Date.now()}`,
      code: newCode,
      title: title.trim(),
      type: type,
      subsystem: subsystem,
      deviceCode: deviceCode.trim() || WORK_ORDER_FORM_DEFAULTS.fallbackDeviceCode,
      deviceName: deviceName.trim(),
      location: location.trim(),
      priority: priority,
      reporter: WORK_ORDER_FORM_DEFAULTS.reporter,
      reportTime: timeStr,
      assignee: assignee,
      status: WORK_ORDER_FORM_DEFAULTS.status,
      description: description.trim() || WORK_ORDER_FORM_DEFAULTS.fallbackDescription
    };

    onSubmit(newOrder);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-800/40">
          <div className="flex items-center gap-2.5">
            <Wrench className="w-5 h-5 text-blue-400" />
            <span className="text-base font-bold text-white">{WORK_ORDER_FORM_TEXT.title}</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[75vh]">
          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span className="shrink-0">
              {WORK_ORDER_FORM_TEXT.progressLabel} {progress.filled}/{progress.total}
              {' · '}{WORK_ORDER_FORM_TEXT.requiredLabel} {progress.requiredFilled}/{progress.requiredTotal}
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${progress.requiredComplete ? 'bg-emerald-500' : 'bg-blue-500'}`}
                style={{ width: `${progress.percent}%` }}
              />
            </div>
            <span className="font-mono shrink-0">{progress.percent}%</span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {field('title').label} <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={field('title').placeholder}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {field('type').label}
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as WorkOrderType)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                {WORK_ORDER_TYPES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {field('subsystem').label}
              </label>
              <select
                value={subsystem}
                onChange={(e) => handleSubsystemChange(e.target.value as SubsystemType)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                {subsystemOptions.map((item) => (
                  <option key={item.subsystem} value={item.subsystem}>
                    {item.subsystem}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {field('deviceCode').label}
              </label>
              <input
                type="text"
                value={deviceCode}
                onChange={(e) => setDeviceCode(e.target.value)}
                placeholder={field('deviceCode').placeholder}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              >
              </input>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {field('deviceName').label} <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                required
                value={deviceName}
                onChange={(e) => setDeviceName(e.target.value)}
                placeholder={field('deviceName').placeholder}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {field('location').label}
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={field('location').placeholder}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {field('priority').label}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {WORK_ORDER_PRIORITIES.map(({ priority: item, tone }) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setPriority(item)}
                    className={`py-1.5 rounded-lg text-xs font-medium border text-center transition-all ${
                      priority === item
                        ? PRIORITY_ACTIVE_CLASS[tone]
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {field('assignee').label}
              </label>
              <select
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                {assigneeOptions.map((eng) => (
                  <option key={eng} value={eng}>{eng}</option>
                ))}
              </select>
              <p className="mt-1.5 text-[11px] text-slate-500">
                {subsystem}推荐：{recommendedAssignee}
                {assignee !== recommendedAssignee ? '（已手动调整）' : ''}
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {field('description').label}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={field('description').placeholder}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Footer inside form */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
            {!progress.requiredComplete && (
              <span className="mr-auto text-[11px] text-amber-300">
                {WORK_ORDER_FORM_TEXT.missingPrefix}{progress.missingRequiredLabels.join('、')}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
            >
              {WORK_ORDER_FORM_TEXT.cancelLabel}
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-lg shadow-blue-600/30 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{WORK_ORDER_FORM_TEXT.submitLabel}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
