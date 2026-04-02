import { useState } from "react";
import { MapPin, Save, Check } from "lucide-react";
import { SettingsNav } from "../components/settings/SettingsNav";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { toast } from "sonner";

const states = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
  "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
  "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming"
];

const specialties = [
  "Registered Nurse (RN)",
  "Licensed Practical Nurse (LPN)",
  "Certified Nursing Assistant (CNA)",
  "Medical Surgical",
  "Emergency Room",
  "Intensive Care Unit (ICU)",
  "Operating Room",
  "Labor & Delivery",
  "Pediatrics",
  "Geriatrics",
  "Telemetry",
  "Oncology",
];

const jobTypes = [
  { id: "travel", label: "Travel Assignment", selected: true },
  { id: "per-diem", label: "Per Diem", selected: true },
  { id: "local", label: "Local Contract", selected: true },
  { id: "perm", label: "Permanent Placement", selected: false },
];

export function CoverageSettings() {
  const [selectedStates, setSelectedStates] = useState([
    "Illinois", "Wisconsin", "Indiana", "Michigan", "Ohio"
  ]);
  const [selectedSpecialties, setSelectedSpecialties] = useState([
    "Registered Nurse (RN)",
    "Licensed Practical Nurse (LPN)",
    "Medical Surgical",
    "Emergency Room",
    "Intensive Care Unit (ICU)",
  ]);
  const [minDuration, setMinDuration] = useState("4");
  const [selectedJobTypes, setSelectedJobTypes] = useState(jobTypes);

  const toggleState = (state: string) => {
    if (selectedStates.includes(state)) {
      setSelectedStates(selectedStates.filter(s => s !== state));
    } else {
      setSelectedStates([...selectedStates, state]);
    }
  };

  const toggleSpecialty = (specialty: string) => {
    if (selectedSpecialties.includes(specialty)) {
      setSelectedSpecialties(selectedSpecialties.filter(s => s !== specialty));
    } else {
      setSelectedSpecialties([...selectedSpecialties, specialty]);
    }
  };

  const toggleJobType = (id: string) => {
    setSelectedJobTypes(
      selectedJobTypes.map(jt =>
        jt.id === id ? { ...jt, selected: !jt.selected } : jt
      )
    );
  };

  const handleSave = () => {
    toast.success("Coverage settings saved successfully");
  };

  return (
    <div className="space-y-6 p-6 max-w-5xl mx-auto">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Coverage Settings</h1>
          <p className="mt-1 text-sm text-gray-600">
            Control where and how your agency wants to receive job opportunities.
          </p>
        </div>
        <SettingsNav />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Geographic Coverage
          </CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Select states where your agency can provide staffing services
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">
              {selectedStates.length} states selected
            </Badge>
            {selectedStates.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedStates([])}
              >
                Clear All
              </Button>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {states.map((state) => {
              const isSelected = selectedStates.includes(state);
              return (
                <div
                  key={state}
                  className={`flex items-center gap-2 p-2 rounded border cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-blue-50 border-blue-300"
                      : "bg-white border-gray-200 hover:bg-gray-50"
                  }`}
                  onClick={() => toggleState(state)}
                >
                  <Checkbox checked={isSelected} />
                  <span className="text-sm">{state}</span>
                  {isSelected && <Check className="h-4 w-4 text-blue-600 ml-auto" />}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Specialties</CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Select clinical specialties your professionals can cover
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">
              {selectedSpecialties.length} specialties selected
            </Badge>
            {selectedSpecialties.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedSpecialties([])}
              >
                Clear All
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {specialties.map((specialty) => {
              const isSelected = selectedSpecialties.includes(specialty);
              return (
                <div
                  key={specialty}
                  className={`flex items-center gap-2 p-3 rounded border cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-blue-50 border-blue-300"
                      : "bg-white border-gray-200 hover:bg-gray-50"
                  }`}
                  onClick={() => toggleSpecialty(specialty)}
                >
                  <Checkbox checked={isSelected} />
                  <span className="text-sm">{specialty}</span>
                  {isSelected && <Check className="h-4 w-4 text-blue-600 ml-auto" />}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Job Types</CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Select types of assignments your agency can fulfill
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selectedJobTypes.map((jobType) => (
              <div
                key={jobType.id}
                className={`flex items-center gap-2 p-3 rounded border cursor-pointer transition-colors ${
                  jobType.selected
                    ? "bg-blue-50 border-blue-300"
                    : "bg-white border-gray-200 hover:bg-gray-50"
                }`}
                onClick={() => toggleJobType(jobType.id)}
              >
                <Checkbox checked={jobType.selected} />
                <span className="text-sm font-medium">{jobType.label}</span>
                {jobType.selected && <Check className="h-4 w-4 text-blue-600 ml-auto" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Assignment Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="minDuration">Minimum Assignment Duration (weeks)</Label>
              <Select value={minDuration} onValueChange={setMinDuration}>
                <SelectTrigger id="minDuration">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 week</SelectItem>
                  <SelectItem value="2">2 weeks</SelectItem>
                  <SelectItem value="4">4 weeks</SelectItem>
                  <SelectItem value="8">8 weeks</SelectItem>
                  <SelectItem value="13">13 weeks (1 quarter)</SelectItem>
                  <SelectItem value="26">26 weeks (6 months)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="maxDistance">Maximum Travel Distance (miles)</Label>
              <Input
                id="maxDistance"
                type="number"
                placeholder="e.g., 500"
                defaultValue="500"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="preferredFacilities">Preferred Facilities (Optional)</Label>
            <Input
              id="preferredFacilities"
              placeholder="Enter facility names separated by commas"
              defaultValue="Northwestern Memorial, Rush University Medical Center"
            />
            <p className="text-xs text-gray-500 mt-1">
              Your agency will receive priority notifications for these facilities
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button onClick={handleSave} className="flex-1">
          <Save className="h-4 w-4 mr-2" />
          Save Coverage Settings
        </Button>
        <Button variant="outline">Cancel</Button>
      </div>
    </div>
  );
}
