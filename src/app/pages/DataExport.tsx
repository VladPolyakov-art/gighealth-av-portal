import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
} from "lucide-react";
import { ReportingNav } from "../components/reporting/ReportingNav";
import { Badge } from "../components/ui/badge";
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
import { exportHistory, exportPackages } from "../data/reporting";

export function DataExport() {
  const [dateRange, setDateRange] = useState("last-90-days");
  const [selectedFormat, setSelectedFormat] = useState("csv");
  const [generatingExport, setGeneratingExport] = useState<string | null>(null);

  const handleGenerateExport = (exportId: string) => {
    setGeneratingExport(exportId);
    setTimeout(() => {
      setGeneratingExport(null);
    }, 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Ready":
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case "Expiring Soon":
        return <Clock className="h-4 w-4 text-amber-600" />;
      case "Expired":
        return <AlertCircle className="h-4 w-4 text-gray-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Data Exchange / Export</h1>
          <p className="mt-1 text-sm text-gray-600">
            Download vendor-side data extracts for offline analysis and record keeping.
          </p>
        </div>
        <ReportingNav />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Export Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Date Range</label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <Calendar className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                  <SelectItem value="last-90-days">Last 90 Days</SelectItem>
                  <SelectItem value="last-6-months">Last 6 Months</SelectItem>
                  <SelectItem value="ytd">Year to Date</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Default Format</label>
              <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                <SelectTrigger>
                  <FileSpreadsheet className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="csv">CSV</SelectItem>
                  <SelectItem value="excel">Excel (XLSX)</SelectItem>
                  <SelectItem value="pdf">PDF (where available)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="grid gap-6 md:grid-cols-2">
          {exportPackages.map((exportPackage) => {
            const isGenerating = generatingExport === exportPackage.id;

            return (
              <Card key={exportPackage.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg">{exportPackage.title}</CardTitle>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge variant="outline">{exportPackage.category}</Badge>
                        <Badge variant="secondary">{exportPackage.delivery}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-gray-600">{exportPackage.description}</p>

                  <div className="mb-4">
                    <p className="mb-2 text-xs font-medium text-gray-700">Included Fields</p>
                    <div className="flex flex-wrap gap-1">
                      {exportPackage.fields.map((field) => (
                        <Badge key={field} variant="secondary" className="text-xs">
                          {field}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {exportPackage.formats.map((format) => (
                      <Button
                        key={format}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleGenerateExport(exportPackage.id)}
                        disabled={isGenerating}
                      >
                        {isGenerating ? (
                          <>
                            <Clock className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Download className="mr-2 h-4 w-4" />
                            {format}
                          </>
                        )}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Exchange Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm font-medium text-blue-700">Standard delivery</p>
              <p className="mt-2 text-sm text-slate-700">
                CSV and Excel exports are produced immediately for normal datasets and
                stay available for 30 days.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <p className="text-sm font-medium text-amber-700">Large dataset handling</p>
              <p className="mt-2 text-sm text-slate-700">
                Large extracts can be queued and delivered asynchronously when the
                result set exceeds normal limits.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-sm font-medium text-slate-900">Most requested export</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">Submissions Export</p>
              <p className="mt-1 text-sm text-slate-600">
                Used by account managers for fill-rate and response-speed review.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Exports</CardTitle>
          <p className="mt-1 text-sm text-gray-600">
            Export files are available for 30 days after generation.
          </p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File Name</TableHead>
                <TableHead>Package</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Records</TableHead>
                <TableHead>Generated</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exportHistory.map((exportItem) => (
                <TableRow key={exportItem.fileName}>
                  <TableCell className="font-medium">{exportItem.fileName}</TableCell>
                  <TableCell>{exportItem.package}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{exportItem.format}</Badge>
                  </TableCell>
                  <TableCell>{exportItem.recordCount.toLocaleString()}</TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {exportItem.generatedAt}
                  </TableCell>
                  <TableCell>{exportItem.requestedBy}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(exportItem.status)}
                      <span className="text-sm">{exportItem.status}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {exportItem.status !== "Expired" ? (
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button variant="ghost" size="sm" disabled>
                        Expired
                      </Button>
                    )}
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
