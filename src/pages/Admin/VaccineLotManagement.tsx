// components/admin/VaccineLotManagement.tsx

"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  RefreshCw,
  Plus,
  Trash2,
} from "lucide-react";

interface VaccineData {
  vaccineId: string;
  startingAge: number;
  endingAge: number;
  gender: string;
  preservationGuideline: string;
}

interface VaccineDose {
  [key: string]: number; // dose name: age in months
}

interface VaccineFormData {
  vaccineId: string;
  startingAge: string;
  endingAge: string;
  gender: string;
  preservationGuideline: string;
  doses: VaccineDose;
}

export default function VaccineLotManagement() {
  const [vaccines, setVaccines] = useState<VaccineData[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState<VaccineFormData>({
    vaccineId: "",
    startingAge: "",
    endingAge: "",
    gender: "universal",
    preservationGuideline: "",
    doses: {},
  });

  const [doseFields, setDoseFields] = useState<
    Array<{ name: string; age: string }>
  >([{ name: "", age: "" }]);

  const genderOptions = [
    { value: "universal", label: "Universal (Male & Female)" },
    { value: "only male", label: "Only Male" },
    { value: "only female", label: "Only Female" },
  ];

  // Fetch existing vaccines (if you have a GET endpoint)
  const fetchVaccines = async () => {
    try {
      setLoading(true);
      setError(null);

      // Uncomment if you have a GET endpoint
      /*
      const response = await fetch("http://192.168.0.153:8080/vaccine/list", {
        method: "GET",
        headers: {
          "Accept": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch vaccines: ${response.status}`);
      }

      const data = await response.json();
      setVaccines(data);
      */

      // For now, just end loading
      setLoading(false);
    } catch (err) {
      console.error("Fetch error:", err);
      setError(err instanceof Error ? err.message : "Failed to load vaccines");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVaccines();
  }, []);

  const handleDoseFieldChange = (
    index: number,
    field: "name" | "age",
    value: string
  ) => {
    const newDoseFields = [...doseFields];
    newDoseFields[index][field] = value;
    setDoseFields(newDoseFields);

    // Update doses object
    const newDoses: VaccineDose = {};
    newDoseFields.forEach((dose) => {
      if (dose.name && dose.age) {
        newDoses[dose.name] = parseInt(dose.age);
      }
    });
    setFormData((prev) => ({ ...prev, doses: newDoses }));
  };

  const addDoseField = () => {
    setDoseFields([...doseFields, { name: "", age: "" }]);
  };

  const removeDoseField = (index: number) => {
    if (doseFields.length > 1) {
      const newDoseFields = doseFields.filter((_, i) => i !== index);
      setDoseFields(newDoseFields);

      // Update doses object
      const newDoses: VaccineDose = {};
      newDoseFields.forEach((dose) => {
        if (dose.name && dose.age) {
          newDoses[dose.name] = parseInt(dose.age);
        }
      });
      setFormData((prev) => ({ ...prev, doses: newDoses }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      // Validate doses
      if (Object.keys(formData.doses).length === 0) {
        throw new Error("Please add at least one dose");
      }

      const payload = {
        vaccineId: formData.vaccineId,
        startingAge: parseInt(formData.startingAge),
        endingAge: parseInt(formData.endingAge),
        gender: formData.gender,
        preservationGuideline: formData.preservationGuideline,
        doses: formData.doses,
      };

      console.log("Sending payload:", payload);

      const response = await fetch("http://192.168.0.153:8080/vaccine/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || `Failed to add vaccine: ${response.status}`
        );
      }

      const result = await response.json();
      console.log("Vaccine added successfully:", result);

      // Add to local list
      setVaccines((prev) => [result, ...prev]);

      // Reset form
      setFormData({
        vaccineId: "",
        startingAge: "",
        endingAge: "",
        gender: "universal",
        preservationGuideline: "",
        doses: {},
      });
      setDoseFields([{ name: "", age: "" }]);

      setSuccess(
        `Vaccine "${result.vaccineId}" added successfully with ${
          Object.keys(payload.doses).length
        } doses!`
      );

      // Clear success message after 5 seconds
      setTimeout(() => setSuccess(null), 5000);
    } catch (err) {
      console.error("Submit error:", err);
      setError(err instanceof Error ? err.message : "Failed to add vaccine");
    } finally {
      setSubmitting(false);
    }
  };

  const getGenderBadge = (gender: string) => {
    switch (gender) {
      case "universal":
        return (
          <Badge className="bg-purple-500/20 text-purple-700 border-purple-500/50">
            Universal
          </Badge>
        );
      case "only male":
        return (
          <Badge className="bg-blue-500/20 text-blue-700 border-blue-500/50">
            Male Only
          </Badge>
        );
      case "only female":
        return (
          <Badge className="bg-pink-500/20 text-pink-700 border-pink-500/50">
            Female Only
          </Badge>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {success && (
        <Alert className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <AlertDescription className="text-green-700 dark:text-green-400">
            {success}
          </AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert className="bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800">
          <AlertCircle className="h-5 w-5 text-red-600" />
          <AlertDescription className="text-red-700 dark:text-red-400">
            {error}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Create New Vaccine Form */}
        <Card className="lg:col-span-2 bg-card border-primary/20">
          <CardHeader className="border-b border-primary/10">
            <CardTitle className="text-primary">Add New Vaccine</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-foreground font-semibold mb-2 block">
                    Vaccine ID *
                  </Label>
                  <Input
                    value={formData.vaccineId}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        vaccineId: e.target.value.toUpperCase(),
                      }))
                    }
                    placeholder="TT, BCG, OPV, etc."
                    className="bg-secondary/20 border-primary/30"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Unique identifier for the vaccine
                  </p>
                </div>

                <div>
                  <Label className="text-foreground font-semibold mb-2 block">
                    Gender *
                  </Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(v) =>
                      setFormData((prev) => ({ ...prev, gender: v }))
                    }
                  >
                    <SelectTrigger className="bg-secondary/20 border-primary/30">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      {genderOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-foreground font-semibold mb-2 block">
                    Starting Age (months) *
                  </Label>
                  <Input
                    type="number"
                    value={formData.startingAge}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        startingAge: e.target.value,
                      }))
                    }
                    placeholder="0"
                    min="0"
                    className="bg-secondary/20 border-primary/30"
                    required
                  />
                </div>

                <div>
                  <Label className="text-foreground font-semibold mb-2 block">
                    Ending Age (months) *
                  </Label>
                  <Input
                    type="number"
                    value={formData.endingAge}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        endingAge: e.target.value,
                      }))
                    }
                    placeholder="600"
                    min="0"
                    className="bg-secondary/20 border-primary/30"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-foreground font-semibold mb-2 block">
                  Preservation Guidelines *
                </Label>
                <Input
                  value={formData.preservationGuideline}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      preservationGuideline: e.target.value,
                    }))
                  }
                  placeholder="Store at 2-8°C, protect from light"
                  className="bg-secondary/20 border-primary/30"
                  required
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label className="text-foreground font-semibold">
                    Doses *
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addDoseField}
                    className="border-primary/30"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Dose
                  </Button>
                </div>

                <div className="space-y-2">
                  {doseFields.map((dose, index) => (
                    <div
                      key={index}
                      className="flex gap-2 p-3 bg-secondary/10 rounded-lg border border-primary/20"
                    >
                      <div className="flex-1">
                        <Input
                          value={dose.name}
                          onChange={(e) =>
                            handleDoseFieldChange(index, "name", e.target.value)
                          }
                          placeholder="Dose name (e.g., tt1, dose1)"
                          className="bg-background border-primary/30"
                          required
                        />
                      </div>
                      <div className="flex-1">
                        <Input
                          type="number"
                          value={dose.age}
                          onChange={(e) =>
                            handleDoseFieldChange(index, "age", e.target.value)
                          }
                          placeholder="Age in months"
                          min="0"
                          className="bg-background border-primary/30"
                          required
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removeDoseField(index)}
                        disabled={doseFields.length === 1}
                        className="border-red-300 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Add all doses with their recommended ages in months
                </p>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                {submitting ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Adding Vaccine...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Add Vaccine
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Vaccine List */}
        <Card className="lg:col-span-1 bg-card border-primary/20">
          <CardHeader className="border-b border-primary/10">
            <div className="flex justify-between items-center">
              <CardTitle className="text-primary">Added Vaccines</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchVaccines}
                className="border-primary/30"
              >
                <RefreshCw className="h-3 w-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {vaccines.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-sm">No vaccines added yet</p>
                  <p className="text-xs mt-1">
                    Add your first vaccine using the form
                  </p>
                </div>
              ) : (
                vaccines.map((vaccine) => (
                  <div
                    key={vaccine.vaccineId}
                    className="p-4 bg-secondary/10 border border-primary/20 rounded-lg space-y-2"
                  >
                    <div className="flex justify-between items-start">
                      <p className="font-bold text-lg text-foreground">
                        {vaccine.vaccineId}
                      </p>
                      {getGenderBadge(vaccine.gender)}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Age Range
                        </p>
                        <p className="text-foreground font-semibold">
                          {vaccine.startingAge}-{vaccine.endingAge} months
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-primary/10">
                      <p className="text-xs text-muted-foreground mb-1">
                        Preservation
                      </p>
                      <p className="text-xs text-foreground">
                        {vaccine.preservationGuideline}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
