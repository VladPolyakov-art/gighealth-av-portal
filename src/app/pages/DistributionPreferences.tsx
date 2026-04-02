import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Checkbox } from "../components/ui/checkbox";

const specialties = [
  "Critical Care",
  "Emergency Nursing",
  "Oncology Nursing",
  "Physical Therapy",
  "Respiratory Therapy",
  "Surgical Services",
];

const facilities = [
  "St. Mary's Hospital",
  "Metro General Hospital",
  "University Medical Center",
  "Valley Medical Center",
];

export function DistributionPreferences() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Distribution Preferences</h1>
          <p className="mt-1 text-gray-600">
            Configure coverage, specialties, and job preferences used by Gig Healthcare distribution logic.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">Discard Changes</Button>
          <Button>Save Preferences</Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Geographic Coverage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="states">States / Regions</Label>
                  <Input id="states" defaultValue="CA, WA, OR, AZ, CO" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="minimum-duration">Minimum Assignment Duration</Label>
                  <Input id="minimum-duration" defaultValue="8 weeks" />
                </div>
              </div>
              <div className="rounded-lg border border-dashed p-4">
                <div className="text-sm font-medium text-gray-900">Coverage summary</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="secondary">West Region</Badge>
                  <Badge variant="secondary">Southwest Region</Badge>
                  <Badge variant="secondary">Travel Priority</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Specialties Offered</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              {specialties.map((specialty) => (
                <label key={specialty} className="flex items-center gap-3 rounded-lg border p-4">
                  <Checkbox defaultChecked />
                  <div>
                    <div className="font-medium text-gray-900">{specialty}</div>
                    <div className="text-sm text-gray-500">Active for distribution matching</div>
                  </div>
                </label>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Job Types Accepted</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              {["Travel", "Local Contract", "Per Diem"].map((jobType) => (
                <label key={jobType} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <div className="font-medium text-gray-900">{jobType}</div>
                    <div className="text-sm text-gray-500">Eligible for routing</div>
                  </div>
                  <Switch defaultChecked />
                </label>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Preferred Facilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {facilities.map((facility) => (
                <div key={facility} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <div className="font-medium text-gray-900">{facility}</div>
                    <div className="text-sm text-gray-500">Preferred destination for matching jobs</div>
                  </div>
                  <Switch defaultChecked={facility !== "Valley Medical Center"} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Distribution Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-gray-600">
              <p>
                Gig uses these preferences together with your distribution tier, compliance history, and contract
                visibility to decide which jobs appear in your Job Feed.
              </p>
              <Separator />
              <div className="space-y-3">
                <div className="rounded-lg border p-4">
                  <div className="font-medium text-gray-900">Current tier</div>
                  <div className="mt-1 text-gray-600">Tier 2 priority routing</div>
                </div>
                <div className="rounded-lg border p-4">
                  <div className="font-medium text-gray-900">Coverage gaps</div>
                  <div className="mt-1 text-gray-600">No Midwest coverage configured.</div>
                </div>
                <div className="rounded-lg border p-4">
                  <div className="font-medium text-gray-900">Job types not accepted</div>
                  <div className="mt-1 text-gray-600">No exclusions currently configured.</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Routing Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-600">
              <div className="rounded-lg border p-4">
                Jobs outside your active states are hidden from the Job Feed.
              </div>
              <div className="rounded-lg border p-4">
                Specialty and job type mismatches reduce or block distribution.
              </div>
              <div className="rounded-lg border p-4">
                Saved preferences update future routing after Gig processes the change.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
