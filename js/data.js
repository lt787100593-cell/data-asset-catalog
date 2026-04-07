// ========================================
// 高校数据资源目录 - 模拟数据
// ========================================

const MOCK_DATA = {

  // ---- 当前用户 ----
  currentUser: {
    id: 'USR_001',
    name: '刘韬',
    email: 'lt@university.edu.cn',
    phone: '13800138001',
    role: 'admin', // student | teacher | admin
    roleName: '数据管理员',
    department: '数据治理中心',
    college: '信息化建设与管理处',
    avatar: '刘'
  },

  // 用户切换列表（演示用）
  users: [
    { id: 'USR_001', name: '刘韬', email: 'lt@university.edu.cn', role: 'admin', roleName: '数据管理员', avatar: '刘', department: '数据治理中心' },
    { id: 'USR_002', name: '张伟', email: 'zw@university.edu.cn', role: 'teacher', roleName: '教师', avatar: '张', department: '计算机学院' },
    { id: 'USR_003', name: '王小红', email: 'wxh@university.edu.cn', role: 'student', roleName: '学生', avatar: '王', department: '计算机学院2022级' }
  ],

  // ---- 数据主题分类（两大一级：数据表 / 指标中心）----
  // 注：count 为实际已发布资产数；0 表示规划中，尚未发布
  categories: [
    {
      id: 'CAT_TABLES', name: '数据表', icon: 'table', count: { tables: 13, metrics: 0 }, isTableRoot: true,
      children: [
        {
          id: 'CAT_01', name: '学生服务', icon: 'users', count: { tables: 4, metrics: 0 },
          children: [
            { id: 'CAT_01_01', name: '学业预警', icon: 'alert', count: { tables: 1, metrics: 0 }, children: [] },
            { id: 'CAT_01_02', name: '奖助学金', icon: 'award', count: { tables: 1, metrics: 0 }, children: [] },
            { id: 'CAT_01_03', name: '成绩管理', icon: 'trending', count: { tables: 1, metrics: 0 }, children: [] },
            { id: 'CAT_01_04', name: '宿舍管理', icon: 'home', count: { tables: 0, metrics: 0 }, children: [] }
          ]
        },
        {
          id: 'CAT_02', name: '教学管理', icon: 'book', count: { tables: 3, metrics: 0 },
          children: [
            { id: 'CAT_02_01', name: '课程管理', icon: 'book', count: { tables: 0, metrics: 0 }, children: [] },
            { id: 'CAT_02_02', name: '选课统计', icon: 'list', count: { tables: 1, metrics: 0 }, children: [] },
            { id: 'CAT_02_03', name: '成绩分析', icon: 'trending', count: { tables: 0, metrics: 0 }, children: [] },
            { id: 'CAT_02_04', name: '教学评估', icon: 'star', count: { tables: 0, metrics: 0 }, children: [] }
          ]
        },
        {
          id: 'CAT_03', name: '科研创新', icon: 'flask', count: { tables: 1, metrics: 0 },
          children: [
            { id: 'CAT_03_01', name: '科研项目', icon: 'flask', count: { tables: 1, metrics: 0 }, children: [] },
            { id: 'CAT_03_02', name: '论文发表', icon: 'file', count: { tables: 0, metrics: 0 }, children: [] },
            { id: 'CAT_03_03', name: '专利申请', icon: 'bulb', count: { tables: 0, metrics: 0 }, children: [] },
            { id: 'CAT_03_04', name: '学科建设', icon: 'grid', count: { tables: 0, metrics: 0 }, children: [] }
          ]
        },
        {
          id: 'CAT_04', name: '校园运营', icon: 'building', count: { tables: 2, metrics: 0 },
          children: [
            { id: 'CAT_04_01', name: '能源消耗', icon: 'zap', count: { tables: 0, metrics: 0 }, children: [] },
            { id: 'CAT_04_02', name: '食堂运营', icon: 'coffee', count: { tables: 1, metrics: 0 }, children: [] },
            { id: 'CAT_04_03', name: '图书馆使用', icon: 'book', count: { tables: 1, metrics: 0 }, children: [] },
            { id: 'CAT_04_04', name: '后勤管理', icon: 'tool', count: { tables: 0, metrics: 0 }, children: [] }
          ]
        },
        {
          id: 'CAT_05', name: '财务预算', icon: 'money', count: { tables: 0, metrics: 0 },
          children: [
            { id: 'CAT_05_01', name: '预算执行', icon: 'bar', count: { tables: 0, metrics: 0 }, children: [] },
            { id: 'CAT_05_02', name: '收费管理', icon: 'credit', count: { tables: 0, metrics: 0 }, children: [] },
            { id: 'CAT_05_03', name: '资产管理', icon: 'box', count: { tables: 0, metrics: 0 }, children: [] }
          ]
        },
        {
          id: 'CAT_06', name: '招生就业', icon: 'group', count: { tables: 3, metrics: 0 },
          children: [
            { id: 'CAT_06_01', name: '招生数据', icon: 'inbox', count: { tables: 1, metrics: 0 }, children: [] },
            { id: 'CAT_06_02', name: '就业统计', icon: 'briefcase', count: { tables: 2, metrics: 0 }, children: [] },
            { id: 'CAT_06_03', name: '双选会管理', icon: 'handshake', count: { tables: 0, metrics: 0 }, children: [] }
          ]
        },
        {
          id: 'CAT_08', name: '教职工管理', icon: 'person', count: { tables: 0, metrics: 0 },
          children: [
            { id: 'CAT_08_01', name: '人事信息', icon: 'person', count: { tables: 0, metrics: 0 }, children: [] },
            { id: 'CAT_08_02', name: '薪酬绩效', icon: 'bar', count: { tables: 0, metrics: 0 }, children: [] },
            { id: 'CAT_08_03', name: '培训发展', icon: 'target', count: { tables: 0, metrics: 0 }, children: [] }
          ]
        }
      ]
    },
    {
      id: 'CAT_METRICS', name: '指标中心', icon: 'metric', count: { tables: 0, metrics: 10 }, isMetricRoot: true,
      children: [
        { id: 'CAT_M_01', name: '学生类指标', icon: 'metric', count: { tables: 0, metrics: 1 }, children: [] },
        { id: 'CAT_M_02', name: '教学类指标', icon: 'metric', count: { tables: 0, metrics: 3 }, children: [] },
        { id: 'CAT_M_03', name: '科研类指标', icon: 'metric', count: { tables: 0, metrics: 2 }, children: [] },
        { id: 'CAT_M_04', name: '运营类指标', icon: 'metric', count: { tables: 0, metrics: 2 }, children: [] },
        { id: 'CAT_M_05', name: '招就类指标', icon: 'metric', count: { tables: 0, metrics: 2 }, children: [] }
      ]
    }
  ],

  // ---- 数据资产列表 ----
  assets: [
    // =============== 数据表 ===============
    {
      id: 'TBL_001',
      name: '学生学业成绩表',
      type: 'table',
      subType: 'base', // base | dim | derived
      categoryId: 'CAT_01_03',
      categoryPath: '学生服务 / 成绩分析',
      desc: '记录学生每学期所有课程的学业成绩、学分及绩点数据，为学业预警、综测排名等提供基础数据支撑',
      tags: ['热门', '隐私数据', '基础表'],
      updateFreq: '学期更新',
      lastUpdate: '2026-03-28',
      fieldCount: 28,
      rowCount: '约120万+ 行',
      hotScore: 4.8,
      hotCount: 5200,
      createdAt: '2023-09-01',
      owner: '教务处',
      ownerContact: 'jwc@university.edu.cn',
      ownerPhone: '010-12345678',
      timeGranularity: '学期',
      dataSource: '教务综合管理系统',
      storageLocation: 'hive://dw/student/score',
      dataFormat: 'Parquet',
      retention: '保留10年',
      hasPrivacy: true,
      accessLevel: 'college',
      usageScenario: '可用于学生学业预警、学业帮扶、教学质量评估、综合测评排名等场景',
      businessRules: '成绩>=60为及格，课程绩点 = (成绩-60)/10 + 1（最低1.0，最高4.0），非选修课不及格标记为挂科',
      userHasAccess: true,
      upstream: ['ERP_教务系统', 'ODS_选课记录表'],
      downstream: ['学业预警学生名单数据集', '学业预警率指标', '各学院毕业率统计数据集'],
      previewData: {
        columns: ['学生号', '姓名', '学院', '专业', '课程号', '课程名', '成绩', '学分', '绩点', '学期'],
        types:   ['🔢',    '📝',   '📝',   '📝',   '🔢',    '📝',    '🔢',   '🔢',   '🔢',  '📅'],
        rows: [
          ['2023010001', '张三', '计算机学院', '计算机科学', 'CS101', '数据结构', 88, 3, 3.6, '2025秋'],
          ['2023010002', '李四', '计算机学院', '软件工程', 'CS101', '数据结构', 72, 3, 2.4, '2025秋'],
          ['2023010003', '王五', '电子工程学院', '通信工程', 'EE201', '模拟电路', 91, 4, 4.0, '2025秋'],
          ['2023020001', '赵六', '数学学院', '应用数学', 'MA101', '高等数学', 65, 5, 1.0, '2025秋'],
          ['2023020002', '孙七', '数学学院', '统计学', 'MA102', '线性代数', 55, 4, 0, '2025秋'],
          ['2023030001', '周八', '物理学院', '物理学', 'PH101', '大学物理', 79, 4, 2.6, '2025秋'],
          ['2023040001', '吴九', '化学学院', '化学', 'CH101', '无机化学', 83, 4, 3.2, '2025秋'],
          ['2023050001', '郑十', '生命学院', '生物科学', 'BIO101', '细胞生物学', 95, 4, 4.0, '2025秋'],
        ]
      }
    },
    {
      id: 'TBL_002',
      name: '学生选课管理表',
      type: 'table',
      subType: 'base',
      categoryId: 'CAT_02_02',
      categoryPath: '教学管理 / 选课统计',
      desc: '记录每学期学生的选课信息，包含课程选择、退课、停课等全流程数据',
      tags: ['基础表', '高频更新'],
      updateFreq: '日更新',
      lastUpdate: '2026-04-06',
      fieldCount: 22,
      rowCount: '约500万+ 行',
      hotScore: 4.2,
      hotCount: 3100,
      createdAt: '2023-09-01',
      owner: '教务处',
      ownerContact: 'jwc@university.edu.cn',
      ownerPhone: '010-12345678',
      timeGranularity: '学期',
      dataSource: '教务综合管理系统',
      storageLocation: 'hive://dw/student/course_sel',
      dataFormat: 'ORC',
      retention: '保留10年',
      hasPrivacy: false,
      accessLevel: 'college',
      usageScenario: '选课统计、课程资源分析、选课行为分析',
      businessRules: '同一学生同一课程只能选一次，退课时限为开课后第2周',
      userHasAccess: true,
      upstream: ['ERP_教务系统'],
      downstream: ['学业预警学生名单数据集', '课程热度统计数据集'],
      previewData: {
        columns: ['学生号', '课程号', '课程名', '学院', '学期', '选课时间', '状态'],
        types:   ['🔢', '🔢', '📝', '📝', '📅', '📅', '📝'],
        rows: [
          ['2023010001', 'CS201', '算法设计', '计算机学院', '2025秋', '2025-09-01', '已选'],
          ['2023010002', 'CS201', '算法设计', '计算机学院', '2025秋', '2025-09-01', '已选'],
          ['2023020001', 'CS201', '算法设计', '数学学院', '2025秋', '2025-09-02', '已退'],
          ['2023010003', 'EE301', '信号处理', '电子工程学院', '2025秋', '2025-09-01', '已选'],
        ]
      }
    },
    {
      id: 'TBL_003',
      name: '学生奖助学金记录表',
      type: 'table',
      subType: 'base',
      categoryId: 'CAT_01_02',
      categoryPath: '学生服务 / 奖助学金',
      desc: '记录学生历年获得各类奖学金、助学金、困难补贴等资助信息',
      tags: ['隐私数据', '敏感数据', '月更新'],
      updateFreq: '月更新',
      lastUpdate: '2026-03-31',
      fieldCount: 18,
      rowCount: '约20万+ 行',
      hotScore: 3.9,
      hotCount: 1200,
      createdAt: '2023-09-01',
      owner: '学生工作部',
      ownerContact: 'xgb@university.edu.cn',
      ownerPhone: '010-12345679',
      timeGranularity: '学年',
      dataSource: '学工管理系统',
      storageLocation: 'hive://dw/student/scholarship',
      dataFormat: 'Parquet',
      retention: '保留10年',
      hasPrivacy: true,
      accessLevel: 'dept',
      usageScenario: '助学金统计分析、贫困生识别、奖助学金公示',
      businessRules: '一学年最多只能获得一种国家级奖学金，困难认定需有家庭经济情况材料',
      userHasAccess: false,
      upstream: ['学工管理系统'],
      downstream: ['困难生资助统计数据集'],
      previewData: null
    },
    {
      id: 'TBL_004',
      name: '学院维度表',
      type: 'table',
      subType: 'dim',
      categoryId: 'CAT_01',
      categoryPath: '学生服务',
      desc: '全校学院信息维度表，包含学院编码、学院名称、学院简称、上级单位等基础维度数据，被所有学院相关数据表引用',
      tags: ['维度表', '稳定数据'],
      updateFreq: '月更新',
      lastUpdate: '2026-02-15',
      fieldCount: 12,
      rowCount: '约30行',
      hotScore: 4.5,
      hotCount: 4800,
      createdAt: '2023-01-01',
      owner: '人事处',
      ownerContact: 'rsc@university.edu.cn',
      ownerPhone: '010-12345680',
      timeGranularity: '无',
      dataSource: '人事综合管理系统',
      storageLocation: 'hive://dw/dim/college',
      dataFormat: 'ORC',
      retention: '长期保留',
      hasPrivacy: false,
      accessLevel: 'school',
      usageScenario: '所有与学院相关的数据分析，作为维度关联的基础表',
      businessRules: '学院编码由人事处统一管理，不得随意修改',
      userHasAccess: true,
      usedByTables: ['学生学业成绩表', '学生选课管理表', '教师科研绩效表', '宿舍分配管理表'],
      dimMembers: [
        { code: 'CS', name: '计算机学院', short: '计算机', parent: '工学院群' },
        { code: 'EE', name: '电子工程学院', short: '电子', parent: '工学院群' },
        { code: 'MA', name: '数学学院', short: '数学', parent: '理学院群' },
        { code: 'PH', name: '物理学院', short: '物理', parent: '理学院群' },
        { code: 'CH', name: '化学学院', short: '化学', parent: '理学院群' },
        { code: 'BIO', name: '生命学院', short: '生命', parent: '理学院群' },
        { code: 'ECO', name: '经济管理学院', short: '经管', parent: '文科院群' },
        { code: 'LAW', name: '法学院', short: '法学', parent: '文科院群' },
      ],
      upstream: ['人事综合管理系统'],
      downstream: ['学生学业成绩表', '学生选课管理表', '教师科研绩效表', '学业预警学生名单数据集'],
      previewData: {
        columns: ['学院编码', '学院名称', '学院简称', '上级单位', '院长', '建院年份'],
        types:   ['🔢', '📝', '📝', '📝', '📝', '📅'],
        rows: [
          ['CS', '计算机学院', '计算机', '工学院群', '陈院长', '1988'],
          ['EE', '电子工程学院', '电子', '工学院群', '刘院长', '1985'],
          ['MA', '数学学院', '数学', '理学院群', '李院长', '1952'],
          ['PH', '物理学院', '物理', '理学院群', '张院长', '1952'],
          ['ECO', '经济管理学院', '经管', '文科院群', '王院长', '1998'],
          ['LAW', '法学院', '法学', '文科院群', '赵院长', '2002'],
        ]
      }
    },
    {
      id: 'TBL_005',
      name: '专业维度表',
      type: 'table',
      subType: 'dim',
      categoryId: 'CAT_02',
      categoryPath: '教学管理',
      desc: '全校专业信息维度表，包含专业代码、专业名称、专业层次（本科/研究生）、所属学院及学科门类',
      tags: ['维度表', '稳定数据'],
      updateFreq: '学年更新',
      lastUpdate: '2025-09-01',
      fieldCount: 15,
      rowCount: '约180行',
      hotScore: 4.3,
      hotCount: 2200,
      createdAt: '2023-01-01',
      owner: '教务处',
      ownerContact: 'jwc@university.edu.cn',
      ownerPhone: '010-12345678',
      timeGranularity: '无',
      dataSource: '教务综合管理系统',
      storageLocation: 'hive://dw/dim/major',
      dataFormat: 'ORC',
      retention: '长期保留',
      hasPrivacy: false,
      accessLevel: 'school',
      usageScenario: '所有与专业相关的数据分析，维度关联基础表',
      businessRules: '专业代码遵循教育部专业目录规范',
      userHasAccess: true,
      usedByTables: ['学生学业成绩表', '学生选课管理表', '招生录取数据表', '毕业去向数据表'],
      dimMembers: null,
      upstream: ['教务综合管理系统'],
      downstream: ['学生学业成绩表', '招生录取数据表'],
      previewData: {
        columns: ['专业代码', '专业名称', '层次', '所属学院', '学科类别', '学制(年)'],
        types:   ['🔢', '📝', '📝', '📝', '📝', '🔢'],
        rows: [
          ['080901', '计算机科学与技术', '本科', '计算机学院', '工学', 4],
          ['080902', '软件工程', '本科', '计算机学院', '工学', 4],
          ['080904', '信息安全', '本科', '计算机学院', '工学', 4],
          ['080601', '电子信息工程', '本科', '电子工程学院', '工学', 4],
          ['070101', '数学与应用数学', '本科', '数学学院', '理学', 4],
          ['070102', '信息与计算科学', '本科', '数学学院', '理学', 4],
        ]
      }
    },
    {
      id: 'TBL_006',
      name: '学期时间维度表',
      type: 'table',
      subType: 'dim',
      categoryId: 'CAT_02',
      categoryPath: '教学管理',
      desc: '学校标准学期维度表，包含学年、学期编号、起止时间、教学周数等时间维度数据，为所有带时间维度的数据分析提供基础',
      tags: ['维度表', '时间维度'],
      updateFreq: '学年更新',
      lastUpdate: '2025-09-01',
      fieldCount: 10,
      rowCount: '约50行',
      hotScore: 4.0,
      hotCount: 3500,
      createdAt: '2023-01-01',
      owner: '教务处',
      ownerContact: 'jwc@university.edu.cn',
      ownerPhone: '010-12345678',
      timeGranularity: '学期',
      dataSource: '教务综合管理系统',
      storageLocation: 'hive://dw/dim/semester',
      dataFormat: 'ORC',
      retention: '长期保留',
      hasPrivacy: false,
      accessLevel: 'school',
      usageScenario: '时间维度分析基础，学期粒度数据聚合',
      businessRules: '学期编码格式：YYYY[1|2]，1代表秋季，2代表春季',
      userHasAccess: true,
      usedByTables: ['学生学业成绩表', '学生选课管理表', '教师科研绩效表', '能源消耗统计表'],
      upstream: ['教务综合管理系统'],
      downstream: ['所有时间维度相关表'],
      previewData: {
        columns: ['学期编码', '学年', '学期', '开始时间', '结束时间', '教学周数'],
        types:   ['🔢', '📅', '📝', '📅', '📅', '🔢'],
        rows: [
          ['20251', '2025-2026', '第一学期（秋）', '2025-09-01', '2026-01-15', 18],
          ['20242', '2024-2025', '第二学期（春）', '2025-03-01', '2025-07-10', 17],
          ['20241', '2024-2025', '第一学期（秋）', '2024-09-02', '2025-01-17', 18],
          ['20232', '2023-2024', '第二学期（春）', '2024-03-01', '2024-07-12', 17],
        ]
      }
    },
    {
      id: 'TBL_007',
      name: '学业预警学生名单数据集',
      type: 'table',
      subType: 'derived',
      categoryId: 'CAT_01_01',
      categoryPath: '学生服务 / 学业预警',
      desc: '基于学生成绩表和选课数据，加工生成的学业预警学生名单，标记GPA<2.0或当学期挂科≥3门的学生',
      tags: ['衍生数据集', '隐私数据', '热门'],
      updateFreq: '学期更新',
      lastUpdate: '2026-03-28',
      fieldCount: 20,
      rowCount: '约8,500 行',
      hotScore: 4.9,
      hotCount: 4100,
      createdAt: '2024-03-01',
      owner: '教务处',
      ownerContact: 'jwc@university.edu.cn',
      ownerPhone: '010-12345678',
      timeGranularity: '学期',
      dataSource: '数据仓库加工层',
      storageLocation: 'hive://dw/dm/warning_students',
      dataFormat: 'Parquet',
      retention: '保留5年',
      hasPrivacy: true,
      accessLevel: 'college',
      usageScenario: '学业帮扶、预警通知、教学质量监控、学院学业管理报表',
      businessRules: '预警规则：(1) GPA < 2.0 (2) 当学期挂科≥3门 (3) 连续两学期GPA < 2.5。不包含已休学或保留学籍学生。',
      userHasAccess: true,
      sourceTables: ['学生学业成绩表', '学生选课管理表', '学生基本信息表'],
      processingLogic: '基于学生选课记录和成绩，计算每学期GPA；当GPA低于2.0或当学期挂科课程≥3门时，标记为学业预警。最终名单按预警等级（轻度/中度/重度）分类输出。',
      upstream: ['学生学业成绩表', '学生选课管理表', '学生基本信息表'],
      downstream: ['学工管理系统学业预警模块', '学院学业帮扶系统'],
      previewData: {
        columns: ['学生号', '姓名', '学院', '专业', '年级', '当前GPA', '挂科数', '预警等级', '学期'],
        types:   ['🔢', '📝', '📝', '📝', '📅', '🔢', '🔢', '📝', '📅'],
        rows: [
          ['2023010045', '林**', '计算机学院', '软件工程', '2023', 1.65, 3, '重度', '2025秋'],
          ['2023020033', '陈**', '数学学院', '应用数学', '2023', 1.92, 4, '重度', '2025秋'],
          ['2022030021', '刘**', '物理学院', '物理学', '2022', 2.25, 2, '中度', '2025秋'],
          ['2024010012', '杨**', '计算机学院', '计算机科学', '2024', 1.85, 3, '重度', '2025秋'],
          ['2023050015', '黄**', '生命学院', '生物科学', '2023', 2.48, 1, '轻度', '2025秋'],
        ]
      }
    },
    {
      id: 'TBL_008',
      name: '各学院毕业率统计数据集',
      type: 'table',
      subType: 'derived',
      categoryId: 'CAT_06_02',
      categoryPath: '招生就业 / 就业统计',
      desc: '统计各学院各届学生的正常毕业率、延期毕业率、结业率等数据，支持按学院、专业、学年多维度分析',
      tags: ['衍生数据集', '学院报表'],
      updateFreq: '学年更新',
      lastUpdate: '2025-09-01',
      fieldCount: 15,
      rowCount: '约850 行',
      hotScore: 4.5,
      hotCount: 2800,
      createdAt: '2024-09-01',
      owner: '教务处',
      ownerContact: 'jwc@university.edu.cn',
      ownerPhone: '010-12345678',
      timeGranularity: '学年',
      dataSource: '数据仓库加工层',
      storageLocation: 'hive://dw/dm/graduation_rate',
      dataFormat: 'Parquet',
      retention: '长期保留',
      hasPrivacy: false,
      accessLevel: 'college',
      usageScenario: '院校毕业率监控、教育质量评估、专业认证数据支撑',
      businessRules: '毕业率 = 实际毕业人数 / 入学人数 × 100%，延期统计口径截止至入学4年后第3年',
      userHasAccess: true,
      sourceTables: ['学生基本信息表', '学籍异动记录表', '学位授予记录表'],
      processingLogic: '以入学年份为基准年，统计各学院各专业在正常学制+2年内的毕业人数，计算各类毕业率指标',
      upstream: ['学生基本信息表', '学籍异动记录表', '学位授予记录表'],
      downstream: ['毕业率指标'],
      previewData: {
        columns: ['学院', '专业', '入学年份', '学制', '入学人数', '毕业人数', '毕业率', '延期率'],
        types:   ['📝', '📝', '📅', '🔢', '🔢', '🔢', '🔢', '🔢'],
        rows: [
          ['计算机学院', '计算机科学', '2021', 4, 120, 115, '95.8%', '2.5%'],
          ['计算机学院', '软件工程', '2021', 4, 90, 88, '97.8%', '1.1%'],
          ['电子工程学院', '电子信息工程', '2021', 4, 80, 76, '95.0%', '3.8%'],
          ['数学学院', '应用数学', '2021', 4, 60, 58, '96.7%', '1.7%'],
        ]
      }
    },
    {
      id: 'TBL_009',
      name: '教师科研绩效表',
      type: 'table',
      subType: 'base',
      categoryId: 'CAT_03_01',
      categoryPath: '科研创新 / 科研项目',
      desc: '记录教师科研项目、论文发表、专利申请、科研经费等综合科研绩效数据，支持教师绩效考核和学科评估',
      tags: ['基础表', '周更新', '热门'],
      updateFreq: '周更新',
      lastUpdate: '2026-04-01',
      fieldCount: 35,
      rowCount: '约25万+ 行',
      hotScore: 4.4,
      hotCount: 3800,
      createdAt: '2023-09-01',
      owner: '科研院',
      ownerContact: 'ky@university.edu.cn',
      ownerPhone: '010-12345681',
      timeGranularity: '学年',
      dataSource: '科研管理系统',
      storageLocation: 'hive://dw/teacher/research',
      dataFormat: 'ORC',
      retention: '保留10年',
      hasPrivacy: false,
      accessLevel: 'dept',
      usageScenario: '教师绩效考核、学科评估、双一流建设支撑、科研经费管理',
      businessRules: 'SCI论文算分权重：Q1=4分，Q2=3分，Q3=2分，Q4=1分',
      userHasAccess: true,
      upstream: ['科研管理系统', '财务系统'],
      downstream: ['科研成果产出指标', '学科综合评估数据集'],
      previewData: {
        columns: ['工号', '姓名', '学院', '职称', '科研项目数', '论文发表数', '专利数', '科研经费(万)', '学年'],
        types:   ['🔢', '📝', '📝', '📝', '🔢', '🔢', '🔢', '🔢', '📅'],
        rows: [
          ['T001001', '陈教授', '计算机学院', '教授', 5, 12, 3, 85.5, '2025'],
          ['T001002', '刘教授', '计算机学院', '副教授', 3, 8, 1, 42.0, '2025'],
          ['T002001', '张教授', '电子工程学院', '教授', 6, 15, 5, 120.0, '2025'],
        ]
      }
    },
    {
      id: 'TBL_010',
      name: '图书馆借阅统计表',
      type: 'table',
      subType: 'base',
      categoryId: 'CAT_04_03',
      categoryPath: '校园运营 / 图书馆使用',
      desc: '记录图书馆每日借还书情况、座位占用率、数字资源访问量等运营数据',
      tags: ['日更新', '基础表'],
      updateFreq: '日更新',
      lastUpdate: '2026-04-06',
      fieldCount: 18,
      rowCount: '约300万+ 行',
      hotScore: 3.8,
      hotCount: 980,
      createdAt: '2023-09-01',
      owner: '图书馆',
      ownerContact: 'lib@university.edu.cn',
      ownerPhone: '010-12345682',
      timeGranularity: '日',
      dataSource: '图书馆管理系统',
      storageLocation: 'hive://dw/ops/library',
      dataFormat: 'Parquet',
      retention: '保留5年',
      hasPrivacy: false,
      accessLevel: 'school',
      usageScenario: '图书馆运营分析、阅读习惯研究、资源采购决策',
      businessRules: '借阅周期默认30天，可续借1次，最长续借30天',
      userHasAccess: true,
      upstream: ['图书馆管理系统'],
      downstream: ['图书馆日均访问人数指标'],
      previewData: {
        columns: ['日期', '入馆人次', '借书数量', '还书数量', '座位占用率', '数字资源访问量'],
        types:   ['📅', '🔢', '🔢', '🔢', '🔢', '🔢'],
        rows: [
          ['2026-04-06', 3850, 420, 380, '78%', 12500],
          ['2026-04-05', 4200, 510, 460, '85%', 13800],
          ['2026-04-04', 3600, 390, 350, '72%', 11200],
          ['2026-04-03', 2800, 280, 310, '60%', 9800],
        ]
      }
    },
    {
      id: 'TBL_011',
      name: '食堂就餐统计表',
      type: 'table',
      subType: 'base',
      categoryId: 'CAT_04_02',
      categoryPath: '校园运营 / 食堂运营',
      desc: '记录各食堂每日就餐人次、餐品销售量、营业额及满意度等运营数据',
      tags: ['日更新', '基础表'],
      updateFreq: '日更新',
      lastUpdate: '2026-04-06',
      fieldCount: 16,
      rowCount: '约180万+ 行',
      hotScore: 3.5,
      hotCount: 680,
      createdAt: '2023-09-01',
      owner: '后勤管理处',
      ownerContact: 'houqin@university.edu.cn',
      ownerPhone: '010-12345683',
      timeGranularity: '日',
      dataSource: '智慧后勤系统',
      storageLocation: 'hive://dw/ops/canteen',
      dataFormat: 'Parquet',
      retention: '保留3年',
      hasPrivacy: false,
      accessLevel: 'school',
      usageScenario: '食堂运营管理、校园生活服务改善',
      businessRules: '就餐时段分为：早餐06:30-09:00、午餐11:00-13:30、晚餐17:00-19:30',
      userHasAccess: true,
      upstream: ['智慧后勤系统'],
      downstream: ['食堂日均就餐人数指标'],
      previewData: {
        columns: ['日期', '食堂编号', '食堂名称', '早餐人次', '午餐人次', '晚餐人次', '总营业额'],
        types:   ['📅', '🔢', '📝', '🔢', '🔢', '🔢', '🔢'],
        rows: [
          ['2026-04-06', 'CAN_01', '第一食堂', 2800, 5200, 3100, 58600],
          ['2026-04-06', 'CAN_02', '第二食堂', 1500, 3800, 2200, 41500],
          ['2026-04-06', 'CAN_03', '教职工食堂', 450, 1200, 380, 28900],
        ]
      }
    },
    {
      id: 'TBL_012',
      name: '招生录取数据表',
      type: 'table',
      subType: 'base',
      categoryId: 'CAT_06_01',
      categoryPath: '招生就业 / 招生数据',
      desc: '记录每年高考招生录取数据，包含生源地、分数线、录取人数、专业分布等招生核心数据',
      tags: ['学年更新', '基础表'],
      updateFreq: '学年更新',
      lastUpdate: '2025-09-01',
      fieldCount: 25,
      rowCount: '约8万+ 行',
      hotScore: 4.1,
      hotCount: 1850,
      createdAt: '2023-09-01',
      owner: '招生办',
      ownerContact: 'zs@university.edu.cn',
      ownerPhone: '010-12345684',
      timeGranularity: '学年',
      dataSource: '招生管理系统',
      storageLocation: 'hive://dw/enrollment/admission',
      dataFormat: 'Parquet',
      retention: '长期保留',
      hasPrivacy: true,
      accessLevel: 'dept',
      usageScenario: '招生分析、生源质量评估、专业宣传策略制定',
      businessRules: '录取数据保密级别为：含个人信息部分限招生办内部使用；统计汇总数据可对外公开',
      userHasAccess: false,
      upstream: ['招生管理系统'],
      downstream: ['招生质量分析数据集'],
      previewData: null
    },
    {
      id: 'TBL_013',
      name: '毕业去向追踪表',
      type: 'table',
      subType: 'derived',
      categoryId: 'CAT_06_02',
      categoryPath: '招生就业 / 就业统计',
      desc: '记录历届毕业生的就业去向、就业行业、就业地区、薪资范围等就业情况，定期开展跟踪调研更新',
      tags: ['衍生数据集', '敏感数据', '学年更新'],
      updateFreq: '学年更新',
      lastUpdate: '2025-12-31',
      fieldCount: 22,
      rowCount: '约5万+ 行',
      hotScore: 4.2,
      hotCount: 2100,
      createdAt: '2024-01-01',
      owner: '学生就业指导中心',
      ownerContact: 'jiuye@university.edu.cn',
      ownerPhone: '010-12345685',
      timeGranularity: '学年',
      dataSource: '就业信息管理系统',
      storageLocation: 'hive://dw/employment/tracking',
      dataFormat: 'Parquet',
      retention: '长期保留',
      hasPrivacy: true,
      accessLevel: 'college',
      usageScenario: '就业质量报告、专业培养方案优化、校企合作决策',
      businessRules: '就业率统计口径：毕业后6个月内取得稳定就业的毕业生比例',
      userHasAccess: true,
      sourceTables: ['学生基本信息表', '就业意向登记表', '就业跟踪调查表'],
      processingLogic: '整合学生基本信息、就业登记和跟踪调查数据，形成综合就业去向数据集',
      upstream: ['学生基本信息表', '就业意向登记表', '就业跟踪调查表'],
      downstream: ['就业率指标'],
      previewData: {
        columns: ['毕业年份', '学院', '专业', '就业去向', '所在行业', '所在地区', '薪资区间'],
        types:   ['📅', '📝', '📝', '📝', '📝', '📝', '🔢'],
        rows: [
          ['2025', '计算机学院', '计算机科学', '企业就业', '互联网/软件', '北京', '15K-25K'],
          ['2025', '计算机学院', '软件工程', '升学深造', '-', '-', '-'],
          ['2025', '电子工程学院', '电子信息', '企业就业', '通信/电子', '深圳', '12K-18K'],
        ]
      }
    },

    // =============== 指标 ===============
    {
      id: 'MTR_001',
      name: '学业预警率',
      type: 'metric',
      categoryId: 'CAT_01_01',
      metricCategoryId: 'CAT_M_01',
      categoryPath: '学生服务 / 学业预警',
      desc: '衡量特定范围内（全校/学院/专业）学业预警学生占总学生人数的比率，用于监控教学质量和学业风险',
      tags: ['关键指标', '热门'],
      updateFreq: '学期更新',
      lastUpdate: '2026-03-28',
      hotScore: 4.9,
      hotCount: 4200,
      createdAt: '2024-09-01',
      metricId: 'MTR_20240901_0001',
      businessDef: '学业预警率 = (学业预警学生人数 / 总学生人数) × 100%。当学生GPA低于2.0或当学期挂科课程≥3门时，标记为学业预警学生。',
      formula: 'COUNT(学业预警学生) / COUNT(全部在籍学生) × 100%',
      baseTable: 'TBL_007',
      baseTableName: '学业预警学生名单数据集',
      relatedTables: ['TBL_001', 'TBL_004', 'TBL_005'],
      keyFields: [
        { name: '预警标识', desc: '0=正常，1=轻度预警，2=中度预警，3=重度预警' },
        { name: '学院编码', desc: '来自学院维度表，支持学院维度切分' },
        { name: '专业编码', desc: '来自专业维度表，支持专业维度切分' },
        { name: '年级', desc: '取学号前4位代表的入学年份' },
        { name: '学期', desc: '来自学期时间维度表' }
      ],
      dimensions: [
        { name: '学院', table: '学院维度表', memberCount: '20个学院' },
        { name: '专业', table: '专业维度表', memberCount: '约180个专业' },
        { name: '年级', table: '学生基本信息表', memberCount: '4个年级' },
        { name: '学期', table: '学期时间维度表', memberCount: '近5年学期' }
      ],
      owner: '数据治理中心',
      ownerPerson: '刘韬',
      ownerContact: 'lt@university.edu.cn',
      ownerPhone: '010-12345686',
      usageScenario: '用于学生学业预警系统、学业帮扶决策、院校教学质量评估，也支持学院自主查询本院预警数据',
      timeliness: '每学期末成绩录入完成后更新，约滞后3个工作日',
      userHasAccess: true,
      upstream: ['学业预警学生名单数据集', '学院维度表', '专业维度表', '学期时间维度表'],
      downstream: ['学工管理系统预警模块', '学院教务工作台'],
      previewData: {
        dimension: '按学院',
        columns: ['学院', '在籍学生数', '预警学生数', '学业预警率(%)', '学期'],
        rows: [
          ['计算机学院', 1850, 210, '11.4', '2025秋'],
          ['电子工程学院', 1320, 120, '9.1', '2025秋'],
          ['数学学院', 980, 95, '9.7', '2025秋'],
          ['物理学院', 760, 82, '10.8', '2025秋'],
          ['经济管理学院', 2100, 168, '8.0', '2025秋'],
          ['生命学院', 650, 45, '6.9', '2025秋'],
        ]
      }
    },
    {
      id: 'MTR_002',
      name: '挂科率',
      type: 'metric',
      categoryId: 'CAT_02_03',
      metricCategoryId: 'CAT_M_02',
      categoryPath: '教学管理 / 成绩分析',
      desc: '统计特定范围内（课程/学院/专业）不及格（成绩<60分）的考试人次占总考试人次的比例',
      tags: ['关键指标'],
      updateFreq: '学期更新',
      lastUpdate: '2026-03-28',
      hotScore: 4.6,
      hotCount: 3800,
      createdAt: '2024-09-01',
      metricId: 'MTR_20240901_0002',
      businessDef: '挂科率 = (本学期不及格课程考试人次 / 本学期总考试人次) × 100%。成绩低于60分（含缺考）计为挂科。',
      formula: 'COUNT(成绩<60 OR 缺考) / COUNT(所有考试记录) × 100%',
      baseTable: 'TBL_001',
      baseTableName: '学生学业成绩表',
      relatedTables: ['TBL_004', 'TBL_005', 'TBL_006'],
      keyFields: [
        { name: '成绩', desc: '0-100分制，<60为挂科' },
        { name: '考试状态', desc: '含缺考状态' }
      ],
      dimensions: [
        { name: '课程', table: '课程信息表', memberCount: '约1500门课程' },
        { name: '学院', table: '学院维度表', memberCount: '20个学院' },
        { name: '专业', table: '专业维度表', memberCount: '约180个专业' },
        { name: '年级', table: '学生基本信息表', memberCount: '4个年级' },
        { name: '学期', table: '学期时间维度表', memberCount: '近5年学期' }
      ],
      owner: '数据治理中心',
      ownerPerson: '刘韬',
      ownerContact: 'lt@university.edu.cn',
      ownerPhone: '010-12345686',
      usageScenario: '课程质量分析、教学改进、考试管理',
      timeliness: '每学期末成绩录入完成后更新',
      userHasAccess: true,
      upstream: ['学生学业成绩表', '学院维度表', '学期时间维度表'],
      downstream: ['教学质量分析报表'],
      previewData: {
        dimension: '按学院',
        columns: ['学院', '总考试人次', '挂科人次', '挂科率(%)', '学期'],
        rows: [
          ['计算机学院', 12500, 980, '7.8', '2025秋'],
          ['电子工程学院', 9800, 850, '8.7', '2025秋'],
          ['数学学院', 7200, 820, '11.4', '2025秋'],
          ['物理学院', 5800, 680, '11.7', '2025秋'],
          ['经济管理学院', 15200, 820, '5.4', '2025秋'],
        ]
      }
    },
    {
      id: 'MTR_003',
      name: '平均GPA',
      type: 'metric',
      categoryId: 'CAT_02_03',
      metricCategoryId: 'CAT_M_02',
      categoryPath: '教学管理 / 成绩分析',
      desc: '统计特定范围内学生的加权平均学业绩点（GPA），反映整体学业水平',
      tags: ['基础指标'],
      updateFreq: '学期更新',
      lastUpdate: '2026-03-28',
      hotScore: 4.3,
      hotCount: 2900,
      createdAt: '2024-09-01',
      metricId: 'MTR_20240901_0003',
      businessDef: '平均GPA = SUM(各课程绩点×学分) / SUM(所有课程学分)。采用4.0制绩点系统。',
      formula: 'SUM(绩点 × 学分) / SUM(学分)',
      baseTable: 'TBL_001',
      baseTableName: '学生学业成绩表',
      relatedTables: ['TBL_004', 'TBL_005', 'TBL_006'],
      keyFields: [
        { name: '绩点', desc: '课程绩点，4.0制' },
        { name: '学分', desc: '课程学分，作为权重' }
      ],
      dimensions: [
        { name: '学院', table: '学院维度表', memberCount: '20个学院' },
        { name: '专业', table: '专业维度表', memberCount: '约180个专业' },
        { name: '年级', table: '学生基本信息表', memberCount: '4个年级' },
        { name: '学期', table: '学期时间维度表', memberCount: '近5年学期' }
      ],
      owner: '数据治理中心',
      ownerPerson: '刘韬',
      ownerContact: 'lt@university.edu.cn',
      ownerPhone: '010-12345686',
      usageScenario: '学业质量监控、奖学金评定、综合测评',
      timeliness: '每学期末成绩录入完成后更新',
      userHasAccess: true,
      upstream: ['学生学业成绩表', '学院维度表', '学期时间维度表'],
      downstream: ['学业综合评估报表'],
      previewData: {
        dimension: '按学院',
        columns: ['学院', '学生人数', '平均GPA', '学期'],
        rows: [
          ['计算机学院', 1850, '3.21', '2025秋'],
          ['电子工程学院', 1320, '3.15', '2025秋'],
          ['数学学院', 980, '3.18', '2025秋'],
          ['生命学院', 650, '3.38', '2025秋'],
          ['经济管理学院', 2100, '3.25', '2025秋'],
        ]
      }
    },
    {
      id: 'MTR_004',
      name: '毕业率',
      type: 'metric',
      categoryId: 'CAT_06_02',
      metricCategoryId: 'CAT_M_05',
      categoryPath: '招生就业 / 就业统计',
      desc: '统计各学院、各专业在正常学制内按时毕业的学生比率，反映培养质量和学业完成情况',
      tags: ['关键指标', '年度统计'],
      updateFreq: '学年更新',
      lastUpdate: '2025-09-01',
      hotScore: 4.7,
      hotCount: 3500,
      createdAt: '2024-09-01',
      metricId: 'MTR_20240901_0004',
      businessDef: '毕业率 = (在正常学制内完成学业并获得学位的学生数 / 同届入学学生总数) × 100%',
      formula: 'COUNT(正常毕业学生) / COUNT(同届入学学生) × 100%',
      baseTable: 'TBL_008',
      baseTableName: '各学院毕业率统计数据集',
      relatedTables: ['TBL_004', 'TBL_005'],
      keyFields: [
        { name: '毕业人数', desc: '正常学制内完成学业学生数' },
        { name: '入学人数', desc: '参考入学年份学生总数' }
      ],
      dimensions: [
        { name: '学院', table: '学院维度表', memberCount: '20个学院' },
        { name: '专业', table: '专业维度表', memberCount: '约180个专业' },
        { name: '入学年份', table: '学生基本信息表', memberCount: '历届入学年' }
      ],
      owner: '数据治理中心',
      ownerPerson: '刘韬',
      ownerContact: 'lt@university.edu.cn',
      ownerPhone: '010-12345686',
      usageScenario: '教育质量评估、专业认证、院校排名数据支撑',
      timeliness: '每年9月更新，基于上一学年毕业数据',
      userHasAccess: true,
      upstream: ['各学院毕业率统计数据集', '学院维度表'],
      downstream: ['教育质量综合评估报告'],
      previewData: {
        dimension: '按学院',
        columns: ['学院', '入学年份', '入学人数', '毕业人数', '毕业率(%)'],
        rows: [
          ['计算机学院', '2021', 360, 344, '95.6'],
          ['电子工程学院', '2021', 280, 265, '94.6'],
          ['数学学院', '2021', 180, 174, '96.7'],
          ['生命学院', '2021', 120, 118, '98.3'],
          ['经济管理学院', '2021', 420, 408, '97.1'],
        ]
      }
    },
    {
      id: 'MTR_005',
      name: '就业率',
      type: 'metric',
      categoryId: 'CAT_06_02',
      metricCategoryId: 'CAT_M_05',
      categoryPath: '招生就业 / 就业统计',
      desc: '统计毕业后6个月内实现稳定就业（含升学）的毕业生比率，是衡量学校培养质量的重要指标',
      tags: ['关键指标', '年度统计'],
      updateFreq: '学年更新',
      lastUpdate: '2025-12-31',
      hotScore: 4.5,
      hotCount: 2800,
      createdAt: '2024-09-01',
      metricId: 'MTR_20240901_0005',
      businessDef: '就业率 = (毕业后6个月内已就业（含升学、创业）的毕业生数 / 毕业生总数) × 100%',
      formula: 'COUNT(已就业或升学毕业生) / COUNT(全部毕业生) × 100%',
      baseTable: 'TBL_013',
      baseTableName: '毕业去向追踪表',
      relatedTables: ['TBL_004', 'TBL_005'],
      keyFields: [
        { name: '就业状态', desc: '已就业/升学/创业/待就业/未就业' },
        { name: '就业时间', desc: '取得稳定就业的时间' }
      ],
      dimensions: [
        { name: '学院', table: '学院维度表', memberCount: '20个学院' },
        { name: '专业', table: '专业维度表', memberCount: '约180个专业' },
        { name: '毕业年份', table: '学生基本信息表', memberCount: '历届毕业年' }
      ],
      owner: '学生就业指导中心',
      ownerPerson: '赵处长',
      ownerContact: 'jiuye@university.edu.cn',
      ownerPhone: '010-12345685',
      usageScenario: '就业质量分析、专业调整决策、向教育主管部门报告',
      timeliness: '每年12月底更新，基于6个月就业追踪数据',
      userHasAccess: true,
      upstream: ['毕业去向追踪表', '学院维度表'],
      downstream: ['就业质量综合报告'],
      previewData: {
        dimension: '按学院',
        columns: ['学院', '毕业年份', '毕业人数', '已就业人数', '就业率(%)'],
        rows: [
          ['计算机学院', '2025', 344, 341, '99.1'],
          ['电子工程学院', '2025', 265, 262, '98.9'],
          ['经济管理学院', '2025', 408, 402, '98.5'],
          ['数学学院', '2025', 174, 169, '97.1'],
          ['生命学院', '2025', 118, 112, '94.9'],
        ]
      }
    },
    {
      id: 'MTR_006',
      name: '科研成果产出指标',
      type: 'metric',
      categoryId: 'CAT_03_01',
      metricCategoryId: 'CAT_M_03',
      categoryPath: '科研创新 / 科研项目',
      desc: '综合衡量教师/学院的科研产出能力，包含SCI论文当量、专利授权数、科研经费到账额等加权综合指数',
      tags: ['复合指标', '年度统计'],
      updateFreq: '学年更新',
      lastUpdate: '2026-01-15',
      hotScore: 4.4,
      hotCount: 2400,
      createdAt: '2024-01-01',
      metricId: 'MTR_20240101_0001',
      businessDef: '科研成果产出指数 = SCI当量×0.4 + 专利授权当量×0.2 + 科研经费当量×0.3 + 国家级项目数×0.1',
      formula: 'SCI_EQ×0.4 + PATENT_EQ×0.2 + FUND_EQ×0.3 + NAT_PROJ×0.1',
      baseTable: 'TBL_009',
      baseTableName: '教师科研绩效表',
      relatedTables: ['TBL_004'],
      keyFields: [
        { name: 'SCI论文数', desc: '按期刊分区加权，Q1=4, Q2=3, Q3=2, Q4=1' },
        { name: '专利授权数', desc: '发明专利=3，实用新型=1，外观=0.5' },
        { name: '科研经费', desc: '到账经费（万元）' }
      ],
      dimensions: [
        { name: '学院', table: '学院维度表', memberCount: '20个学院' },
        { name: '教师', table: '教职工基本信息表', memberCount: '约1500名教师' },
        { name: '学年', table: '学期时间维度表', memberCount: '近5学年' }
      ],
      owner: '科研院',
      ownerPerson: '王院长',
      ownerContact: 'ky@university.edu.cn',
      ownerPhone: '010-12345681',
      usageScenario: '学院科研绩效考核、双一流建设评估、科研经费分配',
      timeliness: '每年1月更新，基于上一自然年数据',
      userHasAccess: true,
      upstream: ['教师科研绩效表', '学院维度表'],
      downstream: ['学科综合评估报告', '教师年度考核系统'],
      previewData: {
        dimension: '按学院',
        columns: ['学院', '教师数', 'SCI论文数', '专利授权数', '科研经费(万)', '综合指数', '学年'],
        rows: [
          ['计算机学院', 180, 285, 48, 2850, 8.5, '2025'],
          ['电子工程学院', 150, 320, 65, 3200, 9.2, '2025'],
          ['数学学院', 120, 180, 12, 1200, 6.8, '2025'],
          ['物理学院', 100, 210, 25, 1850, 7.5, '2025'],
        ]
      }
    },
    {
      id: 'MTR_007',
      name: '图书馆日均访问人数',
      type: 'metric',
      categoryId: 'CAT_04_03',
      metricCategoryId: 'CAT_M_04',
      categoryPath: '校园运营 / 图书馆使用',
      desc: '统计图书馆各区域每天的实体到馆人次和数字资源访问量，反映图书馆综合使用情况',
      tags: ['运营指标', '日更新'],
      updateFreq: '日更新',
      lastUpdate: '2026-04-06',
      hotScore: 3.8,
      hotCount: 980,
      createdAt: '2024-03-01',
      metricId: 'MTR_20240301_0001',
      businessDef: '图书馆日均访问人数 = 一定时期内（周/月/学期）的总入馆人次 / 该时期的工作日天数',
      formula: 'SUM(每日入馆人次) / COUNT(工作日)',
      baseTable: 'TBL_010',
      baseTableName: '图书馆借阅统计表',
      relatedTables: ['TBL_006'],
      keyFields: [
        { name: '入馆人次', desc: '通过门禁刷卡统计' },
        { name: '数字资源访问量', desc: '图书馆数字平台UV统计' }
      ],
      dimensions: [
        { name: '时间', table: '学期时间维度表', memberCount: '按日/周/月/学期' },
        { name: '区域', table: '图书馆区域表', memberCount: '各楼层区域' }
      ],
      owner: '图书馆',
      ownerPerson: '李馆长',
      ownerContact: 'lib@university.edu.cn',
      ownerPhone: '010-12345682',
      usageScenario: '图书馆运营管理、服务质量评估、开放时间调整决策',
      timeliness: '实时更新，次日数据可查',
      userHasAccess: true,
      upstream: ['图书馆借阅统计表', '学期时间维度表'],
      downstream: ['校园运营综合报告'],
      previewData: {
        dimension: '按月',
        columns: ['月份', '工作日天数', '总入馆人次', '日均访问人数', '数字资源日均访问'],
        rows: [
          ['2026年3月', 21, 88200, 4200, 13800],
          ['2026年2月', 18, 61200, 3400, 10200],
          ['2026年1月', 20, 48000, 2400, 8500],
          ['2025年12月', 22, 102300, 4650, 15200],
        ]
      }
    },
    {
      id: 'MTR_008',
      name: '食堂日均就餐人数',
      type: 'metric',
      categoryId: 'CAT_04_02',
      metricCategoryId: 'CAT_M_04',
      categoryPath: '校园运营 / 食堂运营',
      desc: '统计各食堂每日平均就餐人次，按早/午/晚三餐分别统计，用于食堂运营管理和餐品供应决策',
      tags: ['运营指标', '日更新'],
      updateFreq: '日更新',
      lastUpdate: '2026-04-06',
      hotScore: 3.5,
      hotCount: 650,
      createdAt: '2024-03-01',
      metricId: 'MTR_20240301_0002',
      businessDef: '食堂日均就餐人数 = 统计期内各食堂总就餐人次 / 统计天数',
      formula: 'SUM(日就餐人次) / COUNT(统计天数)',
      baseTable: 'TBL_011',
      baseTableName: '食堂就餐统计表',
      relatedTables: ['TBL_006'],
      keyFields: [
        { name: '早餐人次', desc: '06:30-09:00刷卡人次' },
        { name: '午餐人次', desc: '11:00-13:30刷卡人次' },
        { name: '晚餐人次', desc: '17:00-19:30刷卡人次' }
      ],
      dimensions: [
        { name: '时间', table: '学期时间维度表', memberCount: '按日/周/月/学期' },
        { name: '食堂', table: '食堂基本信息表', memberCount: '3个食堂' },
        { name: '餐次', table: '固定分类', memberCount: '早/午/晚' }
      ],
      owner: '后勤管理处',
      ownerPerson: '张处长',
      ownerContact: 'houqin@university.edu.cn',
      ownerPhone: '010-12345683',
      usageScenario: '食堂供应管理、备餐决策、运营成本分析',
      timeliness: '实时更新，每日22:00汇总前一天数据',
      userHasAccess: true,
      upstream: ['食堂就餐统计表', '学期时间维度表'],
      downstream: ['校园运营综合报告'],
      previewData: {
        dimension: '按月',
        columns: ['月份', '食堂', '日均早餐', '日均午餐', '日均晚餐', '日均总就餐'],
        rows: [
          ['2026年3月', '第一食堂', 2750, 5100, 3050, 10900],
          ['2026年3月', '第二食堂', 1480, 3750, 2180, 7410],
          ['2026年3月', '教职工食堂', 430, 1180, 360, 1970],
        ]
      }
    },
    {
      id: 'MTR_009',
      name: '教学评价满意度',
      type: 'metric',
      categoryId: 'CAT_02_04',
      metricCategoryId: 'CAT_M_02',
      categoryPath: '教学管理 / 教学评估',
      desc: '综合统计学生对课程教学的满意度评分，包含教学内容、教学方式、教师态度等维度',
      tags: ['质量指标', '学期统计'],
      updateFreq: '学期更新',
      lastUpdate: '2026-02-15',
      hotScore: 4.0,
      hotCount: 1800,
      createdAt: '2024-09-01',
      metricId: 'MTR_20240901_0006',
      businessDef: '教学评价满意度 = 教学评价总分 / 评价人次，以100分制计算，分值越高表示满意度越高',
      formula: 'AVG(教学评价总分)',
      baseTable: 'TBL_001',
      baseTableName: '学生学业成绩表',
      relatedTables: ['TBL_004', 'TBL_005'],
      keyFields: [
        { name: '教学评价分', desc: '100分制综合评分' }
      ],
      dimensions: [
        { name: '课程', table: '课程信息表', memberCount: '约1500门课程' },
        { name: '教师', table: '教职工基本信息表', memberCount: '约1500名教师' },
        { name: '学院', table: '学院维度表', memberCount: '20个学院' },
        { name: '学期', table: '学期时间维度表', memberCount: '近5年学期' }
      ],
      owner: '数据治理中心',
      ownerPerson: '刘韬',
      ownerContact: 'lt@university.edu.cn',
      ownerPhone: '010-12345686',
      usageScenario: '教学质量评估、教师绩效考核、课程改进决策',
      timeliness: '每学期教学评价结束后更新',
      userHasAccess: false,
      upstream: ['教学评价收集表', '学院维度表'],
      downstream: ['教学质量年度报告'],
      previewData: null
    },
    {
      id: 'MTR_010',
      name: '科研经费到账率',
      type: 'metric',
      categoryId: 'CAT_03_01',
      metricCategoryId: 'CAT_M_03',
      categoryPath: '科研创新 / 科研项目',
      desc: '统计学院/教师科研项目经费实际到账金额与立项经费总额的比率，反映科研项目推进情况',
      tags: ['财务指标', '月度统计'],
      updateFreq: '月更新',
      lastUpdate: '2026-03-31',
      hotScore: 3.9,
      hotCount: 1200,
      createdAt: '2024-01-01',
      metricId: 'MTR_20240101_0002',
      businessDef: '科研经费到账率 = 到账经费总额 / 立项经费总额 × 100%',
      formula: 'SUM(到账经费) / SUM(立项经费) × 100%',
      baseTable: 'TBL_009',
      baseTableName: '教师科研绩效表',
      relatedTables: ['TBL_004'],
      keyFields: [
        { name: '到账经费', desc: '实际入账金额（万元）' },
        { name: '立项经费', desc: '批准的项目经费额（万元）' }
      ],
      dimensions: [
        { name: '学院', table: '学院维度表', memberCount: '20个学院' },
        { name: '项目类型', table: '科研项目分类表', memberCount: '国家级/省部级/校级' },
        { name: '时间', table: '学期时间维度表', memberCount: '按月/学年' }
      ],
      owner: '科研院',
      ownerPerson: '王院长',
      ownerContact: 'ky@university.edu.cn',
      ownerPhone: '010-12345681',
      usageScenario: '科研经费管理、项目进度监控、财务规划',
      timeliness: '每月底更新，基于当月财务到账数据',
      userHasAccess: true,
      upstream: ['教师科研绩效表', '财务收支记录表'],
      downstream: ['科研经费管理报告'],
      previewData: {
        dimension: '按学院',
        columns: ['学院', '立项经费(万)', '到账经费(万)', '到账率(%)', '月份'],
        rows: [
          ['计算机学院', 3200, 2880, '90.0', '2026年3月'],
          ['电子工程学院', 3800, 3230, '85.0', '2026年3月'],
          ['数学学院', 1500, 1350, '90.0', '2026年3月'],
          ['物理学院', 2100, 1680, '80.0', '2026年3月'],
        ]
      }
    }
  ],

  // ---- 我的权限 ----
  myPermissions: [
    { id: 'PERM_001', assetId: 'TBL_001', assetName: '学生学业成绩表', assetType: 'table', permType: '数据查询', grantedAt: '2026-01-15', expireAt: '2026-04-15', remainDays: 8, status: 'expiring' },
    { id: 'PERM_002', assetId: 'MTR_006', assetName: '科研成果产出指标', assetType: 'metric', permType: '自助分析', grantedAt: '2026-02-01', expireAt: '2026-05-01', remainDays: 24, status: 'active' },
    { id: 'PERM_003', assetId: 'TBL_007', assetName: '学业预警学生名单数据集', assetType: 'table', permType: '数据查询', grantedAt: '2025-09-01', expireAt: '2026-06-30', remainDays: 84, status: 'active' },
    { id: 'PERM_004', assetId: 'MTR_001', assetName: '学业预警率', assetType: 'metric', permType: 'API接口', grantedAt: '2025-10-15', expireAt: '2026-04-20', remainDays: 13, status: 'expiring' },
    { id: 'PERM_005', assetId: 'TBL_004', assetName: '学院维度表', assetType: 'table', permType: '数据查询', grantedAt: '2023-09-01', expireAt: '2026-12-31', remainDays: 268, status: 'active' },
    { id: 'PERM_006', assetId: 'TBL_009', assetName: '教师科研绩效表', assetType: 'table', permType: '自助分析', grantedAt: '2026-01-01', expireAt: '2026-07-01', remainDays: 85, status: 'active' },
  ],

  // ---- 我的申请 ----
  myRequests: [
    { id: 'APP-2026-04-05-001', assetId: 'TBL_001', assetName: '学生学业成绩表', assetType: 'table', requestType: '数据查询', status: 'approved', requestAt: '2026-04-05', approvedAt: '2026-04-06', approver: '教务处-王处长', approverComment: '申请人为本校教师，有合理使用需求，批准数据查询权限。', rejectReason: null },
    { id: 'APP-2026-04-04-002', assetId: 'MTR_004', assetName: '毕业率', assetType: 'metric', requestType: '自助分析', status: 'pending', requestAt: '2026-04-04', approvedAt: null, approver: null, approverComment: null, rejectReason: null },
    { id: 'APP-2026-04-01-003', assetId: 'TBL_009', assetName: '教师科研绩效表', assetType: 'table', requestType: 'API接口', status: 'rejected', requestAt: '2026-04-01', approvedAt: '2026-04-03', approver: '科研院-刘院长', approverComment: null, rejectReason: '申请的API接口权限超出了申请人的业务范畴，建议通过FineBI自助分析方式获取所需数据，请调整申请类型后重新提交。' },
    { id: 'APP-2026-03-28-004', assetId: 'TBL_003', assetName: '学生奖助学金记录表', assetType: 'table', requestType: '数据查询', status: 'approved', requestAt: '2026-03-28', approvedAt: '2026-03-30', approver: '学生工作部-赵处长', approverComment: '申请人为奖助学金管理人员，批准查询权限，但不允许导出操作。', rejectReason: null },
    { id: 'APP-2026-03-20-005', assetId: 'MTR_009', assetName: '教学评价满意度', assetType: 'metric', requestType: '自助分析', status: 'cancelled', requestAt: '2026-03-20', approvedAt: null, approver: null, approverComment: null, rejectReason: null },
  ],

  // ---- 我的收藏 ----
  myFavorites: [
    { id: 'FAV_001', assetId: 'TBL_001', assetName: '学生学业成绩表', assetType: 'table', desc: '学生学业核心数据，学业分析最常用', favAt: '2026-02-15', note: '常用！每学期成绩分析必备' },
    { id: 'FAV_002', assetId: 'MTR_001', assetName: '学业预警率', assetType: 'metric', desc: '监控各学院学业预警情况', favAt: '2026-03-01', note: '学院月度报表的核心指标' },
    { id: 'FAV_003', assetId: 'TBL_007', assetName: '学业预警学生名单数据集', assetType: 'table', desc: '预警名单快速查阅', favAt: '2026-03-10', note: '' },
    { id: 'FAV_004', assetId: 'MTR_004', assetName: '毕业率', assetType: 'metric', desc: '院校质量评估核心指标', favAt: '2026-03-20', note: '' },
    { id: 'FAV_005', assetId: 'TBL_009', assetName: '教师科研绩效表', assetType: 'table', desc: '科研数据分析基础', favAt: '2026-04-01', note: '每月科研分析必用' },
    { id: 'FAV_006', assetId: 'MTR_006', assetName: '科研成果产出指标', assetType: 'metric', desc: '学院科研绩效综合指数', favAt: '2026-04-05', note: '' }
  ],

  // ---- 推荐给我 ----
  myRecommendations: [
    { id: 'REC_001', assetId: 'MTR_002', assetName: '挂科率', assetType: 'metric', desc: '关联你常看的学业预警率指标', reason: '基于你最近查询的学业预警数据，推荐查看' },
    { id: 'REC_002', assetId: 'TBL_008', assetName: '各学院毕业率统计数据集', assetType: 'table', desc: '与毕业率指标互补的明细数据', reason: '你收藏的毕业率指标的关联数据集' },
    { id: 'REC_003', assetId: 'MTR_003', assetName: '平均GPA', assetType: 'metric', desc: '学院学业水平的重要评估指标', reason: '数据治理中心的同事经常分析的指标' },
    { id: 'REC_004', assetId: 'TBL_013', assetName: '毕业去向追踪表', assetType: 'table', desc: '毕业生就业情况详细记录', reason: '与你关注的就业率指标相关联' },
    { id: 'REC_005', assetId: 'MTR_010', assetName: '科研经费到账率', assetType: 'metric', desc: '监控科研项目经费到账进度', reason: '你的学院最常使用的科研类指标' },
    { id: 'REC_006', assetId: 'TBL_005', assetName: '专业维度表', assetType: 'table', desc: '专业维度基础数据，分析必备', reason: '高频使用的基础维度表，推荐收藏' }
  ],

  // ---- 管理后台统计数据 ----
  adminStats: {
    overview: {
      totalVisits: 48562,
      totalVisitsTrend: 15,
      dailyActiveUsers: 1235,
      dailyActiveUsersTrend: 8,
      apiCalls: 152840,
      apiCallsTrend: -3,
      permRequests: 285,
      permRequestsTrend: 22
    },
    visitTrend: [
      { date: '03-08', visits: 1250 }, { date: '03-09', visits: 890 }, { date: '03-10', visits: 1580 },
      { date: '03-11', visits: 1920 }, { date: '03-12', visits: 2100 }, { date: '03-13', visits: 1850 },
      { date: '03-14', visits: 780 }, { date: '03-15', visits: 950 }, { date: '03-16', visits: 1680 },
      { date: '03-17', visits: 2250 }, { date: '03-18', visits: 2480 }, { date: '03-19', visits: 2100 },
      { date: '03-20', visits: 1950 }, { date: '03-21', visits: 820 }, { date: '03-22', visits: 980 },
      { date: '03-23', visits: 1850 }, { date: '03-24', visits: 2180 }, { date: '03-25', visits: 2350 },
      { date: '03-26', visits: 2050 }, { date: '03-27', visits: 1920 }, { date: '03-28', visits: 850 },
      { date: '03-29', visits: 920 }, { date: '03-30', visits: 2050 }, { date: '03-31', visits: 2280 },
      { date: '04-01', visits: 2510 }, { date: '04-02', visits: 2180 }, { date: '04-03', visits: 2020 },
      { date: '04-04', visits: 850 }, { date: '04-05', visits: 920 }, { date: '04-06', visits: 2380 },
      { date: '04-07', visits: 1650 }
    ],
    usageTypeDistribution: [
      { type: '数据查询', value: 42, color: '#1890FF' },
      { type: 'FineBI分析', value: 35, color: '#722ED1' },
      { type: 'API调用', value: 23, color: '#52C41A' }
    ],
    topAssets: [
      { name: '学生学业成绩表', visits: 5200, type: 'table' },
      { name: '学业预警率', visits: 4100, type: 'metric' },
      { name: '各学院毕业率统计', visits: 2800, type: 'table' },
      { name: '挂科率', visits: 2600, type: 'metric' },
      { name: '教师科研绩效表', visits: 2400, type: 'table' },
      { name: '学业预警学生名单', visits: 2200, type: 'table' },
      { name: '毕业率', visits: 1950, type: 'metric' },
      { name: '学生选课管理表', visits: 1800, type: 'table' },
      { name: '图书馆借阅统计表', visits: 1500, type: 'table' },
      { name: '就业率', visits: 1350, type: 'metric' }
    ],
    apiCallers: [
      { name: '学工管理系统', dept: '学生工作部', calls: 45200, avgTime: '0.5秒', errorRate: '0.2%', lastCall: '2026-04-07 10:30' },
      { name: '教学质量评估平台', dept: '教务处', calls: 12300, avgTime: '1.2秒', errorRate: '1.5%', lastCall: '2026-04-07 09:15' },
      { name: '科研成果管理系统', dept: '科研院', calls: 8500, avgTime: '0.8秒', errorRate: '0.3%', lastCall: '2026-04-07 11:20' },
      { name: '就业信息平台', dept: '就业指导中心', calls: 6200, avgTime: '0.6秒', errorRate: '0.1%', lastCall: '2026-04-06 18:45' },
      { name: '院校评估报告系统', dept: '发展规划处', calls: 3800, avgTime: '2.1秒', errorRate: '2.8%', lastCall: '2026-04-07 08:30' }
    ],
    queryPerformance: [
      { name: '学生学业成绩表', avgTime: '1.2秒', p95Time: '3.5秒', queryCount: 5200, slow: false },
      { name: '教师科研绩效表', avgTime: '0.8秒', p95Time: '2.1秒', queryCount: 2400, slow: false },
      { name: '学业预警学生名单', avgTime: '0.6秒', p95Time: '1.8秒', queryCount: 2200, slow: false },
      { name: '各学院毕业率统计', avgTime: '1.8秒', p95Time: '5.2秒', queryCount: 1200, slow: false },
      { name: '招生录取数据表', avgTime: '38秒', p95Time: '85秒', queryCount: 320, slow: true }
    ],
    permissionStats: {
      avgApprovalDays: 1.5,
      overdueCount: 3,
      topRequestedAssets: [
        { name: '学生学业成绩表', type: 'table', requestCount: 125, approvedCount: 120, rejectedCount: 5, approvalRate: '96%' },
        { name: '各学院毕业率统计', type: 'table', requestCount: 87, approvedCount: 85, rejectedCount: 2, approvalRate: '98%' },
        { name: '学业预警率', type: 'metric', requestCount: 65, approvedCount: 62, rejectedCount: 3, approvalRate: '95%' },
        { name: '教师科研绩效表', type: 'table', requestCount: 52, approvedCount: 48, rejectedCount: 4, approvalRate: '92%' },
        { name: '毕业率', type: 'metric', requestCount: 45, approvedCount: 44, rejectedCount: 1, approvalRate: '98%' }
      ]
    },
    privacyAudit: [
      { time: '2026-04-07 09:25', accessor: '张教授', asset: '学生学业成绩表', operation: '数据查询', recordCount: 850, ip: '10.1.2.35' },
      { time: '2026-04-07 08:15', accessor: '学工管理系统', asset: '学业预警学生名单', operation: 'API调用', recordCount: 234, ip: '10.1.5.12' },
      { time: '2026-04-06 16:42', accessor: '刘管理员', asset: '学生奖助学金记录表', operation: '数据导出', recordCount: 1250, ip: '10.1.3.21' },
      { time: '2026-04-06 14:30', accessor: '王老师', asset: '招生录取数据表', operation: '数据查询', recordCount: 420, ip: '10.1.4.18' },
    ]
  },

  // ---- 已创建指标列表（管理员视图）----
  metricManageList: [
    { id: 'MTR_001', metricId: 'MTR_20240901_0001', name: '学业预警率', owner: '数据治理中心', ownerPerson: '刘韬', status: 'published', createdAt: '2024-09-01', updatedAt: '2026-03-28' },
    { id: 'MTR_002', metricId: 'MTR_20240901_0002', name: '挂科率', owner: '数据治理中心', ownerPerson: '刘韬', status: 'published', createdAt: '2024-09-01', updatedAt: '2026-03-28' },
    { id: 'MTR_003', metricId: 'MTR_20240901_0003', name: '平均GPA', owner: '数据治理中心', ownerPerson: '刘韬', status: 'published', createdAt: '2024-09-01', updatedAt: '2026-03-28' },
    { id: 'MTR_004', metricId: 'MTR_20240901_0004', name: '毕业率', owner: '数据治理中心', ownerPerson: '刘韬', status: 'published', createdAt: '2024-09-01', updatedAt: '2025-09-01' },
    { id: 'MTR_005', metricId: 'MTR_20240901_0005', name: '就业率', owner: '学生就业指导中心', ownerPerson: '赵处长', status: 'published', createdAt: '2024-09-01', updatedAt: '2025-12-31' },
    { id: 'MTR_006', metricId: 'MTR_20240101_0001', name: '科研成果产出指标', owner: '科研院', ownerPerson: '王院长', status: 'published', createdAt: '2024-01-01', updatedAt: '2026-01-15' },
    { id: 'MTR_007', metricId: 'MTR_20240301_0001', name: '图书馆日均访问人数', owner: '图书馆', ownerPerson: '李馆长', status: 'published', createdAt: '2024-03-01', updatedAt: '2026-04-06' },
    { id: 'MTR_008', metricId: 'MTR_20240301_0002', name: '食堂日均就餐人数', owner: '后勤管理处', ownerPerson: '张处长', status: 'draft', createdAt: '2024-03-01', updatedAt: '2026-04-06' },
    { id: 'MTR_009', metricId: 'MTR_20240901_0006', name: '教学评价满意度', owner: '数据治理中心', ownerPerson: '刘韬', status: 'published', createdAt: '2024-09-01', updatedAt: '2026-02-15' },
    { id: 'MTR_010', metricId: 'MTR_20240101_0002', name: '科研经费到账率', owner: '科研院', ownerPerson: '王院长', status: 'deprecated', createdAt: '2024-01-01', updatedAt: '2026-03-31' },
  ],

  // ---- 最近访问 ----
  recentVisits: [
    { assetId: 'TBL_001', assetName: '学生学业成绩表', assetType: 'table', visitAt: '2026-04-07 09:45', visitCount: 38 },
    { assetId: 'MTR_001', assetName: '学业预警率', assetType: 'metric', visitAt: '2026-04-07 09:30', visitCount: 25 },
    { assetId: 'TBL_007', assetName: '学业预警学生名单数据集', assetType: 'table', visitAt: '2026-04-06 16:20', visitCount: 15 },
    { assetId: 'MTR_004', assetName: '毕业率', assetType: 'metric', visitAt: '2026-04-06 14:10', visitCount: 12 },
    { assetId: 'TBL_009', assetName: '教师科研绩效表', assetType: 'table', visitAt: '2026-04-05 11:30', visitCount: 8 }
  ]
};

// 获取资产
function getAssetById(id) {
  return MOCK_DATA.assets.find(a => a.id === id) || null;
}

// 获取分类下的资产
function getAssetsByCategory(categoryId) {
  if (!categoryId) return MOCK_DATA.assets;
  // 一级根节点特殊处理
  if (categoryId === 'CAT_TABLES') return MOCK_DATA.assets.filter(a => a.type === 'table');
  if (categoryId === 'CAT_METRICS') return MOCK_DATA.assets.filter(a => a.type === 'metric');
  // 旧版指标中心兼容
  if (categoryId === 'CAT_09') return MOCK_DATA.assets.filter(a => a.type === 'metric');
  // 指标子分类：按 metricCategoryId 精确过滤
  if (categoryId && categoryId.startsWith('CAT_M_')) return MOCK_DATA.assets.filter(a => a.type === 'metric' && a.metricCategoryId === categoryId);
  return MOCK_DATA.assets.filter(a => {
    if (a.categoryId === categoryId) return true;
    // 检查父分类（包含子分类的所有资产）
    const cat = findCategoryById(MOCK_DATA.categories, categoryId);
    if (cat && cat.children) {
      return cat.children.some(c => c.id === a.categoryId || 
        (c.children && c.children.some(cc => cc.id === a.categoryId)));
    }
    return false;
  });
}

function findCategoryById(categories, id) {
  for (const cat of categories) {
    if (cat.id === id) return cat;
    if (cat.children && cat.children.length > 0) {
      const found = findCategoryById(cat.children, id);
      if (found) return found;
    }
  }
  return null;
}

// 搜索资产
function searchAssets(query) {
  if (!query || !query.trim()) return [];
  const q = query.toLowerCase();
  return MOCK_DATA.assets.filter(a =>
    a.name.toLowerCase().includes(q) ||
    a.desc.toLowerCase().includes(q) ||
    a.id.toLowerCase().includes(q) ||
    (a.tags && a.tags.some(t => t.toLowerCase().includes(q)))
  );
}

window.MOCK_DATA = MOCK_DATA;
window.getAssetById = getAssetById;
window.getAssetsByCategory = getAssetsByCategory;
window.searchAssets = searchAssets;
window.findCategoryById = findCategoryById;
