/**
 * 表单填写进度汇总：派单、告警处置与登录三处表单共用。
 * 字段清单（标签/占位/必填）由各表单配置模块维护，这里只按
 * 当前值推导已填数、必填完成数与缺失的必填标签，组件不写死计数。
 */
import type { FormFieldConfig, FormProgressSummary } from '../types/ibms';

/** 按字段配置与当前值汇总填写进度；空白字符串视为未填。 */
export function summarizeFormProgress(
  fields: FormFieldConfig[],
  values: Record<string, string>,
): FormProgressSummary {
  const isFilled = (field: FormFieldConfig) =>
    (values[field.id] ?? '').trim().length > 0;
  const requiredFields = fields.filter((field) => field.required);
  const filled = fields.filter(isFilled).length;
  const requiredFilled = requiredFields.filter(isFilled).length;
  return {
    total: fields.length,
    filled,
    requiredTotal: requiredFields.length,
    requiredFilled,
    missingRequiredLabels: requiredFields
      .filter((field) => !isFilled(field))
      .map((field) => field.label),
    percent: fields.length === 0 ? 100 : Math.round((filled / fields.length) * 100),
    requiredComplete: requiredFilled === requiredFields.length,
  };
}

/** 取某个字段配置，缺失时回退为仅含 id 的占位，避免渲染时报错。 */
export function getFormField(
  fields: FormFieldConfig[],
  id: string,
): FormFieldConfig {
  return fields.find((field) => field.id === id) ?? { id, label: id };
}
