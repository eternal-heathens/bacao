import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/ai/providers - List all AI providers
export async function GET(request: NextRequest) {
  try {
    const providers = await prisma.aIProvider.findMany({
      orderBy: { priority: 'desc' },
      include: {
        aiApiKeys: {
          where: { isActive: true },
          select: {
            id: true,
            label: true,
            expiresAt: true,
            lastUsedAt: true,
            createdAt: true,
          },
        },
      },
    });

    // Return without sensitive API keys
    const safeProviders = providers.map(p => ({
      ...p,
      apiKey: undefined,
      apiKeys: p.aiApiKeys,
    }));

    return NextResponse.json({ success: true, data: safeProviders });
  } catch (error) {
    console.error('Error fetching AI providers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch AI providers' },
      { status: 500 }
    );
  }
}

// POST /api/ai/providers - Create a new AI provider
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, displayName, apiKey, apiUrl, model, isActive, isDefault, priority, config } = body;

    if (!name || !apiKey || !apiUrl || !model) {
      return NextResponse.json(
        { error: 'Missing required fields: name, apiKey, apiUrl, model' },
        { status: 400 }
      );
    }

    // If this is set as default, unset other defaults
    if (isDefault) {
      await prisma.aIProvider.updateMany({
        where: { isDefault: true },
        data: { isDefault: false },
      });
    }

    // Create provider and initial API key
    const provider = await prisma.aIProvider.create({
      data: {
        name,
        displayName: displayName || name,
        apiKey,
        apiUrl,
        model,
        isActive: isActive ?? true,
        isDefault: isDefault ?? false,
        priority: priority ?? 0,
        config: config || {},
        aiApiKeys: {
          create: {
            apiKey,
            label: 'primary',
            isActive: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: provider.id,
        name: provider.name,
        displayName: provider.displayName,
        apiUrl: provider.apiUrl,
        model: provider.model,
        isActive: provider.isActive,
        isDefault: provider.isDefault,
        priority: provider.priority,
      },
    });
  } catch (error) {
    console.error('Error creating AI provider:', error);
    return NextResponse.json(
      { error: 'Failed to create AI provider' },
      { status: 500 }
    );
  }
}

// PUT /api/ai/providers - Update an AI provider
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, displayName, apiKey, apiUrl, model, isActive, isDefault, priority, config } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Provider ID is required' },
        { status: 400 }
      );
    }

    // If this is set as default, unset other defaults
    if (isDefault) {
      await prisma.aIProvider.updateMany({
        where: { isDefault: true, id: { not: id } },
        data: { isDefault: false },
      });
    }

    const updateData: any = {};
    if (name) updateData.name = name;
    if (displayName) updateData.displayName = displayName;
    if (apiKey) updateData.apiKey = apiKey;
    if (apiUrl) updateData.apiUrl = apiUrl;
    if (model) updateData.model = model;
    if (isActive !== undefined) updateData.isActive = isActive;
    if (isDefault !== undefined) updateData.isDefault = isDefault;
    if (priority !== undefined) updateData.priority = priority;
    if (config) updateData.config = config;

    const provider = await prisma.aIProvider.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      data: {
        id: provider.id,
        name: provider.name,
        displayName: provider.displayName,
        apiUrl: provider.apiUrl,
        model: provider.model,
        isActive: provider.isActive,
        isDefault: provider.isDefault,
        priority: provider.priority,
      },
    });
  } catch (error) {
    console.error('Error updating AI provider:', error);
    return NextResponse.json(
      { error: 'Failed to update AI provider' },
      { status: 500 }
    );
  }
}

// DELETE /api/ai/providers - Delete an AI provider
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Provider ID is required' },
        { status: 400 }
      );
    }

    await prisma.aIProvider.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting AI provider:', error);
    return NextResponse.json(
      { error: 'Failed to delete AI provider' },
      { status: 500 }
    );
  }
}
