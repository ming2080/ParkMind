import React, { useState } from 'react';
import { 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  Send, 
  FileCheck, 
  MapPin, 
  Clock, 
  ShieldAlert,
  HelpCircle
} from 'lucide-react';
import { AlarmItem, AlarmStatus } from '../types/ibms';
import { ALARM_HANDLE_CONFIG, ALARM_LEVEL_TONES } from '../data/headerConfig';
import { summarizeFormProgress } from '../data/formProgress';

interface AlarmHandleModalProps {
  alarm: AlarmItem | null;
  onClose: () => void;
  onConfirmStatus: (alarmId: string, newStatus: AlarmStatus, remark: string) => void;
  onConvertToWorkOrder: (alarm: AlarmItem) => void;
  onLocateDevice: (deviceId: string) => void;
}

export const AlarmHandleModal: React.FC<AlarmHandleModalProps> = ({
  alarm,
  onClose,
  onConfirmStatus,
  onConvertToWorkOrder,
  onLocateDevice
}) => {
  if (!alarm) return null;

  const [selectedStatus, setSelectedStatus] = useState<AlarmStatus>(alarm.status);
  const [remark, setRemark] = useState<string>(alarm.remark || '');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const selectedOption = ALARM_HANDLE_CONFIG.statusOptions.find(
    (option) => option.status === selectedStatus,
  );
  const remarkProgress = summarizeFormProgress(
    [{ id: 'remark', label: ALARM_HANDLE_CONFIG.remarkLabel }],
    { remark },
  );

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      onConfirmStatus(alarm.id, selectedStatus, remark);
      setIsSubmitting(false);
      onClose();
    }, ALARM_HANDLE_CONFIG.submitDelayMs);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-800/40">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className={`w-5 h-5 ${ALARM_LEVEL_TONES[alarm.level].iconClass}`} />
            <div>
              <div className="text-base font-bold text-white flex items-center gap-2">
                <span>{ALARM_HANDLE_CONFIG.title}</span>
                <span className="text-xs font-mono text-slate-400">{alarm.code}</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[70vh]">
          {/* Card info */}
          <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${ALARM_LEVEL_TONES[alarm.level].badgeClass}`}>
                {alarm.level}告警 · {alarm.subsystem}
              </span>
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{alarm.triggerTime}</span>
              </span>
            </div>

            <div className="text-sm font-semibold text-white">
              {alarm.deviceName} ({alarm.deviceCode})
            </div>

            <div className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
              {alarm.content}
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{alarm.location}</span>
              </div>
              <button
                onClick={() => {
                  onLocateDevice(alarm.deviceId);
                  onClose();
                }}
                className="text-blue-400 hover:text-blue-300 underline font-medium"
              >
                {ALARM_HANDLE_CONFIG.locateLabel}
              </button>
            </div>
          </div>

          {/* Quick convert to Work Order */}
          <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-700/40 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-blue-300">{ALARM_HANDLE_CONFIG.convertTitle}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {ALARM_HANDLE_CONFIG.convertDescription}
              </div>
            </div>
            <button
              onClick={() => {
                onConvertToWorkOrder(alarm);
                onClose();
              }}
              className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 flex items-center gap-1 transition-colors shrink-0 ml-3"
            >
              <span>{ALARM_HANDLE_CONFIG.convertLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Status selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              {ALARM_HANDLE_CONFIG.statusLabel}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {ALARM_HANDLE_CONFIG.selectableStatuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`py-2 px-3 rounded-lg text-xs font-medium border text-center transition-all ${
                    selectedStatus === status
                      ? 'bg-blue-600/30 border-blue-500 text-white shadow-sm'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
            {selectedOption && (
              <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                {selectedOption.status}：{selectedOption.description}
              </p>
            )}
          </div>

          {/* Quick remark templates */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              {ALARM_HANDLE_CONFIG.quickRemarkLabel}
            </label>
            <div className="flex flex-wrap gap-2">
              {ALARM_HANDLE_CONFIG.quickRemarks.map((template) => (
                <button
                  key={template}
                  onClick={() => setRemark(template)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] border text-left transition-all ${
                    remark === template
                      ? 'bg-blue-600/30 border-blue-500 text-white'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {template}
                </button>
              ))}
            </div>
          </div>

          {/* Remark Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {ALARM_HANDLE_CONFIG.remarkLabel}
            </label>
            <textarea
              rows={3}
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              placeholder={ALARM_HANDLE_CONFIG.remarkPlaceholder}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
            <p className="mt-1.5 text-right text-[11px] text-slate-500">
              {remarkProgress.filled > 0 ? `已填写 ${remark.trim().length} 字` : '尚未填写处置结论'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-800/30 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
          >
            {ALARM_HANDLE_CONFIG.cancelLabel}
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-lg shadow-blue-600/30 transition-all disabled:opacity-50"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isSubmitting ? ALARM_HANDLE_CONFIG.submittingLabel : ALARM_HANDLE_CONFIG.submitLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
