/**
 * 登录页配置：品牌文案、默认账号、校验口径与右侧展示内容。
 * 与 LoginView 原内联文案口径一致，页面只负责渲染与交互状态。
 */
import type { FormFieldConfig, LoginConfig } from '../types/ibms';

export const LOGIN_CONFIG: LoginConfig = {
  systemName: '园区智能管控系统',
  systemNameEn: 'CAMPUS INTELLIGENT CONTROL SYSTEM',
  welcomeTitle: '欢迎登录系统',
  welcomeSubtitle: '请输入您的管理账号和密码访问全域智能管控平台',
  loginTabLabel: '账号密码登录',
  defaultUsername: 'adimin',
  defaultPassword: 'admin123',
  validUsername: 'adimin',
  validPassword: 'admin123',
  defaultRememberMe: true,
  loginDelayMs: 400,
  usernameLabel: '账号 / 工号',
  usernamePlaceholder: '请输入账号',
  passwordLabel: '密码',
  passwordPlaceholder: '请输入密码',
  rememberLabel: '记住密码',
  forgotLabel: '忘记密码？',
  submitLabel: '登录',
  loadingLabel: '登录中...',
  emptyUsernameMessage: '请输入登录账号',
  emptyPasswordMessage: '请输入登录密码',
  invalidCredentialsMessage: '账号或密码错误，仅允许账号 adimin 且密码为 admin123 登录',
  footerBadges: [
    { id: 'control', label: '7×24h 智能管控' },
    { id: 'iot', label: 'IoT 传感器联动' },
    { id: 'twin', label: '3D 数字孪生' },
  ],
  copyright: '© 2026 智慧园区综合管理平台 IBMS System. All Rights Reserved.',
  heroImageSrc: '/src/assets/images/smart_park_login_hero_1794115095796.jpg',
  heroImageAlt: '智慧园区 3D 数字孪生',
  heroFallbackSrc: '/assets/aistudio/image_083a1294.png',
  telemetryStatusLabel: '园区系统运行状态：正常',
  deviceOnlineRateLabel: '设备在线率：',
  deviceOnlineRate: '99.4%',
  heroBadge: 'Next-Gen Smart Campus Solution',
  heroTitle: '全域感知 · 3D 数字孪生 · 协同调度',
  heroDescription:
    '基于物联网与 AI 告警引擎，实现园区变配电、给排水、暖通空调、照明、安防门禁与环境监测的万物互联与一站式图形化控制。',
  featureCards: [
    { id: 'twin', title: '3D 数字孪生感知', description: '楼层可视化建模与全息监控' },
    { id: 'energy', title: '全域能耗双控', description: '水电气暖实时采集与超标预警' },
    { id: 'security', title: '智能安防联动', description: 'AI 视频巡检与工单闭环处理' },
  ],
  forgotTitle: '重置密码提示',
  forgotDescription: '为保障园区系统安全，管理员密码重置请联系园区 IT 运维中心或值班主管。',
  serviceHotlineLabel: '服务热线: ',
  serviceHotline: '010-88889999',
  forgotConfirmLabel: '我知道了',
};

/** 登录表单字段清单：与 LOGIN_CONFIG 标签/占位同源，必填进度由此推导。 */
export const LOGIN_FORM_FIELDS: FormFieldConfig[] = [
  { id: 'username', label: LOGIN_CONFIG.usernameLabel, placeholder: LOGIN_CONFIG.usernamePlaceholder, required: true },
  { id: 'password', label: LOGIN_CONFIG.passwordLabel, placeholder: LOGIN_CONFIG.passwordPlaceholder, required: true },
];

export const LOGIN_FORM_TEXT = {
  progressLabel: '必填项已填写',
  showPasswordLabel: '显示密码',
  hidePasswordLabel: '隐藏密码',
};

/**
 * 校验登录账号与密码：通过返回 null，否则返回配置中的错误提示文案。
 * 仅允许配置中的账号与密码登录，其他均拒绝。
 */
export function validateLogin(username: string, password: string): string | null {
  if (!username.trim()) return LOGIN_CONFIG.emptyUsernameMessage;
  if (!password) return LOGIN_CONFIG.emptyPasswordMessage;
  if (username.trim() !== LOGIN_CONFIG.validUsername || password !== LOGIN_CONFIG.validPassword) {
    return LOGIN_CONFIG.invalidCredentialsMessage;
  }
  return null;
}
