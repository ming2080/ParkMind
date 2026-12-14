/**
 * 人员数据：系统管理-人员配置-人员列表页的人员档案。
 * 演示数据与 SystemView 内的人员列表口径一致，人员总数、在职/离职数、男女数与手机登录启用数均由数据算出。
 */
import type { StaffRecord, StaffSummary } from '../types/ibms';

export const STAFF: StaffRecord[] = [
    { id: 'stf-1', name: '刘卫军', avatar: '/assets/images/chinese_man1.jpg', dept: '工程部', gender: '男', idCard: '430423198503038231', phone: '13242772221', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-2', name: '刘卫军', avatar: '/assets/images/chinese_man2.jpg', dept: '工程部', gender: '男', idCard: '430423198803128232', phone: '13823167888', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-3', name: '张小明', avatar: '/assets/images/chinese_man3.jpg', dept: '安保部', gender: '男', idCard: '431423198707058231', phone: '12567567988', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-4', name: '李大军', avatar: '/assets/images/chinese_man4.jpg', dept: '安保部', gender: '男', idCard: '431423199701057233', phone: '13111567985', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-5', name: '张工', avatar: '/assets/images/chinese_man1.jpg', dept: '调度指挥中心', gender: '男', idCard: '430423198605151234', phone: '13911223344', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-6', name: '王燕', avatar: '/assets/images/chinese_woman1.jpg', dept: '行政综合后勤部', gender: '女', idCard: '430423199208203344', phone: '13822334455', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-7', name: '陈志强', avatar: '/assets/images/chinese_man2.jpg', dept: '工程部', gender: '男', idCard: '430423198911124455', phone: '13733445566', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-8', name: '赵金花', avatar: '/assets/images/chinese_woman2.jpg', dept: '工程部', gender: '女', idCard: '430423199403065566', phone: '13644556677', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-9', name: '周明', avatar: '/assets/images/chinese_man3.jpg', dept: '工程部', gender: '男', idCard: '430423198307186677', phone: '13555667788', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-10', name: '孙立新', avatar: '/assets/images/chinese_man4.jpg', dept: '工程部', gender: '男', idCard: '430423199009097788', phone: '13466778899', status: '离职', enablePhoneLogin: '禁止', password: '******' },
    { id: 'stf-11', name: '钱文波', avatar: '/assets/images/chinese_man1.jpg', dept: '安保部', gender: '男', idCard: '430423198712258899', phone: '13377889900', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-12', name: '吴丽', avatar: '/assets/images/chinese_woman3.jpg', dept: '安保部', gender: '女', idCard: '430423199504149900', phone: '13288990011', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-13', name: '郑海清', avatar: '/assets/images/chinese_man2.jpg', dept: '工程一队', gender: '男', idCard: '430423198805201122', phone: '13811223344', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-14', name: '冯秀兰', avatar: '/assets/images/chinese_woman1.jpg', dept: '行政综合后勤部', gender: '女', idCard: '430423199307152233', phone: '13722334455', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-15', name: '陈建国', avatar: '/assets/images/chinese_man3.jpg', dept: '暖通维保工程队', gender: '男', idCard: '430423198402103344', phone: '13633445566', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-16', name: '褚梅美', avatar: '/assets/images/chinese_woman2.jpg', dept: '调度指挥中心', gender: '女', idCard: '430423199609184455', phone: '13544556677', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-17', name: '卫宏伟', avatar: '/assets/images/chinese_man4.jpg', dept: '变配电工程组', gender: '男', idCard: '430423198211255566', phone: '13455667788', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-18', name: '蒋丽华', avatar: '/assets/images/chinese_woman3.jpg', dept: '安保二队', gender: '女', idCard: '430423199104086677', phone: '13366778899', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-19', name: '沈长青', avatar: '/assets/images/chinese_man1.jpg', dept: '工程一队', gender: '男', idCard: '430423198908307788', phone: '13277889900', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-20', name: '韩雪', avatar: '/assets/images/chinese_woman1.jpg', dept: '行政综合后勤部', gender: '女', idCard: '430423199412128899', phone: '13188990011', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-21', name: '杨光耀', avatar: '/assets/images/chinese_man2.jpg', dept: '安保二队', gender: '男', idCard: '430423198606069900', phone: '13099001122', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-22', name: '朱胜强', avatar: '/assets/images/chinese_man3.jpg', dept: '暖通维保工程队', gender: '男', idCard: '430423199010201011', phone: '13900112233', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-23', name: '秦红霞', avatar: '/assets/images/chinese_woman2.jpg', dept: '变配电工程组', gender: '女', idCard: '430423199301152122', phone: '13811223355', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-24', name: '尤勇', avatar: '/assets/images/chinese_man4.jpg', dept: '调度指挥中心', gender: '男', idCard: '430423198703223233', phone: '13722334466', status: '在职', enablePhoneLogin: '启用', password: '******' },
    { id: 'stf-25', name: '许天明', avatar: '/assets/images/chinese_man1.jpg', dept: '工程部', gender: '男', idCard: '430423198509104344', phone: '13633445577', status: '在职', enablePhoneLogin: '启用', password: '******' },
];

// 人员汇总：人员总数、在职/离职数、男女数与手机登录启用数由人员列表推导，增删人员后联动更新
export function calcStaffSummary(list: StaffRecord[]): StaffSummary {
  return {
    totalStaff: list.length,
    activeStaff: list.filter(s => s.status === '在职').length,
    resignedStaff: list.filter(s => s.status === '离职').length,
    maleStaff: list.filter(s => s.gender === '男').length,
    femaleStaff: list.filter(s => s.gender === '女').length,
    phoneLoginEnabled: list.filter(s => s.enablePhoneLogin === '启用').length,
  };
}

// 人员查询：按所属部门、性别与姓名关键字真实过滤
export function filterStaff(list: StaffRecord[], dept: string, gender: string, nameKeyword: string): StaffRecord[] {
  return list.filter(s => {
    if (dept !== '全部' && s.dept !== dept) return false;
    if (gender !== '全部' && s.gender !== gender) return false;
    if (nameKeyword.trim() && !s.name.includes(nameKeyword.trim())) return false;
    return true;
  });
}
