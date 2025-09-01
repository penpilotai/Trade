import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function TrustIndicators() {
  const certifications = [
    { name: "MQL5 Certified", verified: true },
    { name: "ISO 27001 Compliant", verified: true },
    { name: "SOC 2 Type II", verified: true },
    { name: "PCI DSS Level 1", verified: false },
  ];

  const integrations = [
    { name: "MetaTrader 5", status: "active" },
    { name: "TradingView", status: "active" },
    { name: "FIX Protocol", status: "active" },
    { name: "MT4 Bridge", status: "coming_soon" },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="bg-slate-800/50 border-emerald-900/20">
        <CardContent className="p-6">
          <h3 className="text-white font-semibold mb-4 flex items-center">
            🛡️ Security & Compliance
          </h3>
          <div className="space-y-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center justify-between"
              >
                <span className="text-slate-300 text-sm">{cert.name}</span>
                {cert.verified ? (
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                    ✓ Verified
                  </Badge>
                ) : (
                  <Badge className="bg-slate-600/30 text-slate-500 border-slate-600/30">
                    Pending
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/50 border-emerald-900/20">
        <CardContent className="p-6">
          <h3 className="text-white font-semibold mb-4 flex items-center">
            🔗 Platform Integrations
          </h3>
          <div className="space-y-3">
            {integrations.map((integration) => (
              <div
                key={integration.name}
                className="flex items-center justify-between"
              >
                <span className="text-slate-300 text-sm">
                  {integration.name}
                </span>
                {integration.status === "active" ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                    <span className="text-emerald-400 text-xs">Active</span>
                  </div>
                ) : (
                  <span className="text-slate-500 text-xs">Coming Soon</span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
