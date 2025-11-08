import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertTriangle, RefreshCw } from "lucide-react";
import axios from "axios";

const API_BASE_URL = "http://192.168.0.153:8080";

interface Stock {
  stockId: number;
  centerId: number;
  vaccineId: string;
  doseId: string;
  numberOfVaccines: number;
}

export function VaccineStockManagement() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchStocks = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.get(`${API_BASE_URL}/center/stock_query`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      setStocks(Array.isArray(response.data) ? response.data : []);
    } catch (error: any) {
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch stock data"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStocks();
  }, []);

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Vaccine Stock Management</h2>
        <Button
          onClick={fetchStocks}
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

      {isLoading && !stocks.length ? (
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      ) : stocks.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No stock data available
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="px-4 py-2 text-left">Stock ID</th>
                <th className="px-4 py-2 text-left">Center ID</th>
                <th className="px-4 py-2 text-left">Vaccine ID</th>
                <th className="px-4 py-2 text-left">Dose ID</th>
                <th className="px-4 py-2 text-right">Quantity</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((stock) => (
                <tr key={stock.stockId} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{stock.stockId}</td>
                  <td className="px-4 py-2">{stock.centerId}</td>
                  <td className="px-4 py-2">{stock.vaccineId}</td>
                  <td className="px-4 py-2">{stock.doseId}</td>
                  <td className="px-4 py-2 text-right font-semibold">
                    {stock.numberOfVaccines}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
