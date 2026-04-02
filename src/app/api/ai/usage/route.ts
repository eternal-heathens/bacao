import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/ai/usage - Get AI usage statistics
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const providerId = searchParams.get('providerId');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const limit = parseInt(searchParams.get('limit') || '100');

    const where: any = {};

    if (providerId) {
      where.providerId = providerId;
    }

    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) {
        where.createdAt.gte = new Date(startDate);
      }
      if (endDate) {
        where.createdAt.lte = new Date(endDate);
      }
    }

    const usage = await prisma.aIUsage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        provider: {
          select: {
            name: true,
            displayName: true,
          },
        },
      },
    });

    // Get summary statistics
    const stats = await prisma.aIUsage.aggregate({
      where,
      _sum: {
        tokensUsed: true,
        cost: true,
      },
      _count: true,
      _avg: {
        responseTime: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        usage: usage.map(u => ({
          id: u.id,
          provider: u.provider.displayName,
          model: u.model,
          tokensUsed: u.tokensUsed,
          cost: u.cost,
          requestType: u.requestType,
          responseTime: u.responseTime,
          success: u.success,
          errorMsg: u.errorMsg,
          createdAt: u.createdAt,
        })),
        summary: {
          totalRequests: stats._count,
          totalTokens: stats._sum.tokensUsed || 0,
          totalCost: stats._sum.cost || 0,
          avgResponseTime: Math.round(stats._avg.responseTime || 0),
        },
      },
    });
  } catch (error) {
    console.error('Error fetching AI usage:', error);
    return NextResponse.json(
      { error: 'Failed to fetch AI usage' },
      { status: 500 }
    );
  }
}

// POST /api/ai/usage - Record AI usage
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { providerId, model, tokensUsed, cost, requestType, queryText, responseTime, success, errorMsg } = body;

    if (!providerId || !model || !requestType) {
      return NextResponse.json(
        { error: 'Missing required fields: providerId, model, requestType' },
        { status: 400 }
      );
    }

    const usage = await prisma.aIUsage.create({
      data: {
        providerId,
        model,
        tokensUsed: tokensUsed || 0,
        cost: cost || 0,
        requestType,
        queryText,
        responseTime,
        success: success ?? true,
        errorMsg,
      },
    });

    return NextResponse.json({
      success: true,
      data: { id: usage.id },
    });
  } catch (error) {
    console.error('Error recording AI usage:', error);
    return NextResponse.json(
      { error: 'Failed to record AI usage' },
      { status: 500 }
    );
  }
}
