import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Save, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Switch } from "../components/ui/switch";
import { Separator } from "../components/ui/separator";
import { toast } from "sonner";

const existingUser = {
  id: "2",
  name: "Michael Brown",
  email: "michael.brown@premierhcs.com",
  phone: "(312) 555-0102",
  role: "recruiter",
  status: "active",
};

export function AddEditVendorUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState(
    isEditMode
      ? existingUser
      : {
          name: "",
          email: "",
          phone: "",
          role: "",
          status: "active",
        }
  );

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSave = () => {
    if (isEditMode) {
      toast.success("User updated successfully");
    } else {
      toast.success("User created successfully");
    }
    navigate("/admin/users");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          {isEditMode ? "Edit User" : "Add New User"}
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          {isEditMode
            ? "Update user information and permissions"
            : "Create a new user account for your agency"}
        </p>
      </div>

      {/* User Information */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>User Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter full name"
              required
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="user@company.com"
                required
              />
              {!isEditMode && (
                <p className="text-xs text-gray-500 mt-1">
                  Verification email will be sent to this address
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="(000) 000-0000"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Role and Permissions */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Role and Permissions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="role">User Role *</Label>
            <Select
              value={formData.role}
              onValueChange={(value) => handleChange("role", value)}
            >
              <SelectTrigger id="role">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="account-manager">
                  Account Manager
                </SelectItem>
                <SelectItem value="recruiter">Recruiter</SelectItem>
                <SelectItem value="billing">Billing Specialist</SelectItem>
                <SelectItem value="admin">System Administrator</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500 mt-1">
              Role determines access permissions across the AV Portal
            </p>
          </div>

          {formData.role && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium mb-2">
                {formData.role === "account-manager" && "Account Manager Permissions"}
                {formData.role === "recruiter" && "Recruiter Permissions"}
                {formData.role === "billing" && "Billing Specialist Permissions"}
                {formData.role === "admin" && "System Administrator Permissions"}
              </p>
              <ul className="text-xs text-gray-600 space-y-1">
                {formData.role === "account-manager" && (
                  <>
                    <li>• Full access to all submissions and professionals</li>
                    <li>• View and manage invoicing and payments</li>
                    <li>• Access to performance and financial reporting</li>
                    <li>• User management and settings</li>
                  </>
                )}
                {formData.role === "recruiter" && (
                  <>
                    <li>• View job feed and create submissions</li>
                    <li>• Manage own professionals and assignments</li>
                    <li>• Enter timecards and view documents</li>
                    <li>• Limited access to reporting</li>
                  </>
                )}
                {formData.role === "billing" && (
                  <>
                    <li>• View and manage invoicing</li>
                    <li>• Submit and track disputes</li>
                    <li>• Access to financial reports</li>
                    <li>• Limited operational access</li>
                  </>
                )}
                {formData.role === "admin" && (
                  <>
                    <li>• Full system access</li>
                    <li>• User and role management</li>
                    <li>• System settings and configuration</li>
                    <li>• All operational and financial modules</li>
                  </>
                )}
              </ul>
            </div>
          )}

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="status">Account Status</Label>
              <p className="text-xs text-gray-500 mt-1">
                Inactive users cannot log in to the portal
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Inactive</span>
              <Switch
                id="status"
                checked={formData.status === "active"}
                onCheckedChange={(checked) =>
                  handleChange("status", checked ? "active" : "inactive")
                }
              />
              <span className="text-sm font-medium">Active</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Password Section (Only for New Users) */}
      {!isEditMode && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Password Setup</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900">
                A temporary password will be automatically generated and sent to
                the user's email address. The user will be required to change
                their password on first login.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button onClick={handleSave} className="flex-1">
          <Save className="h-4 w-4 mr-2" />
          {isEditMode ? "Save Changes" : "Create User"}
        </Button>
        <Button
          variant="outline"
          onClick={() => navigate("/admin/users")}
        >
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
      </div>

      {/* Additional Actions for Edit Mode */}
      {isEditMode && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Additional Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              Reset Password
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Send Verification Email
            </Button>
            <Button variant="outline" className="w-full justify-start">
              View Activity Log
            </Button>
            <Separator />
            <Button
              variant="outline"
              className="w-full justify-start text-red-600 hover:text-red-700"
            >
              Delete User Account
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
