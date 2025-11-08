import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import axios from "axios";

const API_BASE_URL = "http://192.168.0.153:8080";

export function VaccinationRecordEntry() {
  const [formData, setFormData] = useState({
    userId: "",
    vaccineId: "",
    doseId: "",
    centerId: "",
    staffId: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      // Validate
      if (
        !formData.userId ||
        !formData.vaccineId ||
        !formData.doseId ||
        !formData.centerId ||
        !formData.staffId
      ) {
        throw new Error("All fields are required");
      }

      const payload = {
        userId: parseInt(formData.userId),
        vaccineId: formData.vaccineId,
        doseId: formData.doseId,
        centerId: parseInt(formData.centerId),
        staffId: parseInt(formData.staffId),
      };

      const token = localStorage.getItem("authToken");
      const response = await axios.post(
        `${API_BASE_URL}/center/record_vaccine`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
          },
        }
      );

      setSuccessMessage(
        `Vaccination recorded! Appointment ID: ${response.data?.appointmentId}`
      );

      setFormData({
        userId: "",
        vaccineId: "",
        doseId: "",
        centerId: "",
        staffId: "",
      });
    } catch (error: any) {
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to record vaccination"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Record Vaccination</h2>

      {successMessage && (
        <Alert className="mb-4 bg-green-50 border-green-200">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800 ml-2">
            {successMessage}
          </AlertDescription>
        </Alert>
      )}

      {errorMessage && (
        <Alert className="mb-4 bg-red-50 border-red-200">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800 ml-2">
            {errorMessage}
          </AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="userId">User ID *</Label>
          <Input
            id="userId"
            name="userId"
            type="number"
            value={formData.userId}
            onChange={handleChange}
            placeholder="Enter user ID"
            disabled={isLoading}
            required
          />
        </div>

        <div>
          <Label htmlFor="vaccineId">Vaccine ID *</Label>
          <Input
            id="vaccineId"
            name="vaccineId"
            value={formData.vaccineId}
            onChange={handleChange}
            placeholder="e.g., TT, BCG, OPV"
            disabled={isLoading}
            required
          />
        </div>

        <div>
          <Label htmlFor="doseId">Dose ID *</Label>
          <Input
            id="doseId"
            name="doseId"
            value={formData.doseId}
            onChange={handleChange}
            placeholder="e.g., dose1, dose2"
            disabled={isLoading}
            required
          />
        </div>

        <div>
          <Label htmlFor="centerId">Center ID *</Label>
          <Input
            id="centerId"
            name="centerId"
            type="number"
            value={formData.centerId}
            onChange={handleChange}
            placeholder="Enter center ID"
            disabled={isLoading}
            required
          />
        </div>

        <div>
          <Label htmlFor="staffId">Staff ID *</Label>
          <Input
            id="staffId"
            name="staffId"
            type="number"
            value={formData.staffId}
            onChange={handleChange}
            placeholder="Enter staff ID"
            disabled={isLoading}
            required
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Recording...
            </>
          ) : (
            "Record Vaccination"
          )}
        </Button>
      </form>
    </div>
  );
}
