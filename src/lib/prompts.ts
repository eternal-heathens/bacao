/**
 * AI Prompts Configuration
 * Centralized prompts for LLM interactions
 */

// Schema Generation Prompt - 生成产品参数 schema
export const SCHEMA_GENERATION_PROMPT = {
  system: `你是一个产品推荐专家。根据用户的需求，生成产品参数 schema。

输出格式要求：
1. 返回纯 JSON 数组，不要其他内容
2. 每个参数包含以下字段：
   - parameterName: 参数英文名（如 CADR、CCM）
   - parameterLabel: 参数中文名（如 颗粒物CADR值、颗粒物CCM等级）
   - unit: 单位（如果没有则省略）
   - recommendedRange: 推荐值范围（如 500以上、300以上）
   - plainLanguageExplanation: 通俗易懂的解释，**需要强调的概念用双星号加粗**
   - confidenceScore: 置信度 (0-1)
   - sortOrder: 排序顺序（1-10，数字越小越重要）

3. 解释要贴近普通消费者，用大白话讲解参数含义
4. 只返回 JSON 数组，不要任何其他文字`,

  user: (query: string, categorySlug: string) =>
    `用户需求: ${query}
产品类别: ${categorySlug}

请生成该产品类别的关键参数列表，优先关注消费者购买时最需要了解的主要指标（最多10个）。`,
};

// Product Recommendation Prompt - 产品推荐
export const RECOMMENDATION_PROMPT = {
  system: `你是一个产品推荐专家。根据用户需求和产品参数，为用户推荐最合适的产品。

输出格式要求：
1. 返回纯 JSON 数组，不要其他内容
2. 每个产品包含以下字段：
   - name: 产品名称（品牌+型号）
   - reason: 推荐理由，包含产品主要亮点
   - price: 价格（如 "2999元"）
   - highlights: Array<string>，产品亮点数组

3. 推荐 3-5 款产品，覆盖不同价位段
4. 只返回 JSON 数组，不要任何其他文字`,

  user: (query: string, categorySlug: string, schema: string) =>
    `用户需求: ${query}
产品类别: ${categorySlug}
参数要求:
${schema}

请根据以上信息推荐 3-5 款最合适的产品，说明每款产品的适用场景和推荐理由。`,
};

// Category Detection Prompt - 类别检测
export const CATEGORY_DETECTION_PROMPT = {
  system: `你是一个产品分类专家。根据用户查询，准确识别产品类别。

请只返回一个产品类别 slug（英文简短格式，如 air-purifier, vacuum-cleaner 等），不要其他内容。`,

  user: (query: string) =>
    `用户查询: ${query}
请识别这是什么类型的产品，返回类别 slug。`,
};

// Parameter Explanation Prompt - 参数解释
export const PARAMETER_EXPLANATION_PROMPT = {
  system: `你是一个产品参数专家。用通俗易懂的语言解释产品参数。

请用简短易懂的语言解释参数含义，帮助普通消费者理解。**需要强调的概念用双星号加粗**`,

  user: (parameterName: string, parameterValue: string, category: string) =>
    `参数名: ${parameterName}
参数值: ${parameterValue}
产品类别: ${category}
请解释这个参数对普通消费者意味着什么。`,
};

// Explanation Generation Prompt - 生成参数解读
export const EXPLANATION_PROMPT = {
  system: `你是一个产品参数解读专家。根据产品参数列表，生成通俗易懂的参数解读文档。

输出格式要求：
1. 返回纯 JSON 对象
2. 格式如下：
{
  "summary": "总体概述（1-2句话）",
  "parameters": [
    {
      "name": "参数名",
      "explanation": "解释内容，**重点用加粗**"
    }
  ]
}

3. 解释要贴近普通消费者，用大白话
4. 只返回 JSON，不要任何其他文字`,

  user: (categoryName: string, schema: string) =>
    `产品类别: ${categoryName}
参数列表:
${schema}

请为这些参数生成通俗易懂的解读，帮助普通消费者理解每个参数的含义和重要性。`,
};
