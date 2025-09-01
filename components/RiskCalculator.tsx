"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency } from "@/lib/utils/formatters";

export function RiskCalculator() {
  const [capital, setCapital] = useState("10000");
  const [riskPercent, setRiskPercent] = useState("2");
  const [calculated, setCalculated] = useState(false);

  const handleCalculate = () => {
    setCalculated(true);
  };

  const capitalAmount = parseFloat(capital) || 0;
  const risk = parseFloat(riskPercent) || 0;
  const riskAmount = (capitalAmount * risk) / 100;
  const monthlyTarget = capitalAmount * 0.15; // 15% monthly target

  return (
    <Card className="bg-slate-800/50 border-emerald-900/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          🧮 Risk Calculator
          <span className="ml-auto text-sm text-emerald-400 font-normal">
            Free Tool
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="capital" className="text-slate-300">
            Trading Capital
          </Label>
          <Input
            id="capital"
            type="number"
            placeholder="10000"
            value={capital}
            onChange={(e) => setCapital(e.target.value)}
            className="bg-slate-700/50 border-slate-600 text-white"
          />
        </div>

        <div>
          <Label htmlFor="risk" className="text-slate-300">
            Risk Per Trade (%)
          </Label>
          <Select value={riskPercent} onValueChange={setRiskPercent}>
            <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-600">
              <SelectItem value="1">1% - Conservative</SelectItem>
              <SelectItem value="2">2% - Moderate</SelectItem>
              <SelectItem value="3">3% - Balanced</SelectItem>
              <SelectItem value="5">5% - Aggressive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={handleCalculate}
          className="w-full bg-emerald-600 hover:bg-emerald-700"
        >
          Calculate Risk
        </Button>

        {calculated && (
          <div className="space-y-3 pt-4 border-t border-slate-700/50">
            <div className="flex justify-between">
              <span className="text-slate-400">Risk per trade:</span>
              <span className="text-red-400 font-semibold">
                {formatCurrency(riskAmount)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Monthly target (15%):</span>
              <span className="text-emerald-400 font-semibold">
                {formatCurrency(monthlyTarget)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Recommended bot:</span>
              <span className="text-emerald-400 font-semibold">
                {capitalAmount < 5000
                  ? "Scalper Pro"
                  : capitalAmount < 25000
                  ? "Trend Master"
                  : "Custom Solution"}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
