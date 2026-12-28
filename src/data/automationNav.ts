import type { AutomationNavCategory, AutomationNavSummary } from '../types/ibms';

// 设备自控侧栏导航：子系统分组与三级菜单集中配置，页面只按配置渲染
export const AUTOMATION_NAV_CATEGORIES: AutomationNavCategory[] = [
  {
    id: 'hvac',
    name: '暖通空调',
    icon: 'wind',
    defaultItem: '组合式空调',
    items: ['组合式空调', '新风机', '送风机', '排风机'],
  },
  {
    id: 'lighting',
    name: '智慧照明',
    icon: 'sun',
    defaultItem: '室内照明',
    items: ['室内照明'],
  },
];

// 默认选中子系统与三级菜单由首个分组配置推导
export const DEFAULT_AUTOMATION_CATEGORY = AUTOMATION_NAV_CATEGORIES[0];
export const DEFAULT_AUTOMATION_ITEM = DEFAULT_AUTOMATION_CATEGORY.defaultItem;

// 侧栏汇总：分组数与三级菜单总数由配置推导，不再写死
export function summarizeAutomationNav(
  categories: AutomationNavCategory[] = AUTOMATION_NAV_CATEGORIES,
): AutomationNavSummary {
  return {
    categoryCount: categories.length,
    itemCount: categories.reduce((sum, category) => sum + category.items.length, 0),
  };
}
