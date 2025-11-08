import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Activity,
  CheckCircle2,
  Clock,
  AlertCircle,
  Calendar,
  TrendingUp,
  LogOut,
  RefreshCw,
  Download,
} from "lucide-react";
import { useNavigate } from "react-router";

interface Appointment {
  appointment_id: number;
  center_id: number;
  dose_id: string;
  staff_id: number;
  status: string;
  user_id: number;
  vaccination_date: string;
  vaccine_id: string;
}

interface DashboardData {
  full_name: string;
  nid_or_birth_registration_no: number;
  completed: number;
  upcoming: number;
  urgent: number;
  history: Appointment[];
  future: Appointment[];
}

export default function VaccineDashboard() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  const fetchDashboardData = async () => {
    try {
      setError(null);

      // Get user ID and token from localStorage (stored during login)
      const userData = localStorage.getItem("userData");
      const authToken = localStorage.getItem("authToken");

      console.log("User data from localStorage:", userData);
      console.log("Auth token:", authToken ? "Present" : "Missing");

      if (!userData) {
        setError("No user data found. Please login again.");
        navigate("/login");
        return;
      }

      if (!authToken) {
        setError("No authentication token found. Please login again.");
        navigate("/login");
        return;
      }

      const user = JSON.parse(userData);
      console.log("Parsed user:", user);

      const userId = user.nid_or_birth_registration_no || user.id;
      console.log("User ID:", userId);

      const url = `http://192.168.0.115:8000/user/dashboard/?nid_or_birth_registration_no=${userId}`;
      console.log("Fetching from URL:", url);

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      });

      console.log("Response status:", response.status);
      console.log("Response ok:", response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error response:", errorText);

        if (response.status === 401 || response.status === 403) {
          setError("Session expired. Please login again.");
          localStorage.removeItem("userData");
          localStorage.removeItem("authToken");
          navigate("/login");
          return;
        }

        throw new Error(
          `Failed to fetch dashboard data: ${response.status} - ${errorText}`
        );
      }

      const data: DashboardData = await response.json();
      console.log("Dashboard data received:", data);
      setDashboardData(data);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  const handleLogout = () => {
    localStorage.removeItem("userData");
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatVaccineName = (vaccineId: string) => {
    const names: Record<string, string> = {
      covishield: "Covishield",
      pfizer: "Pfizer-BioNTech",
      moderna: "Moderna",
      sinovac: "Sinovac",
      covaxin: "Covaxin",
    };
    return names[vaccineId] || vaccineId.toUpperCase();
  };

  const formatDoseId = (doseId: string) => {
    const doses: Record<string, string> = {
      dose1: "Dose 1",
      dose2: "Dose 2",
      dose3: "Dose 3",
      booster: "Booster",
      booster1: "Booster 1",
      booster2: "Booster 2",
    };
    return doses[doseId] || doseId;
  };

  const getStatusBadge = (status: string, date: string) => {
    const vaccineDate = new Date(date);
    const today = new Date();
    const daysUntil = Math.floor(
      (vaccineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (status === "completed") {
      return (
        <Badge className="bg-green-500/20 text-green-700 border-green-500/50">
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Completed
        </Badge>
      );
    } else if (status === "scheduled") {
      if (daysUntil <= 7) {
        return (
          <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/50">
            <AlertCircle className="h-3 w-3 mr-1" />
            Due Soon ({daysUntil}d)
          </Badge>
        );
      }
      return (
        <Badge className="bg-blue-500/20 text-blue-700 border-blue-500/50">
          <Calendar className="h-3 w-3 mr-1" />
          Scheduled ({daysUntil}d)
        </Badge>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <Skeleton className="h-20 w-full" />
          <div className="grid md:grid-cols-3 gap-4">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (error || !dashboardData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
        <div className="max-w-6xl mx-auto">
          <Alert className="bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-red-700 dark:text-red-400">
              {error || "Failed to load dashboard data"}
            </AlertDescription>
          </Alert>
          <Button onClick={handleRefresh} className="mt-4">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground">
              Welcome back, {dashboardData.full_name}
            </h1>
            <p className="text-muted-foreground mt-2">
              NID: {dashboardData.nid_or_birth_registration_no}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleRefresh}
              disabled={refreshing}
              className="border-primary/30"
            >
              <RefreshCw
                className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-red-300 text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-card border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">
                {dashboardData.completed}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                vaccines taken
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-500" />
                Upcoming
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">
                {dashboardData.upcoming}
              </p>
              <p className="text-xs text-muted-foreground mt-1">scheduled</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-500" />
                Urgent
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">
                {dashboardData.urgent}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                action needed
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Appointments */}
        {dashboardData.future.length > 0 && (
          <Card className="bg-card border-primary/20">
            <CardHeader className="border-b border-primary/10">
              <CardTitle className="text-primary flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Upcoming Appointments
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                {dashboardData.future.map((appointment) => (
                  <div
                    key={appointment.appointment_id}
                    className="p-4 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:border-blue-400 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold text-foreground">
                          {formatVaccineName(appointment.vaccine_id)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatDoseId(appointment.dose_id)} •{" "}
                          {formatDate(appointment.vaccination_date)}
                        </p>
                      </div>
                      {getStatusBadge(
                        appointment.status,
                        appointment.vaccination_date
                      )}
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Appointment ID
                        </p>
                        <p className="text-foreground font-mono">
                          APT-{appointment.appointment_id}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Center ID
                        </p>
                        <p className="text-foreground font-mono">
                          CTR-{appointment.center_id}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Staff ID
                        </p>
                        <p className="text-foreground font-mono">
                          STF-{appointment.staff_id}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Vaccination History */}
        {dashboardData.history.length > 0 && (
          <Card className="bg-card border-primary/20">
            <CardHeader className="border-b border-primary/10">
              <CardTitle className="text-primary flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Vaccination History
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                {dashboardData.history.map((appointment) => (
                  <div
                    key={appointment.appointment_id}
                    className="p-4 bg-secondary/10 border border-primary/20 rounded-lg hover:border-primary/40 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold text-foreground">
                          {formatVaccineName(appointment.vaccine_id)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatDoseId(appointment.dose_id)} •{" "}
                          {formatDate(appointment.vaccination_date)}
                        </p>
                      </div>
                      {getStatusBadge(
                        appointment.status,
                        appointment.vaccination_date
                      )}
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Appointment ID
                        </p>
                        <p className="text-foreground font-mono">
                          APT-{appointment.appointment_id}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Center ID
                        </p>
                        <p className="text-foreground font-mono">
                          CTR-{appointment.center_id}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Staff ID
                        </p>
                        <p className="text-foreground font-mono">
                          STF-{appointment.staff_id}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="bg-primary/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <Download className="h-5 w-5" />
                Vaccination Certificate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Download your official vaccination certificate with all
                completed doses
              </p>
              <Button
                variant="outline"
                className="w-full border-primary/30 text-foreground hover:bg-primary/10"
                disabled={dashboardData.completed === 0}
              >
                <Download className="h-4 w-4 mr-2" />
                Download Certificate
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-primary/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Schedule Appointment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Book your next vaccination appointment at a nearby center
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                <Calendar className="h-4 w-4 mr-2" />
                Book Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
