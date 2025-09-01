import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function UrgencyBanner() {
  return (
    <div className="bg-gradient-to-r from-emerald-600/10 to-cyan-600/10 border border-emerald-500/20 rounded-xl p-6 mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-white font-semibold mb-1">
            ⚡ Limited Time Offer
          </h3>
          <p className="text-slate-300 text-sm">
            50% off custom bot development for next 3 clients. Save $750+
          </p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 whitespace-nowrap">
          Claim Discount
        </Button>
      </div>
    </div>
  );
}

export function SocialProof() {
  const stats = [
    { label: "Successful Deployments", value: "127+", icon: "🚀" },
    { label: "Countries Served", value: "23", icon: "🌍" },
    { label: "Client Retention", value: "94%", icon: "🤝" },
    { label: "Average ROI", value: "18.7%", icon: "💰" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="bg-slate-800/30 border-emerald-900/20 text-center"
        >
          <CardContent className="p-4">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-xl font-bold text-emerald-400">
              {stat.value}
            </div>
            <div className="text-xs text-slate-400">{stat.label}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
