import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertTriangle, RefreshCw } from "lucide-react";
import axios from "axios";

const API_BASE_URL = "http://192.168.0.153:8080";

interface Staff {
  staffId: number;
  centerId: number;
  name: string;
  phoneNumber: string;
  email: string;
  nidOrBirthCertificate: string;
}

export function StaffManagement() {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchStaff = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.get(`${API_BASE_URL}/center/staff_query`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      setStaff(Array.isArray(response.data) ? response.data : []);
    } catch (error: any) {
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch staff data"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Staff Management</h2>
        <Button
          onClick={fetchStaff}
          disabled={isLoading}
          variant="outline"
          size="sm"
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
        </Button>
      </div>

      {errorMessage && (
        <Alert className="mb-4 bg-red-50 border-red-200">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800 ml-2">
            {errorMessage}
          </AlertDescription>
        </Alert>
      )}

      {isLoading && !staff.length ? (
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      ) : staff.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No staff data available
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {staff.map((member) => (
            <div
              key={member.staffId}
              className="p-4 border rounded-lg hover:shadow-lg transition"
            >
              <h3 className="font-bold text-lg mb-2">{member.name}</h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p>
                  <strong>ID:</strong> {member.staffId}
                </p>
                <p>
                  <strong>Center:</strong> {member.centerId}
                </p>
                <p>
                  <strong>Phone:</strong> {member.phoneNumber}
                </p>
                <p>
                  <strong>Email:</strong> {member.email}
                </p>
                <p>
                  <strong>NID:</strong> {member.nidOrBirthCertificate}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
