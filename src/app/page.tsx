import SearchBox from '@/components/SearchBox';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section - 墨韵系列 */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* 背景层次 */}
        <div className="absolute inset-0">
          {/* 主背景渐变 */}
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-ivory)] via-[var(--color-paper)] to-[var(--color-ivory)]" />

          {/* 装饰性圆形 - 墨韵流动 */}
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[var(--color-coral)]/[0.03] rounded-full blur-3xl animate-ink-float" />
          <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-[var(--color-gold)]/[0.04] rounded-full blur-3xl animate-ink-float delay-300" />

          {/* 对角线装饰 */}
          <div className="absolute top-0 right-0 w-1/2 h-full overflow-hidden opacity-[0.02]">
            <div className="absolute top-0 right-0 w-full h-full border-l border-[var(--color-ink)] transform rotate-12 translate-x-1/2" />
          </div>
        </div>

        {/* 主要内容 */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* 标签 - 淡入 */}
          <div className="animate-ink-fade-in">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/80 backdrop-blur-sm border border-[var(--color-mist)] rounded-full text-sm font-medium text-[var(--color-ink-light)] shadow-sm">
              <span className="w-1.5 h-1.5 bg-[var(--color-coral)] rounded-full animate-ink-pulse" />
              AI 驱动的商品选购专家
            </span>
          </div>

          {/* 主标题 - 墨韵渐入 */}
          <h1 className="mt-10 text-5xl md:text-7xl font-serif font-semibold leading-[1.15] animate-ink-fade-in delay-100">
            <span className="block text-[var(--color-ink)]">说出你的需求</span>
            <span className="block mt-3 text-gradient">AI 帮你选好物</span>
          </h1>

          {/* 副标题 */}
          <p className="mt-8 text-lg md:text-xl text-[var(--color-ink-light)]/80 max-w-2xl mx-auto leading-relaxed animate-ink-fade-in delay-200">
            无需了解专业参数，AI 自动分析行业标准
            <br className="hidden md:block" />
            用通俗易懂的方式，帮你做出明智选择
          </p>

          {/* 搜索框 - 延迟动画 */}
          <div className="mt-12 animate-ink-fade-in delay-300">
            <SearchBox />
          </div>

          {/* 热门品类标签 - 延迟动画 */}
          <div className="mt-14 animate-ink-fade-in delay-400">
            <p className="text-sm text-[var(--color-text-muted)] mb-5">热门搜索</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: '空气净化器', emoji: '🌬️' },
                { name: '吸尘器', emoji: '🔌' },
                { name: '扫地机器人', emoji: '🤖' },
                { name: '加湿器', emoji: '💧' },
                { name: '空调', emoji: '❄️' },
                { name: '冰箱', emoji: '🧊' }
              ].map((item, index) => (
                <Link
                  key={item.name}
                  href={`/query?q=${encodeURIComponent(item.name)}`}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-paper)] border border-[var(--color-mist)] rounded-full text-sm text-[var(--color-ink)] hover:border-[var(--color-coral)]/50 hover:shadow-md hover:bg-white transition-all duration-300 font-medium"
                  style={{ animationDelay: `${500 + index * 80}ms` }}
                >
                  <span className="text-base">{item.emoji}</span>
                  <span className="font-medium">{item.name}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-coral)]">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 底部装饰 */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-ink-fade-in delay-700">
          <span className="text-xs text-[var(--color-text-muted)]">向下滚动探索更多</span>
          <div className="w-5 h-8 border-2 border-[var(--color-mist)] rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-[var(--color-coral)]/60 rounded-full animate-ink-float" />
          </div>
        </div>
      </section>

      {/* Features Section - 特色展示 */}
      <section className="py-24 px-6 bg-white relative">
        <div className="max-w-6xl mx-auto">
          {/* 标题 */}
          <div className="text-center mb-16 animate-ink-fade-in">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--color-ink)]">
              为什么选择拔草台
            </h2>
            <p className="mt-4 text-[var(--color-text-muted)]">
              重新定义商品选购体验
            </p>
          </div>

          {/* 特性卡片 - 三列布局 */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* 特性 1 */}
            <div className="group animate-ink-fade-in delay-100">
              <div className="paper-card rounded-2xl p-8 h-full hover-lift">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--color-coral)]/10 to-[var(--color-gold)]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-[var(--color-coral)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[var(--color-ink)] mb-3">AI 智能分析</h3>
                <p className="text-[var(--color-text-muted)] leading-relaxed">
                  自动检索行业权威标准，提取关键参数，用通俗易懂的方式解释给你听
                </p>
              </div>
            </div>

            {/* 特性 2 */}
            <div className="group animate-ink-fade-in delay-200">
              <div className="paper-card rounded-2xl p-8 h-full hover-lift">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--color-jade)]/10 to-[var(--color-jade)]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-[var(--color-jade)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[var(--color-ink)] mb-3">权威来源</h3>
                <p className="text-[var(--color-text-muted)] leading-relaxed">
                  引用国家标准、行业规范，每项推荐都有据可查，让你买得放心
                </p>
              </div>
            </div>

            {/* 特性 3 */}
            <div className="group animate-ink-fade-in delay-300">
              <div className="paper-card rounded-2xl p-8 h-full hover-lift">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--color-gold)]/10 to-[var(--color-gold)]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7 text-[var(--color-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[var(--color-ink)] mb-3">秒级响应</h3>
                <p className="text-[var(--color-text-muted)] leading-relaxed">
                  热门品类 Schema 已缓存，再次查询立即返回结果，省时省力
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 装饰线 */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-transparent via-[var(--color-coral)]/30 to-transparent" />
      </section>

      {/* Example Section - 使用示例 */}
      <section className="py-24 px-6 bg-[var(--color-paper)] relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-ink-fade-in">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--color-ink)]">
              使用示例
            </h2>
          </div>

          {/* 示例卡片 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 animate-ink-fade-in delay-100 border border-[var(--color-mist)]">
            {/* 用户输入 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-ink)] text-white flex items-center justify-center text-sm font-medium">
                  你
                </div>
                <span className="text-sm text-[var(--color-text-muted)]">用户输入</span>
              </div>
              <div className="pl-11">
                <p className="text-lg text-[var(--color-ink)] font-medium">
                  "15平米婴儿房用静音空气净化器，预算1500以内"
                </p>
              </div>
            </div>

            {/* 分割线 */}
            <div className="flex items-center gap-4 my-8">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[var(--color-mist)]" />
              <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-widest">AI 回复</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[var(--color-mist)]" />
            </div>

            {/* AI 回复 */}
            <div className="space-y-4 pl-11">
              {/* 关键参数科普 */}
              <div className="bg-[var(--color-coral)]/5 border-l-2 border-[var(--color-coral)] rounded-r-lg p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[var(--color-coral)]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                    </svg>
                  </span>
                  <span className="font-semibold text-[var(--color-ink)]">关键参数科普</span>
                </div>
                <p className="text-[var(--color-ink-light)] text-sm leading-relaxed">
                  <strong className="text-[var(--color-coral)]">CADR</strong>（净化速度）：代表每小时能净化多少空气，数值越大净化越快。15平米婴儿房建议选 <strong>180m³/h</strong> 以上的...
                </p>
              </div>

              {/* 推荐方案 */}
              <div className="bg-[var(--color-jade)]/5 border-l-2 border-[var(--color-jade)] rounded-r-lg p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[var(--color-jade)]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
                    </svg>
                  </span>
                  <span className="font-semibold text-[var(--color-ink)]">推荐方案</span>
                </div>
                <p className="text-[var(--color-ink-light)] text-sm leading-relaxed">
                  推荐 <strong className="text-[var(--color-ink)]">飞利浦 AC2958</strong>，CADR 220m³/h，静音 <strong>28分贝</strong>，价格 <strong className="text-[var(--color-coral)]">¥1399</strong>...
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 背景装饰 */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-[var(--color-coral)]/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[var(--color-gold)]/[0.02] rounded-full blur-3xl" />
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-[#0a0a14] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--color-coral)] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-[var(--color-gold)] rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center animate-ink-fade-in">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
            准备好发现你的理想商品了吗？
          </h2>
          <p className="mt-6 text-white text-lg font-medium">
            开始你的智能选购之旅，让 AI 成为你的私人购物顾问
          </p>
          <div className="mt-10">
            <Link
              href="/query"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-coral)] hover:bg-[var(--color-coral-dark)] rounded-full font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-[var(--color-coral)]/40 hover:scale-105"
            >
              <span>开始探索</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 bg-white border-t border-[var(--color-mist)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-coral-dark)] rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white text-sm font-bold">种</span>
            </div>
            <span className="font-serif font-bold text-black text-lg">拔草台</span>
          </div>
          <p className="text-sm text-[var(--color-text-muted)]">
            让选购变得更简单
          </p>
          <div className="flex items-center gap-6 text-sm text-[var(--color-text-muted)]">
            <a href="#" className="hover:text-[var(--color-ink)] transition-colors">使用条款</a>
            <a href="#" className="hover:text-[var(--color-ink)] transition-colors">隐私政策</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
