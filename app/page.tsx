// app/page.tsx
import { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { contentConfig } from "@/lib/config/content";
import { sampleBots } from "@/lib/data/bots";
import { testimonials } from "@/lib/data/testimonials";
import { formatCurrency, formatPercentage } from "@/lib/utils/formatters";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MarketTicker } from "@/components/TradingIndicators";
import { SocialProof, UrgencyBanner } from "@/components/CTASection";
import { RiskCalculator } from "@/components/RiskCalculator";
import { LiveTradeStream } from "@/components/LiveTradeStream";
import { PerformanceChart } from "@/components/PerformanceChart";
import { TrustIndicators } from "@/components/TrustIndicators";

export const metadata: Metadata = {
  title: `${siteConfig.name} - Professional MQL5 Trading Bot Development`,
  description: siteConfig.description,
  keywords:
    "MQL5, trading bots, automated trading, forex automation, custom trading bots",
};

// Server Component - Real-time market data simulation
async function getMarketStats() {
  // Simulate API call - replace with real data
  return {
    totalTrades: 47832,
    successRate: 73.2,
    totalProfit: 2847329,
    activeBots: 127,
    uptime: 99.7,
  };
}

export default async function HomePage() {
  const marketStats = await getMarketStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
      {/* Navigation */}
      <nav className="border-b border-emerald-900/20 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-slate-900 font-bold text-sm">TB</span>
              </div>
              <span className="text-xl font-bold text-white">
                {siteConfig.name}
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {siteConfig.nav.main.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  {item.title}
                </a>
              ))}
            </div>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="mb-6">
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 mb-4">
              🚀 4 Ready-to-Deploy Bots Available
            </Badge>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              {contentConfig.hero.title}
            </span>
          </h1>

          <p className="text-xl text-slate-300 mb-4 max-w-3xl mx-auto leading-relaxed">
            {contentConfig.hero.subtitle}
          </p>

          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
            {contentConfig.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3"
            >
              {contentConfig.hero.cta.primary} →
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 px-8 py-3"
            >
              {contentConfig.hero.cta.secondary}
            </Button>
          </div>
        </div>

        {/* Live Market Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 bg-slate-900/50 rounded-2xl p-6 border border-emerald-900/20 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">
              {marketStats.totalTrades.toLocaleString()}
            </div>
            <div className="text-sm text-slate-400">Total Trades</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">
              {formatPercentage(marketStats.successRate)}
            </div>
            <div className="text-sm text-slate-400">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">
              {formatCurrency(marketStats.totalProfit)}
            </div>
            <div className="text-sm text-slate-400">Total Profit</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">
              {marketStats.activeBots}
            </div>
            <div className="text-sm text-slate-400">Active Bots</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">
              {formatPercentage(marketStats.uptime)}
            </div>
            <div className="text-sm text-slate-400">Uptime</div>
          </div>
          {/* Live Market Ticker */}
          <div className="mb-12">
            <MarketTicker />
          </div>
        </div>
      </section>

      {/* Urgency Banner */}
      <section className="py-8 px-6">
        <div className="container mx-auto max-w-6xl">
          <UrgencyBanner />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose Our{" "}
              <span className="text-emerald-400">Trading Bots</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Professional-grade automation built by experienced developers who
              understand both code and markets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contentConfig.features.map((feature, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-emerald-900/20 hover:border-emerald-500/40 transition-all duration-300 group"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                    <span className="text-emerald-400 text-2xl">
                      {feature.icon === "code" && "⚡"}
                      {feature.icon === "bot" && "🤖"}
                      {feature.icon === "experience" && "🎯"}
                      {feature.icon === "chart" && "📈"}
                    </span>
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-300">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bots Showcase */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              <span className="text-emerald-400">Battle-Tested</span> Trading
              Bots
            </h2>
            <p className="text-xl text-slate-300">
              Ready for immediate deployment with proven track records
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {sampleBots.map((bot) => (
              <Card
                key={bot.id}
                className="bg-slate-800/50 border-emerald-900/20 hover:border-emerald-500/40 transition-all duration-300 group hover:transform hover:scale-105"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                      {bot.status === "available"
                        ? "✅ Available"
                        : "🔄 Coming Soon"}
                    </Badge>
                    <span className="text-2xl font-bold text-emerald-400">
                      {formatCurrency(bot.price)}
                    </span>
                  </div>
                  <CardTitle className="text-white text-xl">
                    {bot.name}
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    {bot.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-slate-900/50 rounded-lg">
                    <div className="text-center">
                      <div className="text-lg font-bold text-emerald-400">
                        {formatPercentage(bot.winRate)}
                      </div>
                      <div className="text-xs text-slate-400">Win Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-emerald-400">
                        {formatPercentage(bot.monthlyReturn)}
                      </div>
                      <div className="text-xs text-slate-400">Monthly ROI</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-red-400">
                        {formatPercentage(bot.drawdown)}
                      </div>
                      <div className="text-xs text-slate-400">Max DD</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {bot.features.slice(0, 3).map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center text-sm text-slate-300"
                      >
                        <span className="text-emerald-400 mr-2">✓</span>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                    Get This Bot
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              From Strategy to <span className="text-emerald-400">Profit</span>
            </h2>
            <p className="text-xl text-slate-300">
              Simple process, professional results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {contentConfig.process.map((step, index) => (
              <div key={step.step} className="text-center group">
                <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:border-emerald-400 transition-colors">
                  <span className="text-2xl font-bold text-emerald-400">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-slate-300">{step.description}</p>
                {index < contentConfig.process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-emerald-500/30 to-transparent transform translate-x-8"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof - Testimonials */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Trusted by{" "}
              <span className="text-emerald-400">Professional Traders</span>
            </h2>
            <p className="text-xl text-slate-300">
              Real results from real traders
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="bg-slate-800/50 border-emerald-900/20 hover:border-emerald-500/40 transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mr-4">
                      <span className="text-emerald-400 font-bold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-slate-400">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                  <div className="flex text-emerald-400">
                    {"★".repeat(testimonial.rating)}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="text-sm text-slate-500 mt-4">
                    {testimonial.location}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tools Section */}
      <section className="py-20 px-6 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Professional{" "}
              <span className="text-emerald-400">Trading Tools</span>
            </h2>
            <p className="text-xl text-slate-300">
              Experience our technology before you buy
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <RiskCalculator />
            </div>
            <div className="lg:col-span-1">
              <LiveTradeStream />
            </div>
            <div className="lg:col-span-1">
              <PerformanceChart />
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Credibility */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Enterprise-Grade{" "}
              <span className="text-emerald-400">Security & Reliability</span>
            </h2>
          </div>
          <TrustIndicators />
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="py-16 px-6 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <SocialProof />
        </div>
      </section>
      <section className="py-16 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl">🏆</div>
              <div className="text-lg font-semibold text-white">8+ Years</div>
              <div className="text-sm text-slate-400">
                Development Experience
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl">⚡</div>
              <div className="text-lg font-semibold text-white">2+ Years</div>
              <div className="text-sm text-slate-400">MQL5 Specialization</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl">🛡️</div>
              <div className="text-lg font-semibold text-white">100%</div>
              <div className="text-sm text-slate-400">
                Strategy Confidentiality
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl">📈</div>
              <div className="text-lg font-semibold text-white">24/7</div>
              <div className="text-sm text-slate-400">Trading Automation</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-emerald-900/20 to-cyan-900/20">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to{" "}
            <span className="text-emerald-400">Automate Your Success?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join professional traders who've eliminated emotion and maximized
            consistency with our automated solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Card className="bg-slate-800/50 border-emerald-900/20 p-6 max-w-sm">
              <h3 className="text-xl font-bold text-white mb-2">
                Custom Bot Development
              </h3>
              <p className="text-slate-300 mb-4">
                Your strategy, professionally coded
              </p>
              <p className="text-2xl font-bold text-emerald-400 mb-4">
                Starting at $1,500
              </p>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                Request Custom Bot
              </Button>
            </Card>

            <Card className="bg-slate-800/50 border-emerald-900/20 p-6 max-w-sm">
              <h3 className="text-xl font-bold text-white mb-2">
                Ready-Made Bots
              </h3>
              <p className="text-slate-300 mb-4">
                Deploy proven strategies today
              </p>
              <p className="text-2xl font-bold text-emerald-400 mb-4">
                From $299
              </p>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                Browse Bots
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-slate-950 border-t border-emerald-900/20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <span className="text-slate-900 font-bold text-sm">TB</span>
                </div>
                <span className="text-xl font-bold text-white">
                  {siteConfig.name}
                </span>
              </div>
              <p className="text-slate-400 mb-4 max-w-md">
                Professional MQL5 trading bot development with a focus on
                performance, reliability, and profitability.
              </p>
              <div className="text-sm text-slate-500">
                {siteConfig.business.experience} •{" "}
                {siteConfig.business.specialty}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Services</h3>
              <ul className="space-y-2">
                {siteConfig.business.keyServices.map((service, index) => (
                  <li key={index} className="text-slate-400 text-sm">
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Contact</h3>
              <div className="text-slate-400 text-sm space-y-2">
                <div>{siteConfig.author.email}</div>
                <div>Response within 24h</div>
                <div>Free consultation</div>
              </div>
            </div>
          </div>

          <Separator className="my-8 bg-emerald-900/20" />

          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-500 text-sm">
              © 2025 {siteConfig.name}. All rights reserved.
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {siteConfig.nav.footer.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="text-slate-500 hover:text-emerald-400 text-sm transition-colors"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
