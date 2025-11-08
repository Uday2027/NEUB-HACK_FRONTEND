import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import axios from "axios";

const API_BASE_URL = "http://192.168.0.153:8080";

export function VaccinationLotReceiver() {
  const [formData, setFormData] = useState({
    otp: "",
    tnxId: "",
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
      if (!formData.otp || !formData.tnxId) {
        throw new Error("OTP and Transaction ID are required");
      }

      const payload = {
        otp: parseInt(formData.otp),
        tnxId: parseInt(formData.tnxId),
      };

      const token = localStorage.getItem("authToken");
      const response = await axios.post(
        `${API_BASE_URL}/transfer/receive`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
          },
        }
      );

      setSuccessMessage(
        `Vaccine lot received successfully! Status: ${response.data?.status}`
      );

      setFormData({
        otp: "",
        tnxId: "",
      });
    } catch (error: any) {
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to confirm receipt"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Receive Vaccine Lot</h2>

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
          <Label htmlFor="tnxId">Transaction ID *</Label>
          <Input
            id="tnxId"
            name="tnxId"
            type="number"
            value={formData.tnxId}
            onChange={handleChange}
            placeholder="Enter transaction ID"
            disabled={isLoading}
            required
          />
        </div>

        <div>
          <Label htmlFor="otp">OTP (One-Time Password) *</Label>
          <Input
            id="otp"
            name="otp"
            type="number"
            value={formData.otp}
            onChange={handleChange}
            placeholder="Enter OTP from admin"
            disabled={isLoading}
            required
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-600 hover:bg-green-700"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Confirming...
            </>
          ) : (
            "Confirm Receipt"
          )}
        </Button>
      </form>
    </div>
  );
}
