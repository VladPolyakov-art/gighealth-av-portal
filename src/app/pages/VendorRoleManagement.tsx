import { useState } from "react";
import { useSearchParams } from "react-router";
import { Shield, Save, Plus, Trash2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { toast } from "sonner";

const modules = [
  { id: "dashboard", name: "Dashboard", description: "Home screen metrics and activity" },
  { id: "jobs", name: "Job Feed", description: "View and search job distributions" },
  { id: "submissions", name: "Submissions", description: "Create and manage submissions" },
  { id: "professionals", name: "Professionals", description: "Manage candidate database" },
  { id: "assignments", name: "Assignments", description: "Track placements and assignments" },
  { id: "timekeeping", name: "Timekeeping", description: "Enter and approve timecards" },
  { id: "invoicing", name: "Invoicing", description: "View invoices and payments" },
  { id: "performance", name: "Performance & SLA", description: "View metrics and SLA tracking" },
  { id: "documents", name: "Documents", description: "Manage compliance documents" },
  { id: "messaging", name: "Messaging", description: "Communication with clients" },
  { id: "reporting", name: "Reporting", description: "Analytics and data exports" },
  { id: "settings", name: "Settings", description: "Vendor profile and preferences" },
  { id: "users", name: "Manage Users", description: "User and role management" },
];

type PermissionKey = "enabled" | "view" | "add" | "edit" | "delete";

type PermissionValue = boolean | null;

interface RolePermissions {
  [key: string]: {
    enabled: boolean;
    view: PermissionValue;
    add: PermissionValue;
    edit: PermissionValue;
    delete: PermissionValue;
  };
}

const roles = [
  {
    id: "account-manager",
    name: "Account Manager",
    description: "Full access to all agency records and settings",
    userCount: 1,
    isSystem: true,
    permissions: {
      dashboard: { enabled: true, view: true, add: null, edit: null, delete: null },
      jobs: { enabled: true, view: true, add: null, edit: null, delete: null },
      submissions: { enabled: true, view: true, add: true, edit: true, delete: true },
      professionals: { enabled: true, view: true, add: true, edit: true, delete: true },
      assignments: { enabled: true, view: true, add: null, edit: null, delete: null },
      timekeeping: { enabled: true, view: true, add: true, edit: true, delete: null },
      invoicing: { enabled: true, view: true, add: null, edit: true, delete: null },
      performance: { enabled: true, view: true, add: null, edit: null, delete: null },
      documents: { enabled: true, view: true, add: true, edit: true, delete: true },
      messaging: { enabled: true, view: true, add: true, edit: null, delete: null },
      reporting: { enabled: true, view: true, add: null, edit: null, delete: true },
      settings: { enabled: true, view: true, add: null, edit: true, delete: null },
      users: { enabled: true, view: true, add: true, edit: true, delete: true },
    },
  },
  {
    id: "recruiter",
    name: "Recruiter",
    description: "Operational access to jobs, submissions, and professionals",
    userCount: 4,
    isSystem: true,
    permissions: {
      dashboard: { enabled: true, view: true, add: null, edit: null, delete: null },
      jobs: { enabled: true, view: true, add: null, edit: null, delete: null },
      submissions: { enabled: true, view: true, add: true, edit: true, delete: true },
      professionals: { enabled: true, view: true, add: true, edit: true, delete: true },
      assignments: { enabled: true, view: true, add: null, edit: null, delete: null },
      timekeeping: { enabled: true, view: true, add: true, edit: true, delete: null },
      invoicing: { enabled: true, view: true, add: null, edit: false, delete: null },
      performance: { enabled: true, view: true, add: null, edit: null, delete: null },
      documents: { enabled: true, view: true, add: true, edit: true, delete: true },
      messaging: { enabled: true, view: true, add: true, edit: null, delete: null },
      reporting: { enabled: true, view: true, add: null, edit: null, delete: false },
      settings: { enabled: true, view: true, add: null, edit: true, delete: null },
      users: { enabled: false, view: false, add: false, edit: false, delete: false },
    },
  },
  {
    id: "billing",
    name: "Billing Specialist",
    description: "Financial and invoicing access with limited operations",
    userCount: 1,
    isSystem: false,
    permissions: {
      dashboard: { enabled: true, view: true, add: null, edit: null, delete: null },
      jobs: { enabled: false, view: false, add: null, edit: null, delete: null },
      submissions: { enabled: true, view: true, add: false, edit: false, delete: false },
      professionals: { enabled: true, view: true, add: false, edit: false, delete: false },
      assignments: { enabled: true, view: true, add: null, edit: null, delete: null },
      timekeeping: { enabled: true, view: true, add: false, edit: false, delete: null },
      invoicing: { enabled: true, view: true, add: null, edit: true, delete: null },
      performance: { enabled: false, view: false, add: null, edit: null, delete: null },
      documents: { enabled: true, view: true, add: false, edit: false, delete: false },
      messaging: { enabled: true, view: true, add: true, edit: null, delete: null },
      reporting: { enabled: true, view: true, add: null, edit: null, delete: true },
      settings: { enabled: false, view: false, add: null, edit: false, delete: null },
      users: { enabled: false, view: false, add: false, edit: false, delete: false },
    },
  },
];

export function VendorRoleManagement() {
  const [searchParams] = useSearchParams();
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleDescription, setNewRoleDescription] = useState("");
  const createRoleOpen = searchParams.get("dialog") === "create-role";

  const handlePermissionToggle = (moduleId: string, permission: PermissionKey) => {
    setSelectedRole((currentRole) => ({
      ...currentRole,
      permissions: {
        ...currentRole.permissions,
        [moduleId]: {
          ...currentRole.permissions[moduleId],
          [permission]:
            currentRole.permissions[moduleId][permission] === null
              ? null
              : !currentRole.permissions[moduleId][permission],
        },
      },
    }));
  };

  const handleSave = () => {
    toast.success("Role permissions saved successfully");
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Vendor Role Management
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Configure role-based access permissions for vendor users
            </p>
          </div>
          <Dialog open={createRoleOpen || undefined}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Role
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Role</DialogTitle>
                <DialogDescription>
                  Define a new role with custom permissions
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="roleName">Role Name</Label>
                  <Input
                    id="roleName"
                    placeholder="e.g., Senior Recruiter"
                    value={newRoleName}
                    onChange={(e) => setNewRoleName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="roleDescription">Description</Label>
                  <Input
                    id="roleDescription"
                    placeholder="Brief description of role purpose"
                    value={newRoleDescription}
                    onChange={(e) => setNewRoleDescription(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={() => toast.success("Role created")}>
                  Create Role
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Role Selection Cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        {roles.map((role) => (
          <Card
            key={role.id}
            className={`cursor-pointer transition-all ${
              selectedRole.id === role.id
                ? "border-blue-500 ring-2 ring-blue-200"
                : "hover:border-gray-300"
            }`}
            onClick={() => setSelectedRole(role)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <CardTitle className="text-lg">{role.name}</CardTitle>
                </div>
                {role.isSystem && (
                  <Badge variant="secondary" className="text-xs">
                    System
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-3">{role.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Assigned Users</span>
                <span className="font-semibold">{role.userCount}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Permission Matrix */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                {selectedRole.name} Permissions
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                {selectedRole.description}
              </p>
            </div>
            <div className="flex gap-2">
              {!selectedRole.isSystem && (
                <Button variant="outline" size="sm" className="text-red-600">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Role
                </Button>
              )}
              <Button size="sm" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {selectedRole.isSystem && (
            <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-900">
                <strong>System Role:</strong> This is a default role with
                predefined permissions. Some restrictions may apply to editing.
              </p>
            </div>
          )}

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px]">Module</TableHead>
                <TableHead className="text-center w-24">Toggle</TableHead>
                <TableHead className="text-center w-24">View</TableHead>
                <TableHead className="text-center w-24">Add</TableHead>
                <TableHead className="text-center w-24">Edit</TableHead>
                <TableHead className="text-center w-24">Delete</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {modules.map((module) => {
                const permissions = selectedRole.permissions[module.id];

                const renderPermissionCell = (key: Exclude<PermissionKey, "enabled">) => {
                  const value = permissions[key];

                  if (value === null) {
                    return <span className="text-sm text-gray-400">-</span>;
                  }

                  return (
                    <Checkbox
                      checked={value}
                      onCheckedChange={() => handlePermissionToggle(module.id, key)}
                      disabled={!permissions.enabled || (key !== "view" && !permissions.view)}
                    />
                  );
                };

                return (
                  <TableRow key={module.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{module.name}</p>
                        <p className="text-xs text-gray-500">
                          {module.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox
                        checked={permissions.enabled}
                        onCheckedChange={() => handlePermissionToggle(module.id, "enabled")}
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      {renderPermissionCell("view")}
                    </TableCell>
                    <TableCell className="text-center">
                      {renderPermissionCell("add")}
                    </TableCell>
                    <TableCell className="text-center">
                      {renderPermissionCell("edit")}
                    </TableCell>
                    <TableCell className="text-center">
                      {renderPermissionCell("delete")}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Permission Legend */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Permission Definitions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <p className="font-medium text-sm mb-1">View</p>
              <p className="text-xs text-gray-600">
                Ability to see module and read data
              </p>
            </div>
            <div>
              <p className="font-medium text-sm mb-1">Add</p>
              <p className="text-xs text-gray-600">
                Ability to create new records
              </p>
            </div>
            <div>
              <p className="font-medium text-sm mb-1">Edit</p>
              <p className="text-xs text-gray-600">
                Ability to modify existing records
              </p>
            </div>
            <div>
              <p className="font-medium text-sm mb-1">Delete</p>
              <p className="text-xs text-gray-600">
                Ability to remove records (restricted)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
