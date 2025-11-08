import { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Users,
  Clock,
  Navigation,
  CheckCircle2,
  MapPin,
  Activity,
  Search,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useNavigate } from "react-router";

interface VaccinationCenter {
  id: number;
  name: string;
  address: string;
  distance: number;
  capacity: number;
  currentLoad: number;
  availableSlots: string[];
  vaccines: string[];
  lat: number;
  lng: number;
}

type SortOption = "distance" | "capacity";

export default function CenterMap() {
  const [selectedCenter, setSelectedCenter] =
    useState<VaccinationCenter | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("distance");
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [centers, setCenters] = useState<VaccinationCenter[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingApplication, setPendingApplication] = useState<any>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const navigate = useNavigate();

  // Check for pending application on mount
  useEffect(() => {
    const pending = localStorage.getItem("pendingApplication");
    if (pending) {
      setPendingApplication(JSON.parse(pending));
    } else {
      setError(
        "No pending application found. Please apply for a vaccine first."
      );
    }
  }, []);

  // Get user location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(location);
          fetchNearbyCenters(location);
        },
        (err) => {
          console.error("Geolocation error:", err);
          const defaultLocation = { lat: 23.8103, lng: 90.4125 };
          setUserLocation(defaultLocation);
          fetchNearbyCenters(defaultLocation);
        }
      );
    } else {
      const defaultLocation = { lat: 23.8103, lng: 90.4125 };
      setUserLocation(defaultLocation);
      fetchNearbyCenters(defaultLocation);
    }
  }, []);

  const fetchNearbyCenters = (location: { lat: number; lng: number }) => {
    setLoading(true);
    setTimeout(() => {
      const mockCenters: VaccinationCenter[] = [
        {
          id: 101,
          name: "City Medical Center",
          address: "123 Main St, Downtown",
          distance: 2.5,
          capacity: 75,
          currentLoad: 45,
          availableSlots: ["9:00 AM", "10:00 AM", "2:00 PM", "4:00 PM"],
          vaccines: ["COVID-19", "Influenza", "Hepatitis B"],
          lat: location.lat + 0.02,
          lng: location.lng + 0.01,
        },
        {
          id: 102,
          name: "Community Health Clinic",
          address: "456 Oak Ave, Westside",
          distance: 4.1,
          capacity: 50,
          currentLoad: 38,
          availableSlots: ["10:00 AM", "11:00 AM", "3:00 PM"],
          vaccines: ["COVID-19", "Tetanus"],
          lat: location.lat - 0.03,
          lng: location.lng + 0.03,
        },
        {
          id: 103,
          name: "Regional Hospital",
          address: "789 Hospital Rd, Northside",
          distance: 5.8,
          capacity: 100,
          currentLoad: 62,
          availableSlots: ["8:00 AM", "9:00 AM", "1:00 PM", "5:00 PM"],
          vaccines: ["COVID-19", "Influenza", "Hepatitis B", "Tetanus"],
          lat: location.lat + 0.04,
          lng: location.lng - 0.02,
        },
        {
          id: 104,
          name: "Downtown Pharmacy",
          address: "321 Elm St, Central",
          distance: 1.8,
          capacity: 30,
          currentLoad: 28,
          availableSlots: ["2:00 PM", "3:00 PM"],
          vaccines: ["Influenza"],
          lat: location.lat - 0.01,
          lng: location.lng - 0.02,
        },
        {
          id: 105,
          name: "East Side Clinic",
          address: "555 Park Ave, Eastside",
          distance: 3.2,
          capacity: 60,
          currentLoad: 35,
          availableSlots: ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM"],
          vaccines: ["COVID-19", "Influenza"],
          lat: location.lat + 0.01,
          lng: location.lng + 0.04,
        },
      ];
      setCenters(mockCenters);
      setLoading(false);
    }, 1000);
  };

  // Initialize Leaflet map
  useEffect(() => {
    if (!mapRef.current || !userLocation || leafletMapRef.current) return;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js";
    script.onload = () => {
      const L = (window as any).L;

      const map = L.map(mapRef.current).setView(
        [userLocation.lat, userLocation.lng],
        13
      );

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const userIcon = L.divIcon({
        html: `<div style="background: #3b82f6; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
        className: "",
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
        .addTo(map)
        .bindPopup("<b>Your Location</b>")
        .openPopup();

      leafletMapRef.current = map;
    };
    document.head.appendChild(script);

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, [userLocation]);

  // Update markers
  useEffect(() => {
    if (!leafletMapRef.current || centers.length === 0) return;

    const L = (window as any).L;
    if (!L) return;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    centers.forEach((center) => {
      const percentage = (center.currentLoad / center.capacity) * 100;
      let color = "#10b981";
      if (percentage >= 80) color = "#ef4444";
      else if (percentage >= 60) color = "#f59e0b";

      const icon = L.divIcon({
        html: `<div style="background: ${color}; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 16px;">+</div>`,
        className: "",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([center.lat, center.lng], { icon })
        .addTo(leafletMapRef.current)
        .bindPopup(
          `<b>${center.name}</b><br>${center.address}<br>${center.distance} km away`
        )
        .on("click", () => {
          setSelectedCenter(center);
          setSelectedTime("");
        });

      markersRef.current.push(marker);
    });
  }, [centers]);

  useEffect(() => {
    if (!leafletMapRef.current || !selectedCenter) return;

    const L = (window as any).L;
    if (!L) return;

    leafletMapRef.current.setView(
      [selectedCenter.lat, selectedCenter.lng],
      14,
      {
        animate: true,
        duration: 0.5,
      }
    );

    const marker = markersRef.current.find(
      (m, index) => centers[index]?.id === selectedCenter.id
    );
    if (marker) {
      marker.openPopup();
    }
  }, [selectedCenter, centers]);

  const filteredCenters = centers
    .filter(
      (center) =>
        center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        center.address.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "distance") return a.distance - b.distance;
      if (sortBy === "capacity")
        return b.capacity - b.currentLoad - (a.capacity - a.currentLoad);
      return 0;
    });

  const handleBookAppointment = async () => {
    if (!selectedCenter || !selectedTime || !pendingApplication) {
      setError("Please select both a center and time slot");
      return;
    }

    setBooking(true);
    setError(null);

    try {
      // Get auth token
      const authToken = localStorage.getItem("authToken");
      if (!authToken) {
        throw new Error("Not authenticated. Please login again.");
      }

      // Get current timestamp for created_at field
      const currentTimestamp = new Date().toISOString();

      // Parse user_id to ensure it's an integer
      let userId = pendingApplication.user_id;
      if (typeof userId === "string") {
        // Try to parse if it's a numeric string
        const parsed = parseInt(userId, 10);
        userId = isNaN(parsed) ? 999999 : parsed;
      } else if (typeof userId !== "number") {
        userId = 999999; // Default fallback integer
      }

      // Prepare final application data with all required and fallback fields
      const applicationData = {
        // Required fields from pending application
        appointment_id:
          pendingApplication.appointment_id ||
          Math.floor(Math.random() * 900000) + 100000,
        user_id: userId,
        vaccine_id: pendingApplication.vaccine_id || "covishield",
        dose_id: pendingApplication.dose_id || "dose1",
        vaccination_date:
          pendingApplication.vaccination_date ||
          new Date().toISOString().split("T")[0],

        // Fields filled from center selection
        center_id: selectedCenter.id,
        status: "scheduled",

        // Default/fallback fields
        staff_id: pendingApplication.staff_id || 1001,
        scheduled_time: selectedTime || "10:00 AM",
        created_at: currentTimestamp,
        updated_at: currentTimestamp,

        // Additional patient info if available
        patient_name: pendingApplication.patient_name || "Default Patient",
        patient_age: pendingApplication.patient_age || 25,
        patient_contact: pendingApplication.patient_contact || "01700000000",
        patient_address: selectedCenter.address,

        // Additional metadata
        notes: `Booked via web portal at ${selectedCenter.name}`,
        confirmation_code: `VACC-${
          Math.floor(Math.random() * 900000) + 100000
        }`,
      };

      console.log(
        "Submitting application with complete data:",
        applicationData
      );

      const response = await fetch(
        "http://192.168.0.115:8000/applications/apply/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify(applicationData),
        }
      );

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error response:", errorText);

        // Try to parse error details
        let errorMessage = `Failed to book appointment: ${response.status}`;
        try {
          const errorJson = JSON.parse(errorText);
          errorMessage = errorJson.detail || errorJson.message || errorMessage;
        } catch {
          errorMessage = errorText || errorMessage;
        }

        throw new Error(errorMessage);
      }

      const result = await response.json();
      console.log("Booking successful:", result);

      // Clear pending application
      localStorage.removeItem("pendingApplication");

      setBooked(true);

      // Redirect to dashboard after 3 seconds
      setTimeout(() => {
        navigate("/dashboard");
      }, 3000);
    } catch (err) {
      console.error("Booking error:", err);
      setError(
        err instanceof Error ? err.message : "Failed to book appointment"
      );
    } finally {
      setBooking(false);
    }
  };

  const getCapacityInfo = (center: VaccinationCenter) => {
    const percentage = (center.currentLoad / center.capacity) * 100;
    if (percentage >= 80) {
      return {
        color: "text-red-600",
        bg: "bg-red-50",
        border: "border-red-200",
        text: "Almost Full",
      };
    }
    if (percentage >= 60) {
      return {
        color: "text-yellow-600",
        bg: "bg-yellow-50",
        border: "border-yellow-200",
        text: "Getting Busy",
      };
    }
    return {
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
      text: "Available",
    };
  };

  if (!pendingApplication && !loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">
              No Pending Application
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Please apply for a vaccine first before selecting a center.
            </p>
            <Button
              onClick={() => navigate("/apply-vaccine")}
              className="w-full"
            >
              Go to Apply Vaccine
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Activity className="h-8 w-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-900">
              Select Vaccination Center
            </h1>
          </div>
          {pendingApplication && (
            <p className="text-slate-600 text-lg">
              Vaccine:{" "}
              <span className="font-semibold">
                {pendingApplication.vaccine_id}
              </span>{" "}
              | Dose:{" "}
              <span className="font-semibold">
                {pendingApplication.dose_id}
              </span>{" "}
              | Date:{" "}
              <span className="font-semibold">
                {pendingApplication.vaccination_date}
              </span>
            </p>
          )}
        </div>

        {/* Success Alert */}
        {booked && (
          <Alert className="bg-green-50 border-green-200 text-green-800">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <AlertDescription className="font-medium">
              Appointment confirmed! Redirecting to dashboard...
            </AlertDescription>
          </Alert>
        )}

        {/* Error Alert */}
        {error && (
          <Alert className="bg-red-50 border-red-200 text-red-800">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <AlertDescription className="font-medium">{error}</AlertDescription>
          </Alert>
        )}

        {/* Loading State */}
        {loading && (
          <Alert className="bg-blue-50 border-blue-200 text-blue-800">
            <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
            <AlertDescription className="font-medium">
              Finding vaccination centers near you...
            </AlertDescription>
          </Alert>
        )}

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="border-slate-200 shadow-lg">
              <CardHeader className="border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-slate-900 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      Real-Time Map
                    </CardTitle>
                    <CardDescription className="text-slate-600">
                      Click on a center marker to view details and book
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                    <span>Your Location</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div
                  ref={mapRef}
                  className="w-full h-[500px] rounded-b-lg"
                  style={{ background: "#e5e7eb" }}
                />
                <div className="flex items-center justify-center gap-6 p-4 text-sm border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-slate-600">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-slate-600">Busy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-slate-600">Almost Full</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking Section */}
            {selectedCenter && (
              <Card className="border-blue-200 shadow-lg bg-blue-50">
                <CardHeader className="border-b border-blue-100">
                  <CardTitle className="text-blue-900">
                    Book at {selectedCenter.name}
                  </CardTitle>
                  <CardDescription className="text-blue-700">
                    {selectedCenter.address}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 mb-3">
                      Available Time Slots
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {selectedCenter.availableSlots.map((slot) => (
                        <Button
                          key={slot}
                          variant={
                            selectedTime === slot ? "default" : "outline"
                          }
                          onClick={() => setSelectedTime(slot)}
                          className={
                            selectedTime === slot
                              ? "bg-blue-600 hover:bg-blue-700 text-white"
                              : "border-blue-300 text-slate-700 hover:bg-blue-100 bg-white"
                          }
                        >
                          <Clock className="h-4 w-4 mr-1" />
                          {slot}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handleBookAppointment}
                    disabled={!selectedTime || booking || booked}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-12"
                  >
                    {booking ? (
                      <>
                        <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                        Booking...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-5 w-5 mr-2" />
                        Confirm Booking
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Centers List Section */}
          <div className="space-y-4">
            <Card className="border-slate-200 shadow-lg">
              <CardHeader className="border-b border-slate-100">
                <CardTitle className="text-slate-900">Find Centers</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search centers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-slate-300 bg-white"
                  />
                </div>
                <Select
                  value={sortBy}
                  onValueChange={(value) => setSortBy(value as SortOption)}
                >
                  <SelectTrigger className="border-slate-300 bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="distance">Nearest First</SelectItem>
                    <SelectItem value="capacity">Most Available</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {filteredCenters.map((center) => {
                const capacityInfo = getCapacityInfo(center);
                return (
                  <Card
                    key={center.id}
                    className={`cursor-pointer transition-all hover:shadow-md border-2 ${
                      selectedCenter?.id === center.id
                        ? "border-blue-500 shadow-md"
                        : "border-slate-200"
                    }`}
                    onClick={() => setSelectedCenter(center)}
                  >
                    <CardContent className="p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-slate-900">
                            {center.name}
                          </h3>
                          <p className="text-sm text-slate-600">
                            {center.address}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <Badge
                          className={`${capacityInfo.bg} ${capacityInfo.color} ${capacityInfo.border} border`}
                        >
                          {capacityInfo.text}
                        </Badge>
                        <span className="text-sm text-slate-600 flex items-center gap-1">
                          <Navigation className="h-4 w-4 text-blue-600" />
                          {center.distance} km
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span>
                          {center.currentLoad}/{center.capacity} capacity
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {center.vaccines.map((vaccine) => (
                          <Badge
                            key={vaccine}
                            variant="secondary"
                            className="bg-blue-100 text-blue-700 border-blue-200 text-xs"
                          >
                            {vaccine}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
