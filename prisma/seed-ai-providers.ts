import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding AI providers...');

  // Check if providers already exist
  const existing = await prisma.aIProvider.count();
  if (existing > 0) {
    console.log('AI providers already exist, skipping seed');
    return;
  }

  // Create default AI providers
  const providers = [
    {
      name: 'siliconflow',
      displayName: '硅基流动',
      apiKey: process.env.SILICONFLOW_API_KEY || '',
      apiUrl: 'https://api.siliconflow.cn/v1',
      model: process.env.SILICONFLOW_MODEL || 'Qwen/Qwen2.5-72B-Instruct',
      isActive: true,
      isDefault: true,
      priority: 100,
      config: { temperature: 0.7, maxTokens: 4096 },
    },
    {
      name: 'openai',
      displayName: 'OpenAI',
      apiKey: process.env.OPENAI_API_KEY || '',
      apiUrl: process.env.OPENAI_API_URL || 'https://api.openai.com/v1',
      model: process.env.OPENAI_MODEL || 'gpt-4o',
      isActive: false,
      isDefault: false,
      priority: 90,
      config: { temperature: 0.7, maxTokens: 4096 },
    },
    {
      name: 'anthropic',
      displayName: 'Anthropic Claude',
      apiKey: process.env.ANTHROPIC_API_KEY || '',
      apiUrl: process.env.ANTHROPIC_API_URL || 'https://api.anthropic.com/v1',
      model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-20250514',
      isActive: false,
      isDefault: false,
      priority: 80,
      config: { temperature: 0.7, maxTokens: 4096 },
    },
    {
      name: 'dashscope',
      displayName: '阿里云 DashScope',
      apiKey: process.env.DASHSCOPE_API_KEY || '',
      apiUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      model: process.env.DASHSCOPE_MODEL || 'qwen-plus',
      isActive: false,
      isDefault: false,
      priority: 70,
      config: { temperature: 0.7, maxTokens: 4096 },
    },
  ];

  for (const provider of providers) {
    if (provider.apiKey) {
      await prisma.aIProvider.create({
        data: {
          ...provider,
          aiApiKeys: {
            create: {
              apiKey: provider.apiKey,
              label: 'primary',
              isActive: true,
            },
          },
        },
      });
      console.log(`Created provider: ${provider.displayName}`);
    }
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
