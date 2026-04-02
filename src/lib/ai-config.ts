import prisma from './prisma';

export interface AIProviderConfig {
  id: string;
  name: string;
  displayName: string;
  apiKey: string;
  apiUrl: string;
  model: string;
  isActive: boolean;
  isDefault: boolean;
  priority: number;
  config?: {
    temperature?: number;
    maxTokens?: number;
    [key: string]: any;
  };
}

// Get the active AI provider (default or highest priority)
export async function getActiveAIProvider(): Promise<AIProviderConfig | null> {
  try {
    // First try to get the default provider
    let provider = await prisma.aIProvider.findFirst({
      where: { isDefault: true, isActive: true },
    });

    // If no default, get the highest priority active provider
    if (!provider) {
      provider = await prisma.aIProvider.findFirst({
        where: { isActive: true },
        orderBy: { priority: 'desc' },
      });
    }

    if (!provider) {
      return null;
    }

    return {
      id: provider.id,
      name: provider.name,
      displayName: provider.displayName,
      apiKey: provider.apiKey,
      apiUrl: provider.apiUrl,
      model: provider.model,
      isActive: provider.isActive,
      isDefault: provider.isDefault,
      priority: provider.priority,
      config: provider.config as any,
    };
  } catch (error) {
    console.error('Error getting active AI provider:', error);
    return null;
  }
}

// Get all active AI providers
export async function getActiveAIProviders(): Promise<AIProviderConfig[]> {
  try {
    const providers = await prisma.aIProvider.findMany({
      where: { isActive: true },
      orderBy: { priority: 'desc' },
    });

    return providers.map(p => ({
      id: p.id,
      name: p.name,
      displayName: p.displayName,
      apiKey: p.apiKey,
      apiUrl: p.apiUrl,
      model: p.model,
      isActive: p.isActive,
      isDefault: p.isDefault,
      priority: p.priority,
      config: p.config as any,
    }));
  } catch (error) {
    console.error('Error getting active AI providers:', error);
    return [];
  }
}

// Record AI usage
export async function recordAIUsage(
  providerId: string,
  model: string,
  tokensUsed: number,
  cost: number,
  requestType: string,
  queryText?: string,
  responseTime?: number,
  success: boolean = true,
  errorMsg?: string
) {
  try {
    await prisma.aIUsage.create({
      data: {
        providerId,
        model,
        tokensUsed,
        cost,
        requestType,
        queryText,
        responseTime,
        success,
        errorMsg,
      },
    });
  } catch (error) {
    console.error('Error recording AI usage:', error);
  }
}

// Update last used timestamp for API key
export async function updateApiKeyLastUsed(apiKeyId: string) {
  try {
    await prisma.aIApiKey.update({
      where: { id: apiKeyId },
      data: { lastUsedAt: new Date() },
    });
  } catch (error) {
    console.error('Error updating API key last used:', error);
  }
}

// Supported AI providers configuration
export const SUPPORTED_PROVIDERS = {
  openai: {
    name: 'openai',
    displayName: 'OpenAI',
    apiUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o',
    supports: ['chat'],
  },
  anthropic: {
    name: 'anthropic',
    displayName: 'Anthropic Claude',
    apiUrl: 'https://api.anthropic.com/v1',
    defaultModel: 'claude-sonnet-4-20250514',
    supports: ['chat'],
  },
  siliconflow: {
    name: 'siliconflow',
    displayName: '硅基流动',
    apiUrl: 'https://api.siliconflow.cn/v1',
    defaultModel: 'Qwen/Qwen2.5-72B-Instruct',
    supports: ['chat', 'embedding'],
  },
  dashscope: {
    name: 'dashscope',
    displayName: '阿里云 DashScope',
    apiUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    defaultModel: 'qwen-plus',
    supports: ['chat', 'embedding'],
  },
  moonshot: {
    name: 'moonshot',
    displayName: '月之暗面 Moonshot',
    apiUrl: 'https://api.moonshot.cn/v1',
    defaultModel: 'moonshot-v1-8k',
    supports: ['chat'],
  },
  deepseek: {
    name: 'deepseek',
    displayName: 'DeepSeek',
    apiUrl: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-chat',
    supports: ['chat'],
  },
  zhipu: {
    name: 'zhipu',
    displayName: '智谱 GLM',
    apiUrl: 'https://open.bigmodel.cn/api/paas/v4',
    defaultModel: 'glm-5-flash',
    supports: ['chat'],
  },
} as const;

export type SupportedProvider = keyof typeof SUPPORTED_PROVIDERS;
