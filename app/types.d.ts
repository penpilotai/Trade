interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: {
    name: string;
    email: string;
  };
  nav: {
    main: NavItem[];
    footer: NavItem[];
  };
  business: {
    experience: string;
    specialty: string;
    tradingExperience: string;
    keyServices: string[];
  };
}

interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
}

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

// Trading bot related types
interface TradingBot {
  id: string;
  name: string;
  description: string;
  strategy: string;
  timeframe: string[];
  winRate: number;
  monthlyReturn: number;
  drawdown: number;
  price: number;
  backtestPeriod: string;
  currency: string[];
  status: "available" | "sold-out" | "coming-soon";
  features: string[];
  tags: string[];
  downloadUrl?: string;
  lastUpdated: string;
}

interface CustomBotRequest {
  strategy: string;
  timeframes: string[];
  riskLevel: "low" | "medium" | "high";
  budget: string;
  timeline: string;
  additionalRequirements?: string;
}

interface LiveTrade {
  id: string;
  pair: string;
  type: "BUY" | "SELL";
  entry: number;
  current: number;
  profit: number;
  time: string;
  bot: string;
}

interface PerformanceData {
  month: string;
  profit: number;
  trades: number;
}

interface LiveMarketData {
  pair: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  trend: "up" | "down" | "neutral";
}
