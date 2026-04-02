import { TrendingDown, TrendingUp, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  overallScore,
  performanceMetrics,
  scoreTrend,
  currentTier,
} from "../data/performance";

function getTrendMeta(trend: "up" | "down" | "stable") {
  if (trend === "up") {
    return { icon: TrendingUp, className: "text-emerald-700" };
  }
  if (trend === "down") {
    return { icon: TrendingDown, className: "text-red-700" };
  }
  return { icon: Minus, className: "text-slate-500" };
}

function getScoreTone(score: number) {
  if (score >= 80) {
    return {
      ring: "stroke-emerald-500",
      fill: "text-emerald-700",
      label: "Green",
    };
  }
  if (score >= 60) {
    return {
      ring: "stroke-amber-500",
      fill: "text-amber-700",
      label: "Amber",
    };
  }
  return {
    ring: "stroke-red-500",
    fill: "text-red-700",
    label: "Red",
  };
}

function buildTrendPath() {
  const width = 760;
  const height = 220;
  const maxScore = 100;
  const points = scoreTrend.map((point, index) => {
    const x = (index / (scoreTrend.length - 1)) * (width - 40) + 20;
    const y = height - (point.score / maxScore) * 160 - 30;
    return `${index === 0 ? "M" : "L"} ${x} ${y}`;
  });
  return points.join(" ");
}

export function PerformanceScorecard() {
  const scoreTone = getScoreTone(overallScore);
  const circumference = 2 * Math.PI * 54;
  const progressOffset = circumference - (overallScore / 100) * circumference;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Performance Scorecard</h1>
          <p className="mt-1 text-gray-600">
            Vendor scorecard showing overall performance, category targets, and the
            last 12 months of score movement.
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-8 xl:grid-cols-[360px_minmax(0,1fr)]">
            <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-8">
              <div className="relative h-64 w-64">
                <svg className="h-64 w-64 -rotate-90" viewBox="0 0 140 140">
                  <circle
                    cx="70"
                    cy="70"
                    r="54"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="12"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r="54"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={progressOffset}
                    className={scoreTone.ring}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className={`text-6xl font-bold ${scoreTone.fill}`}>{overallScore}</span>
                  <span className="mt-2 text-sm font-medium text-gray-600">
                    Overall Score / 100
                  </span>
                  <Badge className="mt-4 bg-slate-900 hover:bg-slate-900">
                    {scoreTone.label} Score Band
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-gray-600">Current Tier</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-semibold text-gray-900">{currentTier}</div>
                  <p className="mt-2 text-sm text-gray-600">
                    Tier 1 threshold starts at 85. You are 1 point away.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-gray-600">Performance Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-semibold text-emerald-700">
                    Strong
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    Score is above the Tier 2 range and trending upward month over month.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-gray-600">Biggest Risk</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold text-red-700">Time-to-Submit</div>
                  <p className="mt-2 text-sm text-gray-600">
                    Current average is 3.2 days against a target under 3 days.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-gray-600">Review Window</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold text-gray-900">Last 12 Months</div>
                  <p className="mt-2 text-sm text-gray-600">
                    Rolling vendor scorecard used for distribution and tiering decisions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-5">
        {performanceMetrics.map((metric) => {
          const trendMeta = getTrendMeta(metric.trend);
          const TrendIcon = trendMeta.icon;

          return (
            <Card key={metric.name}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle className="text-base">{metric.name}</CardTitle>
                    <p className="mt-1 text-xs text-gray-500">{metric.metric}</p>
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${trendMeta.className}`}>
                    <TrendIcon className="h-4 w-4" />
                    <span>{metric.trendLabel}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Current</p>
                    <p className="text-3xl font-semibold text-gray-900">{metric.currentLabel}</p>
                  </div>
                  <Badge
                    variant="outline"
                    className={metric.needsImprovement ? "border-red-200 text-red-700" : ""}
                  >
                    Target {metric.targetLabel}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${
                        metric.score >= metric.targetScore ? "bg-emerald-500" : "bg-red-500"
                      }`}
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Score {metric.score}</span>
                    <span>Target {metric.targetScore}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>12-Month Overall Score Trend</CardTitle>
          <p className="text-sm text-gray-600">
            Monthly line chart of the overall performance score used for vendor review.
          </p>
        </CardHeader>
        <CardContent>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <svg viewBox="0 0 800 260" className="h-[320px] w-full">
              <g>
                {[20, 40, 60, 80, 100].map((tick, index) => {
                  const y = 220 - (tick / 100) * 160;
                  return (
                    <g key={tick}>
                      <line x1="20" y1={y} x2="780" y2={y} stroke="#e2e8f0" strokeWidth="1" />
                      <text x="0" y={y + 4} fontSize="12" fill="#64748b">
                        {tick}
                      </text>
                      {index === 0 && (
                        <text x="732" y={y - 8} fontSize="12" fill="#64748b">
                          Tier 1 threshold
                        </text>
                      )}
                    </g>
                  );
                })}
                <path
                  d={buildTrendPath()}
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {scoreTrend.map((point, index) => {
                  const x = (index / (scoreTrend.length - 1)) * 720 + 20;
                  const y = 220 - (point.score / 100) * 160 - 30;
                  return (
                    <g key={point.month}>
                      <circle cx={x} cy={y} r="5" fill="#0f766e" />
                      <text x={x - 10} y="248" fontSize="12" fill="#64748b">
                        {point.month}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
