import { getActiveAIProvider, AIProviderConfig } from './ai-config';
import { recordAIUsage } from './ai-config';
import { SCHEMA_GENERATION_PROMPT, RECOMMENDATION_PROMPT, EXPLANATION_PROMPT } from './prompts';

export interface LLMRequest {
  messages: Array<{
    role: 'system' | 'user' | 'assistant';
    content: string;
  }>;
  temperature?: number;
  maxTokens?: number;
}

export interface LLMResponse {
  content: string;
  usage?: {
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
  };
}

// Call LLM API based on provider type
export async function callLLM(request: LLMRequest): Promise<LLMResponse> {
  const provider = await getActiveAIProvider();

  if (!provider) {
    throw new Error('No active AI provider configured');
  }

  const startTime = Date.now();
  let response: Response;

  try {
    switch (provider.name) {
      case 'zhipu':
        response = await callZhipuAPI(provider, request);
        break;
      case 'openai':
        response = await callOpenAIAPI(provider, request);
        break;
      case 'anthropic':
        response = await callAnthropicAPI(provider, request);
        break;
      case 'siliconflow':
      case 'dashscope':
      case 'deepseek':
        response = await callOpenAICompatibleAPI(provider, request);
        break;
      default:
        throw new Error(`Unsupported provider: ${provider.name}`);
    }

    const responseTime = Date.now() - startTime;
    const responseText = await response.text();

    if (!response.ok) {
      console.error(`LLM API error: ${response.status} ${responseText}`);
      await recordAIUsage(
        provider.id,
        provider.model,
        0,
        0,
        'schema_generation',
        request.messages[request.messages.length - 1]?.content,
        responseTime,
        false,
        responseText
      );
      throw new Error(`LLM API failed: ${response.status}`);
    }

    const data = JSON.parse(responseText);
    const content = extractContent(data, provider.name);

    // Estimate token usage (rough approximation)
    const inputTokens = Math.ceil(JSON.stringify(request).length / 4);
    const outputTokens = Math.ceil(content.length / 4);

    // Record usage (cost is 0 for now, can be calculated based on provider pricing)
    await recordAIUsage(
      provider.id,
      provider.model,
      inputTokens + outputTokens,
      0,
      'schema_generation',
      request.messages[request.messages.length - 1]?.content,
      responseTime,
      true
    );

    return {
      content,
      usage: {
        inputTokens,
        outputTokens,
        totalTokens: inputTokens + outputTokens,
      },
    };
  } catch (error) {
    const responseTime = Date.now() - startTime;
    await recordAIUsage(
      provider.id,
      provider.model,
      0,
      0,
      'schema_generation',
      request.messages[request.messages.length - 1]?.content,
      responseTime,
      false,
      error instanceof Error ? error.message : 'Unknown error'
    );
    throw error;
  }
}

// Zhipu GLM API (智谱 GLM)
async function callZhipuAPI(provider: AIProviderConfig, request: LLMRequest): Promise<Response> {
  const url = `${provider.apiUrl}/chat/completions`;

  // Zhipu uses OpenAI-compatible format
  const body = {
    model: provider.model,
    messages: request.messages,
    temperature: request.temperature ?? 0.7,
    max_tokens: request.maxTokens ?? 4096,
  };

  return fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${provider.apiKey}`,
    },
    body: JSON.stringify(body),
  });
}

// OpenAI API
async function callOpenAIAPI(provider: AIProviderConfig, request: LLMRequest): Promise<Response> {
  const url = `${provider.apiUrl}/chat/completions`;

  const body = {
    model: provider.model,
    messages: request.messages,
    temperature: request.temperature ?? 0.7,
    max_tokens: request.maxTokens ?? 4096,
  };

  return fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${provider.apiKey}`,
    },
    body: JSON.stringify(body),
  });
}

// Anthropic Claude API
async function callAnthropicAPI(provider: AIProviderConfig, request: LLMRequest): Promise<Response> {
  const url = `${provider.apiUrl}/messages`;

  // Convert messages to Anthropic format
  const systemMessage = request.messages.find(m => m.role === 'system');
  const userMessages = request.messages.filter(m => m.role !== 'system');

  const body = {
    model: provider.model,
    messages: userMessages.map(m => ({ role: m.role, content: m.content })),
    system: systemMessage?.content,
    temperature: request.temperature ?? 0.7,
    max_tokens: request.maxTokens ?? 4096,
  };

  return fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': provider.apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify(body),
  });
}

// OpenAI-compatible API (SiliconFlow, DashScope, DeepSeek, etc.)
async function callOpenAICompatibleAPI(provider: AIProviderConfig, request: LLMRequest): Promise<Response> {
  const url = `${provider.apiUrl}/chat/completions`;

  const body = {
    model: provider.model,
    messages: request.messages,
    temperature: request.temperature ?? 0.7,
    max_tokens: request.maxTokens ?? 4096,
  };

  return fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${provider.apiKey}`,
    },
    body: JSON.stringify(body),
  });
}

// Extract content from response based on provider
function extractContent(data: any, providerName: string): string {
  if (providerName === 'anthropic') {
    return data.content?.[0]?.text || '';
  }
  // OpenAI-compatible format
  return data.choices?.[0]?.message?.content || '';
}

// Build prompt for schema generation
export function buildSchemaPrompt(query: string, categorySlug: string): LLMRequest {
  return {
    messages: [
      { role: 'system', content: SCHEMA_GENERATION_PROMPT.system },
      { role: 'user', content: SCHEMA_GENERATION_PROMPT.user(query, categorySlug) },
    ],
    temperature: 0.7,
    maxTokens: 4096,
  };
}

// Build prompt for product recommendations
export function buildRecommendationPrompt(query: string, categorySlug: string, schema: string): LLMRequest {
  return {
    messages: [
      { role: 'system', content: RECOMMENDATION_PROMPT.system },
      { role: 'user', content: RECOMMENDATION_PROMPT.user(query, categorySlug, schema) },
    ],
    temperature: 0.8,
    maxTokens: 4096,
  };
}

// Build prompt for explanation generation
export function buildExplanationPrompt(categoryName: string, schema: string): LLMRequest {
  return {
    messages: [
      { role: 'system', content: EXPLANATION_PROMPT.system },
      { role: 'user', content: EXPLANATION_PROMPT.user(categoryName, schema) },
    ],
    temperature: 0.7,
    maxTokens: 2048,
  };
}

// Parse schema from LLM response
export function parseSchemaFromResponse(content: string) {
  try {
    // Try to extract JSON from the response
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return JSON.parse(content);
  } catch (error) {
    console.error('Failed to parse schema from LLM response:', error);
    return null;
  }
}

// Parse object from LLM response (for explanation)
export function parseObjectFromResponse(content: string) {
  try {
    // Try to extract JSON object from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return JSON.parse(content);
  } catch (error) {
    console.error('Failed to parse object from LLM response:', error);
    return null;
  }
}