export const TIMEFRAMES = [
  { value: "M1", label: "1 Minute" },
  { value: "M5", label: "5 Minutes" },
  { value: "M15", label: "15 Minutes" },
  { value: "M30", label: "30 Minutes" },
  { value: "H1", label: "1 Hour" },
  { value: "H4", label: "4 Hours" },
  { value: "D1", label: "Daily" },
  { value: "W1", label: "Weekly" },
  { value: "MN1", label: "Monthly" },
] as const;

export const CURRENCY_PAIRS = [
  "EURUSD",
  "GBPUSD",
  "USDJPY",
  "USDCHF",
  "AUDUSD",
  "USDCAD",
  "NZDUSD",
  "EURJPY",
  "GBPJPY",
  "EURGBP",
  "AUDJPY",
  "EURAUD",
  "EURCHF",
  "AUDCAD",
  "GBPCHF",
  "GBPAUD",
  "GBPCAD",
  "GBPNZD",
  "AUDCHF",
  "EURCAD",
  "CADCHF",
  "NZDJPY",
  "AUDNZD",
] as const;

export const RISK_LEVELS = [
  { value: "low", label: "Conservative (1-2% risk)" },
  { value: "medium", label: "Moderate (2-5% risk)" },
  { value: "high", label: "Aggressive (5%+ risk)" },
] as const;
