import { useState } from "react";
import { Building2, Upload, Save } from "lucide-react";
import { SettingsNav } from "../components/settings/SettingsNav";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { toast } from "sonner";

export function VendorProfile() {
  const [formData, setFormData] = useState({
    companyName: "Premier Healthcare Staffing",
    address1: "123 Medical Plaza Drive",
    address2: "Suite 400",
    city: "Chicago",
    state: "IL",
    zipCode: "60611",
    phone: "(312) 555-0100",
    website: "www.premierhcs.com",
    primaryContactName: "Jane Anderson",
    primaryContactEmail: "jane.anderson@premierhcs.com",
    primaryContactPhone: "(312) 555-0101",
    taxId: "**-***1234",
  });

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSave = () => {
    toast.success("Profile settings saved successfully");
  };

  return (
    <div className="space-y-6 p-6 max-w-5xl mx-auto">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Vendor Profile</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your company information, primary contact details, and tax profile.
          </p>
        </div>
        <SettingsNav />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Company Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              value={formData.companyName}
              onChange={(e) => handleChange("companyName", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="logo">Company Logo</Label>
            <div className="mt-2 flex items-center gap-4">
              <div className="h-20 w-20 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-2xl">
                PH
              </div>
              <div className="flex-1">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload New Logo
                </Button>
                <p className="text-xs text-gray-500 mt-2">
                  Recommended size: 200x200px, PNG or JPG
                </p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <Label htmlFor="address1">Street Address</Label>
              <Input
                id="address1"
                value={formData.address1}
                onChange={(e) => handleChange("address1", e.target.value)}
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="address2">Address Line 2 (Optional)</Label>
              <Input
                id="address2"
                value={formData.address2}
                onChange={(e) => handleChange("address2", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleChange("city", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={formData.state}
                  onChange={(e) => handleChange("state", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="zipCode">ZIP Code</Label>
                <Input
                  id="zipCode"
                  value={formData.zipCode}
                  onChange={(e) => handleChange("zipCode", e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                type="url"
                value={formData.website}
                onChange={(e) => handleChange("website", e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Primary Contact</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="primaryContactName">Full Name</Label>
            <Input
              id="primaryContactName"
              value={formData.primaryContactName}
              onChange={(e) =>
                handleChange("primaryContactName", e.target.value)
              }
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="primaryContactEmail">Email Address</Label>
              <Input
                id="primaryContactEmail"
                type="email"
                value={formData.primaryContactEmail}
                onChange={(e) =>
                  handleChange("primaryContactEmail", e.target.value)
                }
              />
            </div>

            <div>
              <Label htmlFor="primaryContactPhone">Phone Number</Label>
              <Input
                id="primaryContactPhone"
                type="tel"
                value={formData.primaryContactPhone}
                onChange={(e) =>
                  handleChange("primaryContactPhone", e.target.value)
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Tax Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="taxId">Tax ID (EIN)</Label>
            <Input
              id="taxId"
              value={formData.taxId}
              onChange={(e) => handleChange("taxId", e.target.value)}
              disabled
            />
            <p className="text-xs text-gray-500 mt-1">
              Contact support to update tax identification information
            </p>
          </div>

          <div>
            <Label>W-9 Form</Label>
            <div className="mt-2 space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">W9_2024_PremierHCS.pdf</p>
                  <p className="text-xs text-gray-500">
                    Uploaded on Jan 15, 2024
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Download
                </Button>
              </div>
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Upload Updated W-9
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button onClick={handleSave} className="flex-1">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
        <Button variant="outline">Cancel</Button>
      </div>
    </div>
  );
}
