import { formatPercentage } from "@/lib/utils/formatters";

// Server component for live market data
export async function MarketTicker() {
  // Simulate real-time data - replace with actual API
  const marketData: LiveMarketData[] = [
    {
      pair: "EURUSD",
      price: 1.0875,
      change: 0.0023,
      changePercent: 0.21,
      volume: 1247853,
      trend: "up",
    },
    {
      pair: "GBPUSD",
      price: 1.2634,
      change: -0.0012,
      changePercent: -0.09,
      volume: 892641,
      trend: "down",
    },
    {
      pair: "USDJPY",
      price: 149.73,
      change: 0.45,
      changePercent: 0.3,
      volume: 1456789,
      trend: "up",
    },
    {
      pair: "AUDUSD",
      price: 0.6721,
      change: 0.0034,
      changePercent: 0.51,
      volume: 734521,
      trend: "up",
    },
  ];

  return (
    <div className="bg-slate-900/50 border border-emerald-900/20 rounded-xl p-4 backdrop-blur-sm">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
        Live Market Data
      </h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {marketData.map((data) => (
          <div key={data.pair} className="text-center">
            <div className="text-sm font-mono text-slate-300">{data.pair}</div>
            <div className="text-lg font-bold text-white">
              {data.price.toFixed(4)}
            </div>
            <div
              className={`text-sm font-semibold ${
                data.trend === "up"
                  ? "text-emerald-400"
                  : data.trend === "down"
                  ? "text-red-400"
                  : "text-slate-400"
              }`}
            >
              {data.trend === "up" ? "↗" : data.trend === "down" ? "↘" : "→"}{" "}
              {formatPercentage(data.changePercent)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
