"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPercentage } from "@/lib/utils/formatters";

export function PerformanceChart() {
  const performanceData: PerformanceData[] = [
    { month: "Jan", profit: 12.5, trades: 847 },
    { month: "Feb", profit: 18.3, trades: 923 },
    { month: "Mar", profit: 15.7, trades: 1056 },
    { month: "Apr", profit: 22.1, trades: 1134 },
    { month: "May", profit: 19.8, trades: 1187 },
    { month: "Jun", profit: 25.4, trades: 1298 },
  ];

  const maxProfit = Math.max(...performanceData.map((d) => d.profit));

  return (
    <Card className="bg-slate-800/50 border-emerald-900/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          📈 Performance Overview
          <span className="ml-auto text-sm text-emerald-400 font-normal">
            Last 6 Months
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {performanceData.map((data) => {
            const barWidth = (data.profit / maxProfit) * 100;
            return (
              <div
                key={data.month}
                className="flex items-center justify-between"
              >
                <div className="flex items-center space-x-3 w-24">
                  <span className="text-sm text-slate-400 font-mono">
                    {data.month}
                  </span>
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-slate-700/30 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${barWidth}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-right w-20">
                  <div className="text-emerald-400 font-semibold">
                    {formatPercentage(data.profit)}
                  </div>
                  <div className="text-xs text-slate-500">
                    {data.trades} trades
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-700/50">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-emerald-400">19.3%</div>
              <div className="text-xs text-slate-400">Avg Monthly</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">6,445</div>
              <div className="text-xs text-slate-400">Total Trades</div>
            </div>
            <div>
              <div className="text-lg font-bold text-emerald-400">72.8%</div>
              <div className="text-xs text-slate-400">Win Rate</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
