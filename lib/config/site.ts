export const siteConfig = {
  name: "TradeBot Forge",
  description:
    "Professional MQL5 Trading Bot Development & Automation Solutions",
  url: "https://tradebotforge.com",
  author: {
    name: "Franklin",
    email: "contact@tradebotforge.com",
  },

  // Navigation structure
  nav: {
    main: [
      { title: "Services", href: "/services" },
      { title: "Ready Bots", href: "/bots" },
      { title: "Custom Development", href: "/custom" },
      { title: "About", href: "/about" },
      { title: "Contact", href: "/contact" },
    ],
    footer: [
      { title: "Terms", href: "/terms" },
      { title: "Privacy", href: "/privacy" },
      { title: "Support", href: "/support" },
    ],
  },

  // Business info
  business: {
    experience: "8+ years development experience",
    specialty: "MQL5 Trading Bot Automation",
    tradingExperience: "2+ years trading bot development",
    keyServices: [
      "Custom MQL5 bot development",
      "Strategy implementation",
      "Ready-to-use trading bots",
      "Bot optimization & backtesting",
    ],
  },
} as const;
