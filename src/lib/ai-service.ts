// Mock AI Service - Simulates AI-powered schema generation and recommendations
// In production, replace with actual LLM integration

export interface SchemaParameter {
  id: string;
  parameterName: string;
  parameterLabel: string;
  unit?: string;
  standardReference?: string;
  recommendedRange?: string;
  plainLanguageExplanation: string;
  sourceUrl?: string;
  confidenceScore: number;
  sourceTier: 1 | 2;
  sortOrder: number;
}

export interface CategorySchema {
  id: string;
  categorySlug: string;
  categoryName: string;
  regionCode: string;
  versionNumber: number;
  status: 'active' | 'stale' | 'draft';
  parameters: SchemaParameter[];
}

export interface ProductParameter {
  name: string;
  value: string;
  highlight?: boolean;
}

export interface ProductRecommendation {
  id: string;
  name: string;
  image?: string;
  parameters: ProductParameter[];
  reason: string;
  price?: string;
  priceHistory?: {
    min: number;
    max: number;
  };
}

// Category knowledge base - simulates AI learned knowledge
const categoryKnowledge: Record<string, { name: string; parameters: SchemaParameter[]; products: ProductRecommendation[] }> = {
  'air-purifier': {
    name: '空气净化器',
    parameters: [
      {
        id: 'p1',
        parameterName: 'CADR',
        parameterLabel: '净化速度',
        unit: 'm³/h',
        standardReference: 'GB/T 18801-2022',
        recommendedRange: '≥180 for 15㎡',
        plainLanguageExplanation: 'CADR代表空气净化器的净化速度，数值越大净化越快。15平米婴儿房建议选择180以上',
        confidenceScore: 0.95,
        sourceTier: 1,
        sortOrder: 1,
      },
      {
        id: 'p2',
        parameterName: 'CCM',
        parameterLabel: '累计净化量',
        unit: 'mg',
        standardReference: 'GB/T 18801-2022',
        recommendedRange: '≥12000 (P4级)',
        plainLanguageExplanation: 'CCM代表滤网能用多久，数值越大滤网越耐用，不用频繁更换',
        confidenceScore: 0.92,
        sourceTier: 1,
        sortOrder: 2,
      },
      {
        id: 'p3',
        parameterName: 'Noise',
        parameterLabel: '噪音',
        unit: 'dB',
        standardReference: 'GB/T 18801-2022',
        recommendedRange: '≤35 (睡眠模式)',
        plainLanguageExplanation: '噪音就是净化器工作时有多吵，数值越小越安静，婴儿房建议选35分贝以下的',
        confidenceScore: 0.9,
        sourceTier: 1,
        sortOrder: 3,
      },
      {
        id: 'p4',
        parameterName: 'Filter',
        parameterLabel: '滤网类型',
        standardReference: 'HEPA H13',
        recommendedRange: 'HEPA H13及以上',
        plainLanguageExplanation: '滤网决定能过滤多小的颗粒物，HEPA H13能过滤PM2.5、细菌、病毒等',
        confidenceScore: 0.88,
        sourceTier: 1,
        sortOrder: 4,
      },
      {
        id: 'p5',
        parameterName: 'Power',
        parameterLabel: '功率',
        unit: 'W',
        recommendedRange: '≤50 (节能)',
        plainLanguageExplanation: '功率越大越耗电，建议选择50W以下的节能款',
        confidenceScore: 0.75,
        sourceTier: 2,
        sortOrder: 5,
      },
      {
        id: 'p6',
        parameterName: 'Coverage',
        parameterLabel: '适用面积',
        unit: '㎡',
        recommendedRange: '20-50',
        plainLanguageExplanation: '适用面积表示净化器能有效净化多大空间，需要根据房间面积选择合适的',
        confidenceScore: 0.88,
        sourceTier: 1,
        sortOrder: 6,
      },
      {
        id: 'p7',
        parameterName: 'Sensor',
        parameterLabel: '传感器',
        standardReference: '激光传感器',
        recommendedRange: '激光/红外传感器',
        plainLanguageExplanation: '传感器能检测空气质量，自动调节净化速度，越灵敏越好',
        confidenceScore: 0.72,
        sourceTier: 2,
        sortOrder: 7,
      },
      {
        id: 'p8',
        parameterName: 'Display',
        parameterLabel: '显示屏幕',
        recommendedRange: 'PM2.5/甲醛双显示',
        plainLanguageExplanation: '显示屏可以实时显示空气质量数值，方便了解净化效果',
        confidenceScore: 0.65,
        sourceTier: 2,
        sortOrder: 8,
      },
      {
        id: 'p9',
        parameterName: 'FilterLife',
        parameterLabel: '滤芯寿命',
        unit: '小时',
        recommendedRange: '≥3000',
        plainLanguageExplanation: '滤芯寿命越长，后期维护成本越低，一般3000小时以上较好',
        confidenceScore: 0.7,
        sourceTier: 2,
        sortOrder: 9,
      },
      {
        id: 'p10',
        parameterName: 'SmartControl',
        parameterLabel: '智能控制',
        recommendedRange: 'APP+语音',
        plainLanguageExplanation: '支持手机APP远程控制和语音控制，使用更便捷',
        confidenceScore: 0.6,
        sourceTier: 3,
        sortOrder: 10,
      },
      {
        id: 'p11',
        parameterName: 'Weight',
        parameterLabel: '重量',
        unit: 'kg',
        recommendedRange: '≤10',
        plainLanguageExplanation: '重量影响搬运和摆放，建议选择10kg以下的轻便款式',
        confidenceScore: 0.55,
        sourceTier: 3,
        sortOrder: 11,
      },
      {
        id: 'p12',
        parameterName: 'Dimensions',
        parameterLabel: '尺寸',
        unit: 'mm',
        recommendedRange: '≤300*300*600',
        plainLanguageExplanation: '尺寸影响摆放空间，需要根据房间布局选择合适的',
        confidenceScore: 0.5,
        sourceTier: 3,
        sortOrder: 12,
      },
    ],
    products: [
      {
        id: 'prod1',
        name: '飞利浦 AC2958',
        parameters: [
          { name: 'CADR', value: '220 m³/h', highlight: true },
          { name: 'CCM', value: 'P4级', highlight: true },
          { name: '噪音', value: '28 dB', highlight: true },
          { name: '功率', value: '45W' },
        ],
        reason: 'CADR 220超过15平米所需的180，噪音仅28分贝适合婴儿房，P4级CCM滤网耐用，性价比高',
        price: '¥1399',
        priceHistory: { min: 999, max: 1599 },
      },
      {
        id: 'prod2',
        name: '小米 Pro H',
        parameters: [
          { name: 'CADR', value: '200 m³/h' },
          { name: 'CCM', value: 'P4级' },
          { name: '噪音', value: '34 dB' },
          { name: '功率', value: '38W' },
        ],
        reason: 'CADR 200满足需求，智能互联可远程控制，功耗低适合长期使用',
        price: '¥1299',
        priceHistory: { min: 899, max: 1499 },
      },
      {
        id: 'prod3',
        name: 'IAM KJ500F',
        parameters: [
          { name: 'CADR', value: '250 m³/h', highlight: true },
          { name: 'CCM', value: 'P4级', highlight: true },
          { name: '噪音', value: '32 dB' },
          { name: '功率', value: '48W' },
        ],
        reason: 'CADR 250净化效率更高，适合对空气质量要求更高的家庭',
        price: '¥1699',
        priceHistory: { min: 1299, max: 1999 },
      },
    ],
  },
  'vacuum-cleaner': {
    name: '吸尘器',
    parameters: [
      {
        id: 'p1',
        parameterName: 'Power',
        parameterLabel: '吸入功率',
        unit: 'AW',
        recommendedRange: '≥100',
        plainLanguageExplanation: '吸入功率代表吸力大小，数值越大吸得越干净',
        confidenceScore: 0.9,
        sourceTier: 1,
        sortOrder: 1,
      },
      {
        id: 'p2',
        parameterName: 'Battery',
        parameterLabel: '续航时间',
        unit: 'min',
        recommendedRange: '≥30',
        plainLanguageExplanation: '充满电后能用多久，普通家庭建议选30分钟以上的',
        confidenceScore: 0.85,
        sourceTier: 1,
        sortOrder: 2,
      },
      {
        id: 'p3',
        parameterName: 'Noise',
        parameterLabel: '噪音',
        unit: 'dB',
        recommendedRange: '≤75',
        plainLanguageExplanation: '工作时的噪音大小，数值越小越安静',
        confidenceScore: 0.8,
        sourceTier: 2,
        sortOrder: 3,
      },
      {
        id: 'p4',
        parameterName: 'ChargingTime',
        parameterLabel: '充电时间',
        unit: '小时',
        recommendedRange: '≤4',
        plainLanguageExplanation: '从0%充到100%需要的时间，越短越好',
        confidenceScore: 0.7,
        sourceTier: 2,
        sortOrder: 4,
      },
      {
        id: 'p5',
        parameterName: 'DustCup',
        parameterLabel: '集尘容量',
        unit: 'L',
        recommendedRange: '≥0.5',
        plainLanguageExplanation: '集尘盒越大，清理频率越低，建议选0.5L以上的',
        confidenceScore: 0.65,
        sourceTier: 2,
        sortOrder: 5,
      },
      {
        id: 'p6',
        parameterName: 'Weight',
        parameterLabel: '主机重量',
        unit: 'kg',
        recommendedRange: '≤2.5',
        plainLanguageExplanation: '重量影响使用体验，建议选2.5kg以下的',
        confidenceScore: 0.6,
        sourceTier: 2,
        sortOrder: 6,
      },
      {
        id: 'p7',
        parameterName: 'Attachments',
        parameterLabel: '配件数量',
        unit: '个',
        recommendedRange: '≥5',
        plainLanguageExplanation: '配件越多，适用范围越广，包括床褥刷、扁吸嘴等',
        confidenceScore: 0.55,
        sourceTier: 3,
        sortOrder: 7,
      },
      {
        id: 'p8',
        parameterName: 'Filtration',
        parameterLabel: '过滤等级',
        standardReference: 'HEPA H13',
        recommendedRange: 'HEPA H13及以上',
        plainLanguageExplanation: '过滤等级越高，排出的空气越干净，防止二次污染',
        confidenceScore: 0.75,
        sourceTier: 2,
        sortOrder: 8,
      },
      {
        id: 'p9',
        parameterName: 'LEDDisplay',
        parameterLabel: 'LED显示',
        recommendedRange: '有',
        plainLanguageExplanation: 'LED显示屏可以显示电量、档位等信息',
        confidenceScore: 0.5,
        sourceTier: 3,
        sortOrder: 9,
      },
      {
        id: 'p10',
        parameterName: 'WallMount',
        parameterLabel: '壁挂充电',
        recommendedRange: '支持',
        plainLanguageExplanation: '支持壁挂充电，节省空间，收纳更方便',
        confidenceScore: 0.45,
        sourceTier: 3,
        sortOrder: 10,
      },
    ],
    products: [
      {
        id: 'prod1',
        name: '戴森 V12 Detect',
        parameters: [
          { name: '吸入功率', value: '140 AW', highlight: true },
          { name: '续航', value: '50 min' },
          { name: '噪音', value: '72 dB' },
        ],
        reason: '吸力强劲，激光显尘技术让微小灰尘无处可藏，续航50分钟够大户型使用',
        price: '¥4990',
        priceHistory: { min: 4299, max: 5490 },
      },
      {
        id: 'prod2',
        name: '追觅 V16S',
        parameters: [
          { name: '吸入功率', value: '210 AW', highlight: true },
          { name: '续航', value: '85 min', highlight: true },
          { name: '噪音', value: '70 dB', highlight: true },
        ],
        reason: '吸力210AW非常强劲，85分钟超长续航，一次充电全屋清洁',
        price: '¥2699',
        priceHistory: { min: 2299, max: 3299 },
      },
    ],
  },
  'robot-vacuum': {
    name: '扫地机器人',
    parameters: [
      {
        id: 'p1',
        parameterName: 'Suction',
        parameterLabel: '吸力',
        unit: 'Pa',
        recommendedRange: '≥3000',
        plainLanguageExplanation: '吸力大小决定清洁效果，数值越大吸得越干净',
        confidenceScore: 0.9,
        sourceTier: 1,
        sortOrder: 1,
      },
      {
        id: 'p2',
        parameterName: 'Navigation',
        parameterLabel: '导航技术',
        recommendedRange: 'LDS激光导航',
        plainLanguageExplanation: '导航技术决定机器人能不能精准定位和避障，激光导航是目前最成熟的方案',
        confidenceScore: 0.88,
        sourceTier: 1,
        sortOrder: 2,
      },
      {
        id: 'p3',
        parameterName: 'Battery',
        parameterLabel: '续航',
        unit: 'min',
        recommendedRange: '≥120',
        plainLanguageExplanation: '一次充电能工作多久，大户型建议选120分钟以上的',
        confidenceScore: 0.8,
        sourceTier: 2,
        sortOrder: 3,
      },
      {
        id: 'p4',
        parameterName: 'Mopping',
        parameterLabel: '拖地功能',
        recommendedRange: '扫拖一体+自动洗拖布',
        plainLanguageExplanation: '拖地功能可以实现扫拖一体，部分高端机型支持自动洗拖布',
        confidenceScore: 0.85,
        sourceTier: 1,
        sortOrder: 4,
      },
      {
        id: 'p5',
        parameterName: 'ObstacleAvoidance',
        parameterLabel: '避障技术',
        recommendedRange: 'AI避障/3D结构光',
        plainLanguageExplanation: '避障技术决定机器人能不能识别并绕过障碍物，AI避障效果最好',
        confidenceScore: 0.82,
        sourceTier: 1,
        sortOrder: 5,
      },
      {
        id: 'p6',
        parameterName: 'DustCollection',
        parameterLabel: '集尘功能',
        recommendedRange: '自动集尘',
        plainLanguageExplanation: '自动集尘可以减少手动清理频率，尘袋可用30天以上',
        confidenceScore: 0.75,
        sourceTier: 2,
        sortOrder: 6,
      },
      {
        id: 'p7',
        parameterName: 'WaterTank',
        parameterLabel: '水箱容量',
        unit: 'ml',
        recommendedRange: '≥200',
        plainLanguageExplanation: '水箱越大，拖地面积越大，不用频繁加水',
        confidenceScore: 0.7,
        sourceTier: 2,
        sortOrder: 7,
      },
      {
        id: 'p8',
        parameterName: 'Mapping',
        parameterLabel: '建图能力',
        recommendedRange: '多楼层地图',
        plainLanguageExplanation: '支持多楼层地图可以存储多张地图，复式或别墅用户需要',
        confidenceScore: 0.65,
        sourceTier: 2,
        sortOrder: 8,
      },
      {
        id: 'p9',
        parameterName: 'CarpetBoost',
        parameterLabel: '地毯识别',
        recommendedRange: '支持',
        plainLanguageExplanation: '地毯识别后会自动增强吸力，清洁更彻底',
        confidenceScore: 0.6,
        sourceTier: 2,
        sortOrder: 9,
      },
      {
        id: 'p10',
        parameterName: 'SelfClean',
        parameterLabel: '自清洁功能',
        recommendedRange: '基站自清洁',
        plainLanguageExplanation: '基站可以自动清洗拖布，减少手动维护',
        confidenceScore: 0.72,
        sourceTier: 2,
        sortOrder: 10,
      },
      {
        id: 'p11',
        parameterName: 'AppControl',
        parameterLabel: 'APP控制',
        recommendedRange: '支持',
        plainLanguageExplanation: 'APP可以设置禁区、预约清扫、查看地图等',
        confidenceScore: 0.7,
        sourceTier: 2,
        sortOrder: 11,
      },
      {
        id: 'p12',
        parameterName: 'VoiceControl',
        parameterLabel: '语音控制',
        recommendedRange: '支持',
        plainLanguageExplanation: '语音控制可以解放双手，支持小爱同学、小度等',
        confidenceScore: 0.55,
        sourceTier: 3,
        sortOrder: 12,
      },
    ],
    products: [
      {
        id: 'prod1',
        name: '科沃斯 T20 Pro',
        parameters: [
          { name: '吸力', value: '6000 Pa', highlight: true },
          { name: '导航', value: 'LDS激光' },
          { name: '续航', value: '180 min', highlight: true },
        ],
        reason: '6000Pa大吸力+热水洗拖布，180分钟续航覆盖大户型，自动集尘省心',
        price: '¥3999',
        priceHistory: { min: 3499, max: 4499 },
      },
      {
        id: 'prod2',
        name: '石头 G20',
        parameters: [
          { name: '吸力', value: '5500 Pa' },
          { name: '导航', value: 'LDS激光' },
          { name: '续航', value: '150 min' },
        ],
        reason: '双胶刷防毛发缠绕，AI避障精准，建图快速稳定',
        price: '¥4999',
        priceHistory: { min: 4299, max: 5499 },
      },
    ],
  },
};

// Simple category detection from query
function detectCategory(query: string): string {
  const q = query.toLowerCase();

  if (q.includes('空气净化') || q.includes('净化器') || q.includes('净化')) {
    return 'air-purifier';
  }
  if (q.includes('吸尘器') || q.includes('吸尘')) {
    return 'vacuum-cleaner';
  }
  if (q.includes('扫地') || q.includes('扫拖') || q.includes('机器人')) {
    return 'robot-vacuum';
  }
  if (q.includes('加湿器') || q.includes('加湿')) {
    return 'humidifier';
  }
  if (q.includes('空调')) {
    return 'air-conditioner';
  }
  if (q.includes('冰箱')) {
    return 'refrigerator';
  }

  // Default to air purifier for demo
  return 'air-purifier';
}

// Generate schema from query (simulates AI analysis)
export async function generateSchema(query: string, regionCode: string = 'CN'): Promise<CategorySchema> {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const categorySlug = detectCategory(query);
  const knowledge = categoryKnowledge[categorySlug] || categoryKnowledge['air-purifier'];

  return {
    id: `schema-${categorySlug}-${regionCode}`,
    categorySlug,
    categoryName: knowledge.name,
    regionCode,
    versionNumber: 1,
    status: 'active',
    parameters: knowledge.parameters,
  };
}

// Generate schema using AI for unknown categories (fallback module)
export async function generateSchemaWithAI(
  query: string,
  categorySlug: string,
  regionCode: string = 'CN'
): Promise<CategorySchema> {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // If category is known, use existing knowledge
  if (categoryKnowledge[categorySlug]) {
    const knowledge = categoryKnowledge[categorySlug];
    return {
      id: `schema-${categorySlug}-${regionCode}-ai`,
      categorySlug,
      categoryName: knowledge.name,
      regionCode,
      versionNumber: 1,
      status: 'active',
      parameters: knowledge.parameters,
    };
  }

  // For unknown categories, generate a generic schema based on query analysis
  // In production, this would call an actual LLM API
  const categoryName = inferCategoryName(query);

  // Generate generic parameters based on common product attributes
  const genericParameters = [
    {
      id: 'p1',
      parameterName: 'Brand',
      parameterLabel: '品牌',
      unit: undefined,
      standardReference: undefined,
      recommendedRange: undefined,
      plainLanguageExplanation: '品牌反映了产品的质量控制、技术实力和售后服务水平。选择知名品牌通常更有保障。',
      sourceUrl: undefined,
      confidenceScore: 0.85,
      sourceTier: 2,
      sortOrder: 1,
    },
    {
      id: 'p2',
      parameterName: 'Price',
      parameterLabel: '价格',
      unit: '¥',
      standardReference: undefined,
      recommendedRange: '根据预算选择',
      plainLanguageExplanation: '价格是购买决策的重要因素，需要在预算范围内选择性价比最高的产品。',
      sourceUrl: undefined,
      confidenceScore: 0.9,
      sourceTier: 1,
      sortOrder: 2,
    },
    {
      id: 'p3',
      parameterName: 'Rating',
      parameterLabel: '评分',
      unit: '分',
      standardReference: undefined,
      recommendedRange: '≥4.0',
      plainLanguageExplanation: '用户评分反映了产品的实际使用体验，4分以上通常表示产品口碑较好。',
      sourceUrl: undefined,
      confidenceScore: 0.8,
      sourceTier: 2,
      sortOrder: 3,
    },
    {
      id: 'p4',
      parameterName: 'Sales',
      parameterLabel: '销量',
      unit: '件',
      standardReference: undefined,
      recommendedRange: '≥1000',
      plainLanguageExplanation: '销量高的产品通常经过了市场验证，售后服务也更加完善。',
      sourceUrl: undefined,
      confidenceScore: 0.75,
      sourceTier: 2,
      sortOrder: 4,
    },
    {
      id: 'p5',
      parameterName: 'Warranty',
      parameterLabel: '保修期',
      unit: '年',
      standardReference: undefined,
      recommendedRange: '≥1',
      plainLanguageExplanation: '保修期越长，说明厂家对产品质量越有信心。',
      sourceUrl: undefined,
      confidenceScore: 0.7,
      sourceTier: 2,
      sortOrder: 5,
    },
  ];

  return {
    id: `schema-${categorySlug}-${regionCode}-ai`,
    categorySlug,
    categoryName,
    regionCode,
    versionNumber: 1,
    status: 'active',
    parameters: genericParameters,
  };
}

// Infer category name from query
function inferCategoryName(query: string): string {
  const q = query.toLowerCase();

  // Try to extract product type from query
  const patterns = [
    { keywords: ['空气净化', '净化器'], name: '空气净化器' },
    { keywords: ['吸尘', '除尘'], name: '吸尘器' },
    { keywords: ['扫地', '扫拖', '机器人'], name: '扫地机器人' },
    { keywords: ['加湿'], name: '加湿器' },
    { keywords: ['空调', '挂机', '柜机'], name: '空调' },
    { keywords: ['冰箱', '冷藏'], name: '冰箱' },
    { keywords: ['洗衣', '烘干'], name: '洗衣机' },
    { keywords: ['电视', '液晶', 'OLED'], name: '电视' },
    { keywords: ['油烟', '烟机', '灶具'], name: '厨房电器' },
    { keywords: ['热水'], name: '热水器' },
    { keywords: ['净水', '饮水'], name: '净水器' },
    { keywords: ['耳机', '蓝牙'], name: '耳机' },
    { keywords: ['笔记本', '电脑'], name: '笔记本电脑' },
    { keywords: ['手机'], name: '手机' },
    { keywords: ['平板'], name: '平板电脑' },
    { keywords: ['手表', '手环'], name: '智能穿戴' },
    { keywords: ['投影'], name: '投影仪' },
    { keywords: ['风扇', '循环扇'], name: '风扇' },
    { keywords: ['取暖', '电暖'], name: '取暖器' },
  ];

  for (const pattern of patterns) {
    if (pattern.keywords.some(k => q.includes(k))) {
      return pattern.name;
    }
  }

  // Default: extract from query text
  // Remove common modifiers and extract the main product type
  const cleaned = query
    .replace(/[\d]+[平米平方平方米]*/g, '')
    .replace(/婴儿/g, '')
    .replace(/静音/g, '')
    .replace(/智能/g, '')
    .replace(/推荐/g, '')
    .trim();

  return cleaned || '通用商品';
}

// Get recommendations based on schema and filters
export function getRecommendations(
  schema: CategorySchema,
  filters?: Record<string, string | number | boolean | string[]>
): ProductRecommendation[] {
  const categorySlug = schema.categorySlug;
  const knowledge = categoryKnowledge[categorySlug];

  if (!knowledge) {
    return [];
  }

  let products = [...knowledge.products];

  // Apply filters if provided
  if (filters) {
    // Filter by price range
    if (filters.priceMin && filters.priceMax) {
      const min = Number(filters.priceMin);
      const max = Number(filters.priceMax);
      products = products.filter(p => {
        if (!p.price) return true;
        const price = parseInt(p.price.replace(/[^0-9]/g, ''));
        return price >= min && price <= max;
      });
    }

    // Filter by brand (if specified)
    if (filters.brand) {
      const brands = Array.isArray(filters.brand) ? filters.brand : [filters.brand];
      products = products.filter(p =>
        brands.some(b => p.name.toLowerCase().includes(String(b).toLowerCase()))
      );
    }
  }

  // Sort by relevance (simplified)
  return products;
}

// Generate plain language explanation
export function generateExplanation(schema: CategorySchema, topParameters: number = 3, userQuery?: string): string {
  const topParams = schema.parameters.slice(0, topParameters);

  // Use user query as product name if provided, otherwise use category name
  const productName = userQuery || schema.categoryName;

  // Format: 总体概述 + 关键参数解读
  const overview = `选购${productName}时，最关键的是以下参数：`;

  const details = topParams
    .map((p, idx) => {
      const label = `**${p.parameterLabel}**`;
      const explanation = p.plainLanguageExplanation || '';
      // Clean up explanation - remove trailing "是关键指标" if already exists
      const cleanExplanation = explanation.replace(/[。，,.]*$/, '').replace(/是[很\d]+关键指标[的.]*/, '');
      return `${idx + 1}. ${label}：${cleanExplanation}`;
    })
    .join('\n\n');

  return `${overview}\n\n${details}`;
}
