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
import { Calendar, Users, Clock, Navigation, CheckCircle2 } from "lucide-react";
import { gsap } from "gsap";
import type { SortOption, VaccinationCenter } from "@/types";

const vaccinationCenters: VaccinationCenter[] = [
  {
    id: 1,
    name: "City Medical Center",
    address: "123 Main St, Downtown",
    distance: 2.5,
    capacity: 75,
    currentLoad: 45,
    availableSlots: ["9:00 AM", "10:00 AM", "2:00 PM", "4:00 PM"],
    vaccines: ["COVID-19", "Influenza", "Hepatitis B"],
    coordinates: { x: -2, y: 0, z: 2 },
  },
  {
    id: 2,
    name: "Community Health Clinic",
    address: "456 Oak Ave, Westside",
    distance: 4.1,
    capacity: 50,
    currentLoad: 38,
    availableSlots: ["10:00 AM", "11:00 AM", "3:00 PM"],
    vaccines: ["COVID-19", "Tetanus"],
    coordinates: { x: 3, y: 0, z: -1 },
  },
  {
    id: 3,
    name: "Regional Hospital",
    address: "789 Hospital Rd, Northside",
    distance: 5.8,
    capacity: 100,
    currentLoad: 62,
    availableSlots: ["8:00 AM", "9:00 AM", "1:00 PM", "5:00 PM"],
    vaccines: ["COVID-19", "Influenza", "Hepatitis B", "Tetanus"],
    coordinates: { x: -3, y: 0, z: -2 },
  },
  {
    id: 4,
    name: "Downtown Pharmacy",
    address: "321 Elm St, Central",
    distance: 1.8,
    capacity: 30,
    currentLoad: 28,
    availableSlots: ["2:00 PM", "3:00 PM"],
    vaccines: ["Influenza"],
    coordinates: { x: 1, y: 0, z: 3 },
  },
];

export default function CenterMap() {
  const [selectedCenter, setSelectedCenter] =
    useState<VaccinationCenter | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("distance");
  const [booked, setBooked] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const centerCardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(centerCardsRef.current.filter(Boolean), {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  // Simple canvas visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = 400;

    const animate = () => {
      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "#1e3a8a");
      gradient.addColorStop(1, "#0f172a");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw grid
      ctx.strokeStyle = "#1e40af";
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 50) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }

      // Draw center markers
      vaccinationCenters.forEach((center) => {
        const x = canvas.width / 2 + center.coordinates.x * 60;
        const y = canvas.height / 2 + center.coordinates.z * 60;
        const loadPercentage = center.currentLoad / center.capacity;
        const color =
          loadPercentage > 0.8
            ? "#ef4444"
            : loadPercentage > 0.6
            ? "#f59e0b"
            : "#10b981";

        // Pulsing circle
        const pulseRadius = 20 + Math.sin(Date.now() / 500) * 5;
        ctx.beginPath();
        ctx.arc(x, y, pulseRadius, 0, Math.PI * 2);
        ctx.fillStyle = color + "30";
        ctx.fill();

        // Main marker
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Label
        ctx.fillStyle = "#e0f2fe";
        ctx.font = "12px sans-serif";
        ctx.fillText(center.name.split(" ")[0], x - 20, y + 30);
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  const filteredCenters = vaccinationCenters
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

  const handleBookAppointment = () => {
    if (selectedCenter && selectedTime) {
      setBooked(true);
      const successElement = document.querySelector(".booking-success");
      if (successElement) {
        gsap.from(successElement, {
          scale: 0.8,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(1.7)",
        });
      }
      setTimeout(() => {
        setBooked(false);
        setSelectedCenter(null);
        setSelectedTime("");
      }, 3000);
    }
  };

  const getCapacityColor = (center: VaccinationCenter): string => {
    const percentage = (center.currentLoad / center.capacity) * 100;
    if (percentage >= 80) return "text-red-400";
    if (percentage >= 60) return "text-yellow-400";
    return "text-green-400";
  };

  const getCapacityBadge = (center: VaccinationCenter): string => {
    const percentage = (center.currentLoad / center.capacity) * 100;
    if (percentage >= 80) return "bg-red-600/30 text-red-300 border-red-500/50";
    if (percentage >= 60)
      return "bg-yellow-600/30 text-yellow-300 border-yellow-500/50";
    return "bg-green-600/30 text-green-300 border-green-500/50";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-blue-900/40 border-blue-500/30 rounded-xl p-6 shadow-xl border border-blue-400/30">
          <h1 className="text-3xl font-bold text-white mb-2">
            Vaccination Centers
          </h1>
          <p className="text-blue-100">
            Find and book appointments at nearby centers
          </p>
        </div>

        {booked && (
          <div className="booking-success bg-blue-600 border border-blue-400 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-white" />
              <div>
                <p className="font-semibold text-white">
                  Appointment Confirmed!
                </p>
                <p className="text-sm text-blue-100">
                  You will receive a confirmation email and SMS shortly.
                </p>
              </div>
            </div>
          </div>
        )}

        <Card className="bg-blue-900/40 border-blue-500/30">
          <CardHeader>
            <CardTitle className="text-blue-100">Interactive Map</CardTitle>
            <CardDescription className="text-blue-300">
              Visualize center locations and availability
            </CardDescription>
          </CardHeader>
          <CardContent>
            <canvas ref={canvasRef} className="w-full h-[400px] rounded-lg" />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="Search centers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-blue-950/50 border-blue-500/30 text-blue-100 placeholder:text-blue-400"
          />
          <Select
            value={sortBy}
            onValueChange={(value) => setSortBy(value as SortOption)}
          >
            <SelectTrigger className="bg-blue-950/50 border-blue-500/30 text-blue-100">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-blue-900 border-blue-500/30">
              <SelectItem value="distance" className="text-blue-100">
                Nearest First
              </SelectItem>
              <SelectItem value="capacity" className="text-blue-100">
                Most Available
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredCenters.map((center, index) => (
            <Card
              key={center.id}
              ref={(el) => {
                centerCardsRef.current[index] = el;
              }}
              className={`bg-blue-900/40 border-blue-500/30 cursor-pointer transition-all hover:border-blue-400 ${
                selectedCenter?.id === center.id ? "ring-2 ring-blue-500" : ""
              }`}
              onClick={() => setSelectedCenter(center)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-blue-100">
                      {center.name}
                    </CardTitle>
                    <CardDescription className="text-blue-300 mt-1">
                      {center.address}
                    </CardDescription>
                  </div>
                  <Badge className={getCapacityBadge(center)}>
                    {center.capacity - center.currentLoad} available
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-blue-300">
                  <Navigation className="w-4 h-4 text-blue-400" />
                  {center.distance} km away
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span className={getCapacityColor(center)}>
                    {center.currentLoad}/{center.capacity} capacity
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {center.vaccines.map((vaccine) => (
                    <Badge
                      key={vaccine}
                      variant="outline"
                      className="bg-blue-950/50 text-blue-300 border-blue-500/30"
                    >
                      {vaccine}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {selectedCenter && (
          <Card className="bg-blue-900/40 border-blue-500/30">
            <CardHeader>
              <CardTitle className="text-blue-100">
                Book Appointment at {selectedCenter.name}
              </CardTitle>
              <CardDescription className="text-blue-300">
                Select a time slot
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {selectedCenter.availableSlots.map((slot) => (
                  <Button
                    key={slot}
                    variant={selectedTime === slot ? "default" : "outline"}
                    onClick={() => setSelectedTime(slot)}
                    className={
                      selectedTime === slot
                        ? "bg-blue-600 text-white"
                        : "border-blue-500/30 text-blue-300 hover:bg-blue-900/50"
                    }
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    {slot}
                  </Button>
                ))}
              </div>
              <Button
                onClick={handleBookAppointment}
                disabled={!selectedTime}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white disabled:bg-blue-900 disabled:text-blue-400"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Confirm Booking
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
