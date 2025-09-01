"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils/formatters";

export function LiveTradeStream() {
  const [trades, setTrades] = useState<LiveTrade[]>([]);

  useEffect(() => {
    // Simulate live trades - replace with WebSocket connection
    const generateTrade = (): LiveTrade => {
      const pairs = ["EURUSD", "GBPUSD", "USDJPY", "AUDUSD"];
      const bots = ["Scalper Pro", "Trend Master", "Breakout Hunter"];
      const pair = pairs[Math.floor(Math.random() * pairs.length)];

      return {
        id: Date.now().toString(),
        pair,
        type: Math.random() > 0.5 ? "BUY" : "SELL",
        entry: 1.0 + Math.random() * 0.5,
        current: 1.0 + Math.random() * 0.5,
        profit: (Math.random() - 0.3) * 150,
        time: new Date().toLocaleTimeString(),
        bot: bots[Math.floor(Math.random() * bots.length)],
      };
    };

    const interval = setInterval(() => {
      setTrades((prev) => {
        const newTrade = generateTrade();
        return [newTrade, ...prev.slice(0, 4)]; // Keep last 5 trades
      });
    }, 3000);

    // Initial trades
    setTrades([generateTrade(), generateTrade(), generateTrade()]);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-slate-800/50 border-emerald-900/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          📊 Live Trade Stream
          <span className="ml-auto text-sm text-emerald-400 font-normal animate-pulse">
            ● LIVE
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {trades.map((trade, i) => (
            <div
              key={trade.id + i}
              className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg border border-slate-700/30 animate-in slide-in-from-top duration-300"
            >
              <div className="flex items-center space-x-3">
                <Badge
                  className={`${
                    trade.type === "BUY"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : "bg-red-500/10 text-red-400 border-red-500/20"
                  }`}
                >
                  {trade.type}
                </Badge>
                <div>
                  <div className="text-white font-semibold text-sm">
                    {trade.pair}
                  </div>
                  <div className="text-slate-400 text-xs">{trade.bot}</div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`font-semibold ${
                    trade.profit > 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {trade.profit > 0 ? "+" : ""}
                  {formatCurrency(trade.profit)}
                </div>
                <div className="text-slate-500 text-xs">{trade.time}</div>
              </div>
            </div>
          ))}
        </div>
        {trades.length === 0 && (
          <div className="text-center text-slate-500 py-8">
            Connecting to live feed...
          </div>
        )}
      </CardContent>
    </Card>
  );
}
