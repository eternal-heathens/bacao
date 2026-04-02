import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
  }

  // Simple response without reusing POST to avoid potential issues
  return NextResponse.json({
    success: true,
    message: 'Use POST for full query handling',
    query: query,
  });
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  console.log('[Query API] POST start');

  try {
    const body = await request.json();
    const { query, regionCode = 'CN', filters } = body;

    console.log('[Query API] Received query:', query, 'filters:', filters);

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    // Detect or determine category
    const categorySlug = detectCategory(query);
    const cacheKey = `${categorySlug}-${regionCode}`;

    // Check cache FIRST before database call
    const schemaCache = (globalThis as any).schemaCache || new Map();
    const cachedSchema = schemaCache.get(cacheKey);
    if (cachedSchema && Date.now() - cachedSchema.timestamp < (90 * 24 * 60 * 60 * 1000)) {
      console.log('[Query API] Using cached schema');
      const schema = cachedSchema.schema;

      const { generateExplanation } = await import('@/lib/ai-service');
      const explanation = generateExplanation(schema, 3, query);

      console.log('[Query API] Response time:', Date.now() - startTime, 'ms');

      return NextResponse.json({
        success: true,
        data: {
          schema,
          explanation,
          cached: true,
          aiGenerated: false,
        },
      });
    }

    console.log('[Query API] Cache miss, checking database');
    let schema: any;
    let isFromDatabase = false;
    let isAIGenerated = false;

    // Lazy load prisma
    const { default: prisma } = await import('@/lib/prisma');

    // Try to get schema from database first
    try {
      const dbSchema = await prisma.categorySchema.findFirst({
        where: {
          categorySlug,
          regionCode,
          status: 'active',
        },
        include: {
          parameters: {
            orderBy: { sortOrder: 'asc' },
          },
        },
      });

      if (dbSchema) {
        schema = {
          id: dbSchema.id,
          categorySlug: dbSchema.categorySlug,
          categoryName: dbSchema.categoryName,
          regionCode: dbSchema.regionCode,
          versionNumber: dbSchema.versionNumber,
          status: dbSchema.status,
          parameters: dbSchema.parameters.map((p: any) => ({
            id: p.id,
            parameterName: p.parameterName,
            parameterLabel: p.parameterLabel,
            unit: p.unit || undefined,
            standardReference: p.standardReference || undefined,
            recommendedRange: p.recommendedRange || undefined,
            plainLanguageExplanation: p.plainLanguageExplanation,
            sourceUrl: p.sourceUrl || undefined,
            confidenceScore: p.confidenceScore,
            sourceTier: p.sourceTier,
            sortOrder: p.sortOrder,
          })),
        };
        isFromDatabase = true;
      } else {
        // Database doesn't have this category, use LLM to generate
        const { getActiveAIProvider } = await import('@/lib/ai-config');
        const provider = await getActiveAIProvider();
        if (provider) {
          try {
            const { callLLM, buildSchemaPrompt, parseSchemaFromResponse } = await import('@/lib/llm-service');
            const llmRequest = buildSchemaPrompt(query, categorySlug);
            const llmResponse = await callLLM(llmRequest);
            const params = parseSchemaFromResponse(llmResponse.content);

            if (params && Array.isArray(params)) {
              schema = {
                id: `schema-${categorySlug}-${regionCode}-llm`,
                categorySlug,
                categoryName: categorySlug,
                regionCode,
                versionNumber: 1,
                status: 'active',
                parameters: params.map((p: any, index: number) => ({
                  id: `p${index}`,
                  parameterName: p.parameterName || p.name || '',
                  parameterLabel: p.parameterLabel || p.label || p.name || '',
                  unit: p.unit || undefined,
                  standardReference: p.standardReference || undefined,
                  recommendedRange: p.recommendedRange || p.range || undefined,
                  plainLanguageExplanation: p.plainLanguageExplanation || p.explanation || '',
                  sourceUrl: p.sourceUrl || undefined,
                  confidenceScore: p.confidenceScore ?? p.score ?? 0.8,
                  sourceTier: (p.sourceTier ?? 2) as 1 | 2,
                  sortOrder: p.sortOrder ?? index,
                })),
              };
              isAIGenerated = true;

              // Save AI-generated schema to database
              try {
                await prisma.categorySchema.create({
                  data: {
                    categorySlug: schema.categorySlug,
                    categoryName: schema.categoryName,
                    regionCode: schema.regionCode,
                    versionNumber: schema.versionNumber,
                    status: 'active',
                    parameters: {
                      create: schema.parameters.map((p: any) => ({
                        parameterName: p.parameterName,
                        parameterLabel: p.parameterLabel,
                        unit: p.unit,
                        standardReference: p.standardReference,
                        recommendedRange: p.recommendedRange,
                        plainLanguageExplanation: p.plainLanguageExplanation,
                        sourceUrl: p.sourceUrl,
                        confidenceScore: p.confidenceScore,
                        sourceTier: p.sourceTier,
                        sortOrder: p.sortOrder,
                      })),
                    },
                  },
                });
                console.log(`Saved AI-generated schema for ${categorySlug} to database`);
              } catch (saveError) {
                console.error('Failed to save schema to database:', saveError);
              }
            } else {
              const { generateSchemaWithAI } = await import('@/lib/ai-service');
              schema = await generateSchemaWithAI(query, categorySlug, regionCode);
              isAIGenerated = true;
            }
          } catch (llmError) {
            console.error('LLM call failed, falling back to mock:', llmError);
            const { generateSchemaWithAI } = await import('@/lib/ai-service');
            schema = await generateSchemaWithAI(query, categorySlug, regionCode);
            isAIGenerated = true;
          }
        } else {
          const { generateSchemaWithAI } = await import('@/lib/ai-service');
          schema = await generateSchemaWithAI(query, categorySlug, regionCode);
          isAIGenerated = true;
        }
      }
    } catch (dbError) {
      console.error('Database error, falling back to AI:', dbError);
      const { generateSchemaWithAI } = await import('@/lib/ai-service');
      schema = await generateSchemaWithAI(query, categorySlug, regionCode);
      isAIGenerated = true;
    }

    // Cache the schema
    const cache = (globalThis as any);
    if (!cache.schemaCache) {
      cache.schemaCache = new Map();
    }
    if (!isFromDatabase) {
      cache.schemaCache.set(cacheKey, { schema, timestamp: Date.now() });
    }

    // Get recommendations
    const { generateExplanation } = await import('@/lib/ai-service');
    const explanation = generateExplanation(schema, 3, query);

    console.log('[Query API] Response time:', Date.now() - startTime, 'ms');

    return NextResponse.json({
      success: true,
      data: {
        schema,
        explanation,
        cached: isFromDatabase,
        aiGenerated: isAIGenerated,
      },
    });
  } catch (error) {
    console.error('Query API error:', error);
    return NextResponse.json(
      { error: 'Failed to process query' },
      { status: 500 }
    );
  }
}

function detectCategory(query: string): string {
  const q = query.toLowerCase();

  if (q.includes('空气净化') || q.includes('净化器') || q.includes('净化')) {
    return 'air-purifier';
  }
  if (q.includes('吸尘器') || q.includes('手持吸尘') || q.includes('无线吸尘')) {
    return 'vacuum-cleaner';
  }
  if (q.includes('扫地') || q.includes('扫拖') || q.includes('扫拖一体') || q.includes('机器人')) {
    return 'robot-vacuum';
  }
  if (q.includes('加湿器') || q.includes('加湿')) {
    return 'humidifier';
  }
  if (q.includes('空调') || q.includes('挂机') || q.includes('柜机')) {
    return 'air-conditioner';
  }
  if (q.includes('冰箱') || q.includes('冷藏') || q.includes('冷冻')) {
    return 'refrigerator';
  }
  if (q.includes('洗衣机') || q.includes('烘干') || q.includes('洗烘')) {
    return 'washer';
  }
  if (q.includes('电视') || q.includes('液晶') || q.includes('OLED') || q.includes('Mini LED')) {
    return 'tv';
  }
  if (q.includes('油烟机') || q.includes('烟机') || q.includes('灶具') || q.includes('燃气灶')) {
    return 'kitchen-hood';
  }
  if (q.includes('热水器') || q.includes('燃气热水器') || q.includes('电热水器')) {
    return 'water-heater';
  }
  if (q.includes('净水器') || q.includes('饮水机') || q.includes('直饮')) {
    return 'water-purifier';
  }
  if (q.includes('电饭煲') || q.includes('微波炉') || q.includes('烤箱') || q.includes('空气炸锅')) {
    return 'kitchen-appliance';
  }
  if (q.includes('风扇') || q.includes('落地扇') || q.includes('循环扇')) {
    return 'fan';
  }
  if (q.includes('取暖器') || q.includes('电暖') || q.includes('油汀')) {
    return 'heater';
  }
  if (q.includes('电吹风') || q.includes('吹风机') || q.includes('电动牙刷') || q.includes('剃须刀')) {
    return 'personal-care';
  }
  if (q.includes('耳机') || q.includes('蓝牙耳机') || q.includes('降噪耳机') || q.includes('头戴式')) {
    return 'headphones';
  }
  if (q.includes('相机') || q.includes('单反') || q.includes('微单') || q.includes('数码相机')) {
    return 'camera';
  }
  if (q.includes('笔记本') || q.includes('电脑') || q.includes('轻薄本') || q.includes('游戏本')) {
    return 'laptop';
  }
  if (q.includes('手机') || q.includes('智能手机')) {
    return 'smartphone';
  }
  if (q.includes('平板') || q.includes('iPad') || q.includes('平板电脑')) {
    return 'tablet';
  }
  if (q.includes('智能手表') || q.includes('手环') || q.includes('运动手表')) {
    return 'smartwatch';
  }
  if (q.includes('投影仪') || q.includes('家用投影') || q.includes('投影机')) {
    return 'projector';
  }

  return 'unknown';
}