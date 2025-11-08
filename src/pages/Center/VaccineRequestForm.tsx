import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import axios from "axios";

const API_BASE_URL = "http://192.168.0.153:8080";

export function VaccineRequestForm() {
  const [formData, setFormData] = useState({
    vaccineId: "",
    doseId: "",
    quantity: "",
    priority: "normal",
    notes: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePriorityChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      priority: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      if (!formData.vaccineId || !formData.doseId || !formData.quantity) {
        throw new Error("Vaccine ID, Dose ID, and Quantity are required");
      }

      const payload = {
        vaccineId: formData.vaccineId,
        doseId: formData.doseId,
        quantity: parseInt(formData.quantity),
        priority: formData.priority,
        notes: formData.notes,
      };

      const token = localStorage.getItem("authToken");
      const response = await axios.post(
        `${API_BASE_URL}/center/request_vaccine`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
          },
        }
      );

      setSuccessMessage(
        `Request submitted! Request ID: ${response.data?.reqId}. Status: ${response.data?.status}`
      );

      setFormData({
        vaccineId: "",
        doseId: "",
        quantity: "",
        priority: "normal",
        notes: "",
      });
    } catch (error: any) {
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to submit vaccine request"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Request Vaccine Supply</h2>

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
          <Label htmlFor="quantity">Quantity *</Label>
          <Input
            id="quantity"
            name="quantity"
            type="number"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="Number of doses"
            disabled={isLoading}
            required
          />
        </div>

        <div>
          <Label htmlFor="priority">Priority</Label>
          <Select
            value={formData.priority}
            onValueChange={handlePriorityChange}
          >
            <SelectTrigger disabled={isLoading}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional notes or comments"
            disabled={isLoading}
            rows={3}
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
              Submitting...
            </>
          ) : (
            "Submit Vaccine Request"
          )}
        </Button>
      </form>
    </div>
  );
}
