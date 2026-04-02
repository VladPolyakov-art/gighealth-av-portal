import { useState } from "react";
import { Calendar, DollarSign, Download, TrendingDown, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ReportingNav } from "../components/reporting/ReportingNav";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  agingBuckets,
  financialTrendData,
  paymentTimingData,
  topRevenueProfessionals,
} from "../data/reporting";

export function FinancialSummaries() {
  const [dateRange, setDateRange] = useState("ytd");

  const totalInvoiced = financialTrendData.reduce((sum, month) => sum + month.invoiced, 0);
  const totalPaid = financialTrendData.reduce((sum, month) => sum + month.paid, 0);
  const totalOutstanding = financialTrendData.reduce(
    (sum, month) => sum + month.outstanding,
    0
  );
  const avgDaysToPayment = 18.5;

  const toneClasses = {
    green: "bg-green-50 text-green-700 [&_svg]:text-green-600",
    amber: "bg-amber-50 text-amber-700 [&_svg]:text-amber-600",
    orange: "bg-orange-50 text-orange-700 [&_svg]:text-orange-600",
    red: "bg-red-50 text-red-700 [&_svg]:text-red-600",
  } as const;

  return (
    <div className="space-y-6 p-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Financial Summaries</h1>
          <p className="mt-1 text-sm text-gray-600">
            Invoicing, revenue, outstanding balances, and payment timing reports.
          </p>
        </div>
        <ReportingNav />
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-48">
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export PDF
              </Button>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Invoiced
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${(totalInvoiced / 1000).toFixed(1)}K
            </div>
            <div className="mt-2 flex items-center gap-1 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-600">15%</span>
              <span className="text-gray-500">vs previous period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Paid
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${(totalPaid / 1000).toFixed(1)}K
            </div>
            <div className="mt-2 flex items-center gap-1 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-600">14%</span>
              <span className="text-gray-500">vs previous period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Outstanding Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${(totalOutstanding / 1000).toFixed(1)}K
            </div>
            <div className="mt-2 flex items-center gap-1 text-sm">
              <TrendingDown className="h-4 w-4 text-red-600" />
              <span className="font-medium text-red-600">8%</span>
              <span className="text-gray-500">vs previous period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Avg Days To Payment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{avgDaysToPayment}</div>
            <div className="mt-2 flex items-center gap-1 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-600">2.3 days faster</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Revenue Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={financialTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="invoiced" fill="#2563eb" name="Invoiced" />
              <Bar dataKey="paid" fill="#10b981" name="Paid" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Payment Timing Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={paymentTimingData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="range" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" name="Invoice Count" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {paymentTimingData.map((item) => (
                <div
                  key={item.range}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-gray-600">{item.range}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{item.count} invoices</span>
                    <span className="text-gray-500">({item.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Outstanding Balance Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {agingBuckets.map((bucket) => (
                <div
                  key={bucket.label}
                  className={`flex items-center justify-between rounded-lg p-4 ${toneClasses[bucket.tone]}`}
                >
                  <div>
                    <p className="text-sm text-gray-600">{bucket.label}</p>
                    <p className="text-2xl font-bold">
                      ${bucket.amount.toLocaleString()}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Revenue-Generating Professionals</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Professional Name</TableHead>
                <TableHead>Primary Facility</TableHead>
                <TableHead className="text-right">YTD Revenue</TableHead>
                <TableHead className="text-right">Avg Weekly</TableHead>
                <TableHead className="text-right">Active Assignments</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topRevenueProfessionals.map((professional) => (
                <TableRow key={professional.name}>
                  <TableCell className="font-medium">{professional.name}</TableCell>
                  <TableCell>{professional.facility}</TableCell>
                  <TableCell className="text-right font-semibold">
                    ${professional.ytdRevenue.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    ${professional.avgWeekly.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    {professional.activeAssignments}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
