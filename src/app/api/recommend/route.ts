import { NextRequest, NextResponse } from 'next/server';

// In-memory cache for recommendations
const recommendationsCache = new Map<string, { recommendations: any[]; timestamp: number }>();
const CACHE_TTL = 90 * 24 * 60 * 60 * 1000; // 90 days

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  console.log('[Recommend API] POST start');

  try {
    const body = await request.json();
    const { query, schema, categorySlug, regionCode = 'CN' } = body;

    if (!query || !schema) {
      return NextResponse.json({ error: 'Query and schema are required' }, { status: 400 });
    }

    // Check cache
    const cacheKey = `${categorySlug}-${JSON.stringify(schema)}`;
    const cached = recommendationsCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      console.log('[Recommend API] Using cached recommendations');
      return NextResponse.json({
        success: true,
        data: {
          recommendations: cached.recommendations,
          cached: true,
        },
      });
    }

    // Get recommendations from LLM
    const { getActiveAIProvider } = await import('@/lib/ai-config');
    const { callLLM, buildRecommendationPrompt, parseSchemaFromResponse } = await import('@/lib/llm-service');

    const provider = await getActiveAIProvider();

    if (!provider) {
      // Return mock recommendations if no provider
      const mockRecommendations = generateMockRecommendations(categorySlug);
      recommendationsCache.set(cacheKey, { recommendations: mockRecommendations, timestamp: Date.now() });

      // Save to database
      await saveRecommendationsToDB(categorySlug, regionCode, mockRecommendations, query);

      return NextResponse.json({
        success: true,
        data: {
          recommendations: mockRecommendations,
          cached: false,
        },
      });
    }

    try {
      const schemaStr = schema.parameters.map((p: any) =>
        `- ${p.parameterLabel} (${p.parameterName}): ${p.recommendedRange || '无特定要求'}`
      ).join('\n');

      const llmRequest = buildRecommendationPrompt(query, categorySlug, schemaStr);
      const llmResponse = await callLLM(llmRequest);
      const recommendations = parseSchemaFromResponse(llmResponse.content);

      if (recommendations && Array.isArray(recommendations)) {
        // Cache the results
        recommendationsCache.set(cacheKey, { recommendations, timestamp: Date.now() });

        // Save to database
        await saveRecommendationsToDB(categorySlug, regionCode, recommendations, query);

        console.log('[Recommend API] Response time:', Date.now() - startTime, 'ms');

        return NextResponse.json({
          success: true,
          data: {
            recommendations,
            cached: false,
          },
        });
      }

      throw new Error('Invalid recommendations format');
    } catch (llmError) {
      console.error('LLM call failed, using mock:', llmError);
      const mockRecommendations = generateMockRecommendations(categorySlug);
      recommendationsCache.set(cacheKey, { recommendations: mockRecommendations, timestamp: Date.now() });

      await saveRecommendationsToDB(categorySlug, regionCode, mockRecommendations, query);

      return NextResponse.json({
        success: true,
        data: {
          recommendations: mockRecommendations,
          cached: false,
        },
      });
    }
  } catch (error) {
    console.error('Recommend API error:', error);
    return NextResponse.json({ error: 'Failed to get recommendations' }, { status: 500 });
  }
}

async function saveRecommendationsToDB(categorySlug: string, regionCode: string, recommendations: any[], queryText?: string) {
  try {
    const { default: prisma } = await import('@/lib/prisma');

    // Find category schema
    const categorySchema = await prisma.categorySchema.findFirst({
      where: { categorySlug, regionCode },
    });

    if (!categorySchema) {
      console.log('No category schema found, skipping save');
      return;
    }

    // Delete old recommendations for this category and save new ones
    await prisma.$transaction(async (tx) => {
      // Delete existing recommendations for this schema
      await tx.productRecommendation.deleteMany({
        where: { schemaId: categorySchema.id },
      });

      // Save new recommendations
      for (const rec of recommendations) {
        await tx.productRecommendation.create({
          data: {
            schemaId: categorySchema.id,
            categorySlug,
            regionCode,
            productName: rec.name,
            reason: rec.reason,
            price: rec.price || null,
            highlights: rec.highlights || [],
            queryText: queryText || null,
          },
        });
      }
    });

    console.log(`Saved ${recommendations.length} recommendations for ${categorySlug}`);
  } catch (saveError) {
    console.error('Failed to save recommendations to database:', saveError);
  }
}

function generateMockRecommendations(categorySlug: string): any[] {
  const recommendationsMap: Record<string, any[]> = {
    'air-purifier': [
      {
        name: 'IAM M8 Pro',
        reason: '甲醛CADR值高达604m³/h，适用面积大，除甲醛效果好。配备甲醛数显功能，滤芯寿命长。',
        price: '4999元',
        highlights: ['甲醛CADR 604m³/h', '甲醛数显', '滤芯寿命长'],
      },
      {
        name: '小米空气净化器Ultra',
        reason: '小米旗舰款，CADR值750m³/h，滤芯H13级别，智能联动，性价比高。',
        price: '3499元',
        highlights: ['CADR 750m³/h', 'H13滤芯', '智能联动'],
      },
      {
        name: '352 X88C',
        reason: '塔式结构设计，滤芯层层过滤，净化更彻底。配备UVC杀菌功能。',
        price: '3799元',
        highlights: ['塔式结构', 'UVC杀菌', '9重过滤'],
      },
    ],
    'vacuum-cleaner': [
      {
        name: '戴森V15 Detect',
        reason: '激光探测灰尘，LCD显示屏，吸力强劲，续航持久。',
        price: '4990元',
        highlights: ['激光探测', 'LCD显示屏', '60分钟续航'],
      },
      {
        name: '追觅V16S',
        reason: '吸力210AW，续航85分钟，配备绿光显尘，性价比高。',
        price: '2699元',
        highlights: ['吸力210AW', '85分钟续航', '绿光显尘'],
      },
    ],
    'robot-vacuum': [
      {
        name: '石头G20S',
        reason: '双胶刷设计，避障能力强，配备拖布自清洁基站。',
        price: '4999元',
        highlights: ['双胶刷', 'AI避障', '拖布自清洁'],
      },
      {
        name: '科沃斯X2 Pro',
        reason: '方形设计，边角清洁更到位，吸力8000Pa，热水洗拖布。',
        price: '5499元',
        highlights: ['方形设计', '8000Pa吸力', '热水洗拖布'],
      },
    ],
  };

  return recommendationsMap[categorySlug] || [
    {
      name: '推荐商品 A',
      reason: '根据您的需求推荐',
      price: '价格面议',
      highlights: ['品质保证', '性价比高'],
    },
  ];
}