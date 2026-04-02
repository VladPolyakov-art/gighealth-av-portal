import { useState } from "react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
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
import { Search, Download, Upload, FileText, AlertCircle } from "lucide-react";

const documents = [
  {
    id: 1,
    name: "RN License - California",
    professional: "Sarah Johnson",
    category: "License",
    expiration: "12/31/2027",
    health: "valid",
    uploaded: "03/15/2026",
  },
  {
    id: 2,
    name: "BLS Certification",
    professional: "Sarah Johnson",
    category: "Certification",
    expiration: "08/20/2026",
    health: "expiring",
    uploaded: "03/15/2026",
  },
  {
    id: 3,
    name: "Background Check",
    professional: "Michael Chen",
    category: "Compliance",
    expiration: "03/20/2027",
    health: "valid",
    uploaded: "03/18/2026",
  },
  {
    id: 4,
    name: "Drug Screen",
    professional: "Michael Chen",
    category: "Compliance",
    expiration: "03/19/2027",
    health: "valid",
    uploaded: "03/19/2026",
  },
  {
    id: 5,
    name: "PT License - Arizona",
    professional: "Michael Chen",
    category: "License",
    expiration: "01/15/2027",
    health: "valid",
    uploaded: "02/10/2026",
  },
  {
    id: 6,
    name: "ACLS Certification",
    professional: "Jennifer Lopez",
    category: "Certification",
    expiration: "04/10/2026",
    health: "expiring",
    uploaded: "01/05/2026",
  },
  {
    id: 7,
    name: "COVID-19 Vaccination",
    professional: "David Park",
    category: "Vaccination",
    expiration: "—",
    health: "valid",
    uploaded: "12/01/2025",
  },
  {
    id: 8,
    name: "Flu Vaccination",
    professional: "Emily Rodriguez",
    category: "Vaccination",
    expiration: "03/01/2026",
    health: "expired",
    uploaded: "10/15/2025",
  },
];

const healthConfig = {
  valid: { label: "Valid", color: "bg-green-600", textColor: "text-green-700" },
  expiring: {
    label: "Expiring Soon",
    color: "bg-amber-600",
    textColor: "text-amber-700",
  },
  expired: { label: "Expired", color: "bg-red-600", textColor: "text-red-700" },
};

export function DocumentLibrary() {
  const [searchTerm, setSearchTerm] = useState("");
  const [healthFilter, setHealthFilter] = useState("all");

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.professional.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesHealth = healthFilter === "all" || doc.health === healthFilter;

    return matchesSearch && matchesHealth;
  });

  const expiringSoon = documents.filter((d) => d.health === "expiring").length;
  const expired = documents.filter((d) => d.health === "expired").length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Document Library</h1>
          <p className="text-gray-600 mt-1">
            Master compliance library for all professionals
          </p>
        </div>
        <div className="flex gap-3">
          <Button>
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
        </div>
      </div>

      {(expiringSoon > 0 || expired > 0) && (
        <div className="grid gap-4 md:grid-cols-2">
          {expiringSoon > 0 && (
            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-8 w-8 text-amber-600" />
                  <div>
                    <div className="font-semibold text-amber-900">
                      {expiringSoon} Documents Expiring Soon
                    </div>
                    <div className="text-sm text-amber-700">
                      Documents expiring within 30 days
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {expired > 0 && (
            <Card className="border-red-200 bg-red-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-8 w-8 text-red-600" />
                  <div>
                    <div className="font-semibold text-red-900">
                      {expired} Expired Documents
                    </div>
                    <div className="text-sm text-red-700">
                      Immediate action required
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search by document name or professional..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={healthFilter} onValueChange={setHealthFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Health Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="valid">Valid</SelectItem>
                <SelectItem value="expiring">Expiring Soon</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="license">License</SelectItem>
                <SelectItem value="certification">Certification</SelectItem>
                <SelectItem value="compliance">Compliance</SelectItem>
                <SelectItem value="vaccination">Vaccination</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{filteredDocuments.length} Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document Name</TableHead>
                <TableHead>Professional</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Expiration Date</TableHead>
                <TableHead>Health Status</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => {
                const health = healthConfig[doc.health];
                return (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.name}</TableCell>
                    <TableCell>{doc.professional}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{doc.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <span className={doc.health !== "valid" ? health.textColor : ""}>
                        {doc.expiration}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={`${health.color} text-white hover:${health.color}`}
                      >
                        {health.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {doc.uploaded}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          Replace
                        </Button>
                        <Button variant="ghost" size="sm">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
