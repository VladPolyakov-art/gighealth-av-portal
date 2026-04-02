import { ArrowUpRight, ShieldCheck, TimerReset } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  currentTier,
  improvementActions,
  overallScore,
  performanceMetrics,
  tierBenefits,
} from "../data/performance";

export function DistributionTier() {
  const improvementMetrics = performanceMetrics.filter((metric) => metric.needsImprovement);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Distribution Tier Status</h1>
          <p className="mt-1 text-gray-600">
            Current tier, qualification thresholds, and actionable steps to move up in
            distribution priority.
          </p>
        </div>
      </div>

      <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50">
        <CardContent className="pt-6">
          <div className="grid gap-6 xl:grid-cols-[1fr_auto]">
            <div className="space-y-3">
              <Badge className="bg-blue-600 hover:bg-blue-700">{currentTier}</Badge>
              <div>
                <h2 className="text-4xl font-bold text-slate-900">Overall Score {overallScore}</h2>
                <p className="mt-2 text-sm text-slate-700">
                  Tier 1 requires a score of 85 or better. You are currently 1 point short
                  of the top distribution band.
                </p>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-1">
              <div className="rounded-xl border border-white/70 bg-white/80 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Distribution Priority
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">Second</p>
              </div>
              <div className="rounded-xl border border-white/70 bg-white/80 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Premium Jobs
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">Limited</p>
              </div>
              <div className="rounded-xl border border-white/70 bg-white/80 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Rate Visibility
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">Partial</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tier Comparison Table</CardTitle>
          <p className="text-sm text-gray-600">
            Comparison of what each tier receives and the score required to qualify.
          </p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Benefit</TableHead>
                <TableHead className="text-center">Tier 1</TableHead>
                <TableHead className="text-center">Tier 2</TableHead>
                <TableHead className="text-center">Tier 3</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tierBenefits.map((row) => (
                <TableRow key={row.benefit}>
                  <TableCell className="font-medium">{row.benefit}</TableCell>
                  <TableCell className="text-center">{row.tier1}</TableCell>
                  <TableCell className="bg-blue-50 text-center font-medium text-blue-900">
                    {row.tier2}
                  </TableCell>
                  <TableCell className="text-center">{row.tier3}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>What to Improve</CardTitle>
            <p className="text-sm text-gray-600">
              Metrics currently preventing a move to Tier 1.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {improvementMetrics.map((metric) => (
              <div key={metric.name} className="rounded-xl border border-red-200 bg-red-50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-red-900">{metric.name}</p>
                    <p className="mt-1 text-sm text-red-800">
                      Current {metric.currentLabel} against target {metric.targetLabel}
                    </p>
                  </div>
                  <Badge variant="outline" className="border-red-300 text-red-700">
                    Score {metric.score}
                  </Badge>
                </div>
              </div>
            ))}

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center gap-2 text-emerald-900">
                <ShieldCheck className="h-4 w-4" />
                <span className="font-medium">Compliance rate is already at target.</span>
              </div>
              <p className="mt-2 text-sm text-emerald-800">
                Keep compliant-at-start performance at or above 95% to avoid losing points.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recommended Actions</CardTitle>
            <p className="text-sm text-gray-600">
              Specific actions to increase score and improve job distribution priority.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {improvementActions.map((action) => (
              <div key={action.title} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-slate-100 p-2 text-slate-700">
                    {action.title.includes("time-to-submit") ? (
                      <TimerReset className="h-4 w-4" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{action.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{action.detail}</p>
                    <p className="mt-2 text-sm font-medium text-blue-700">{action.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
