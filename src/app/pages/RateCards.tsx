import { useState } from "react";
import { CreditCard, Search, Filter } from "lucide-react";
import { SettingsNav } from "../components/settings/SettingsNav";
import { Input } from "../components/ui/input";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Button } from "../components/ui/button";
import { Alert, AlertDescription } from "../components/ui/alert";

const rateCards = [
  {
    specialty: "Registered Nurse (RN)",
    jobType: "Travel",
    billRate: 85.0,
    vendorRate: 72.25,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "Registered Nurse (RN)",
    jobType: "Per Diem",
    billRate: 75.0,
    vendorRate: 63.75,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "Licensed Practical Nurse (LPN)",
    jobType: "Travel",
    billRate: 62.0,
    vendorRate: 52.7,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "Licensed Practical Nurse (LPN)",
    jobType: "Per Diem",
    billRate: 55.0,
    vendorRate: 46.75,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "Medical Surgical RN",
    jobType: "Travel",
    billRate: 88.0,
    vendorRate: 74.8,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "Emergency Room RN",
    jobType: "Travel",
    billRate: 95.0,
    vendorRate: 80.75,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "Emergency Room RN",
    jobType: "Per Diem",
    billRate: 85.0,
    vendorRate: 72.25,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "ICU RN",
    jobType: "Travel",
    billRate: 98.0,
    vendorRate: 83.3,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "ICU RN",
    jobType: "Per Diem",
    billRate: 88.0,
    vendorRate: 74.8,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "Operating Room RN",
    jobType: "Travel",
    billRate: 102.0,
    vendorRate: 86.7,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "Labor & Delivery RN",
    jobType: "Travel",
    billRate: 92.0,
    vendorRate: 78.2,
    margin: 15.0,
    status: "Active",
  },
  {
    specialty: "Certified Nursing Assistant (CNA)",
    jobType: "Travel",
    billRate: 35.0,
    vendorRate: 29.75,
    margin: 15.0,
    status: "Active",
  },
];

export function RateCards() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterJobType, setFilterJobType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredRates = rateCards.filter((rate) => {
    const matchesSearch = rate.specialty
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesJobType =
      filterJobType === "all" ||
      rate.jobType.toLowerCase() === filterJobType.toLowerCase();
    const matchesStatus =
      filterStatus === "all" ||
      rate.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesJobType && matchesStatus;
  });

  return (
    <div className="space-y-6 p-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Rate Cards</h1>
          <p className="mt-1 text-sm text-gray-600">
            View bill rates and margin visibility by specialty and job type.
          </p>
        </div>
        <SettingsNav />
      </div>

      <Alert className="mb-6 bg-blue-50 border-blue-200">
        <AlertDescription className="text-blue-900 text-sm">
          Rate card visibility is determined by your contract terms. Vendor rates and
          margins may be restricted based on your agreement level. Contact your account
          manager for rate adjustments.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Rate Cards
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{rateCards.length}</div>
            <p className="text-xs text-gray-600 mt-1">Active contracts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Average Bill Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${(
                rateCards.reduce((sum, r) => sum + r.billRate, 0) /
                rateCards.length
              ).toFixed(2)}
            </div>
            <p className="text-xs text-gray-600 mt-1">Per hour</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Standard Margin
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">15%</div>
            <p className="text-xs text-gray-600 mt-1">Platform fee</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={filterJobType} onValueChange={setFilterJobType}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="travel">Travel</SelectItem>
                  <SelectItem value="per diem">Per Diem</SelectItem>
                  <SelectItem value="local">Local</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Rate Schedule
            </CardTitle>
            <Button variant="outline" size="sm">
              Request Rate Adjustment
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Specialty</TableHead>
                <TableHead>Job Type</TableHead>
                <TableHead className="text-right">Bill Rate</TableHead>
                <TableHead className="text-right">Vendor Rate</TableHead>
                <TableHead className="text-right">Margin</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRates.map((rate, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{rate.specialty}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{rate.jobType}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    ${rate.billRate.toFixed(2)}/hr
                  </TableCell>
                  <TableCell className="text-right text-green-600 font-medium">
                    ${rate.vendorRate.toFixed(2)}/hr
                  </TableCell>
                  <TableCell className="text-right text-gray-600">
                    {rate.margin}%
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-800"
                    >
                      {rate.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredRates.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">
                No rate cards found matching your filters
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Rate Card Notes</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-gray-600 space-y-2">
          <p>
            • All rates shown are hourly and exclude overtime multipliers
          </p>
          <p>
            • Overtime rates are calculated at 1.5x the base bill rate
          </p>
          <p>
            • Weekend and holiday premiums may apply based on facility requirements
          </p>
          <p>
            • Rate adjustments require 30-day notice and contract amendment
          </p>
          <p>
            • Vendor rates reflect the amount paid to your agency after platform fees
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
