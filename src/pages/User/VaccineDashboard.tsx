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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  MapPin,
  Plus,
  Heart,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type {
  TabValue,
  UpcomingVaccine,
  UserData,
  VaccineRecord,
} from "@/types";

gsap.registerPlugin(ScrollTrigger);

const userData: UserData = {
  name: "John Doe",
  id: "VAX-2024-001234",
  email: "john.doe@example.com",
  phone: "+1234567890",
  completedVaccines: [
    {
      id: 1,
      name: "COVID-19 Pfizer",
      dose: "Dose 1",
      date: "2024-01-15",
      doseId: "COV-PF-001",
    },
    {
      id: 2,
      name: "COVID-19 Pfizer",
      dose: "Dose 2",
      date: "2024-02-15",
      doseId: "COV-PF-002",
    },
    {
      id: 3,
      name: "Influenza",
      dose: "Annual",
      date: "2024-03-20",
      doseId: "FLU-AN-001",
    },
  ],
  upcomingVaccines: [
    {
      id: 4,
      name: "COVID-19 Booster",
      dose: "Booster 1",
      date: "2024-12-15",
      dueDate: "2024-12-15",
      doseId: "COV-PF-003",
      status: "scheduled",
      center: "City Medical Center",
      time: "10:00 AM",
    },
  ],
  dueVaccines: [
    {
      id: 5,
      name: "Hepatitis B",
      dose: "Dose 1",
      dueDate: "2024-11-20",
      recommendedDoseId: "HEP-B-001",
    },
    {
      id: 6,
      name: "Tetanus",
      dose: "Booster",
      dueDate: "2024-11-25",
      recommendedDoseId: "TET-BST-001",
    },
  ],
  wishlist: [
    {
      id: 7,
      name: "HPV Vaccine",
      dose: "Dose 1",
      center: "Downtown Health Clinic",
      notifyWhenAvailable: true,
    },
  ],
};

export default function VaccineDashboard() {
  const [activeTab, setActiveTab] = useState<TabValue>("overview");
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(headerRef.current, {
        y: -50,
        opacity: 0,
        duration: 0.8,
      })
        .from(
          statsRef.current.filter(Boolean),
          {
            scale: 0.8,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
            rotationY: 15,
          },
          "-=0.4"
        )
        .from(
          cardsRef.current.filter(Boolean),
          {
            y: 30,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
          },
          "-=0.4"
        );

      cardsRef.current.forEach((card) => {
        if (!card) return;

        const handleMouseEnter = () => {
          gsap.to(card, {
            y: -8,
            scale: 1.02,
            boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)",
            duration: 0.3,
            ease: "power2.out",
          });
        };

        const handleMouseLeave = () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            boxShadow: "0 0 0 rgba(59, 130, 246, 0)",
            duration: 0.3,
            ease: "power2.out",
          });
        };

        card.addEventListener("mouseenter", handleMouseEnter);
        card.addEventListener("mouseleave", handleMouseLeave);
      });
    });

    return () => ctx.revert();
  }, []);

  const handleDownloadCertificate = (vaccine: VaccineRecord) => {
    const button = document.activeElement as HTMLButtonElement;
    if (button) {
      gsap.to(button, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    }
    alert(`Downloading certificate for ${vaccine.name} - ${vaccine.dose}`);
  };

  const handleCancelAppointment = (vaccine: UpcomingVaccine) => {
    if (
      confirm(
        `Are you sure you want to cancel your appointment for ${vaccine.name}?`
      )
    ) {
      alert("Appointment cancelled successfully");
    }
  };

  const totalVaccines = userData.completedVaccines.length;
  const upcomingCount = userData.upcomingVaccines.length;
  const dueCount = userData.dueVaccines.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 to-blue-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div
          ref={headerRef}
          className="bg-gradient-to-r bg-blue-900/40 border-blue-500/30 rounded-xl p-6 shadow-xl border border-blue-400/30"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {userData.name}
          </h1>
          <p className="text-blue-100">ID: {userData.id}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            ref={(el) => {
              statsRef.current[0] = el;
            }}
            className="bg-blue-900/40 backdrop-blur-sm border border-blue-500/30 rounded-lg p-6 hover:border-blue-400/50 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-300 text-sm">Completed</p>
                <p className="text-4xl font-bold text-blue-100">
                  {totalVaccines}
                </p>
              </div>
              <CheckCircle2 className="w-12 h-12 text-blue-400" />
            </div>
          </div>
          <div
            ref={(el) => {
              statsRef.current[1] = el;
            }}
            className="bg-blue-900/40 backdrop-blur-sm border border-blue-500/30 rounded-lg p-6 hover:border-blue-400/50 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-300 text-sm">Upcoming</p>
                <p className="text-4xl font-bold text-blue-100">
                  {upcomingCount}
                </p>
              </div>
              <Calendar className="w-12 h-12 text-blue-400" />
            </div>
          </div>
          <div
            ref={(el) => {
              statsRef.current[2] = el;
            }}
            className="bg-blue-900/40 backdrop-blur-sm border border-blue-500/30 rounded-lg p-6 hover:border-blue-400/50 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-300 text-sm">Due Soon</p>
                <p className="text-4xl font-bold text-blue-100">{dueCount}</p>
              </div>
              <Clock className="w-12 h-12 text-blue-400" />
            </div>
          </div>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as TabValue)}
          className="space-y-4"
        >
          <TabsList className="bg-blue-900/40 border border-blue-500/30">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="completed"
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Completed
            </TabsTrigger>
            <TabsTrigger
              value="upcoming"
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Upcoming
            </TabsTrigger>
            <TabsTrigger
              value="due"
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Due
            </TabsTrigger>
            <TabsTrigger
              value="wishlist"
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Wishlist
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card
              ref={(el) => {
                cardsRef.current[0] = el;
              }}
              className="bg-blue-900/40 border-blue-500/30"
            >
              <CardHeader>
                <CardTitle className="text-blue-100">Recent Activity</CardTitle>
                <CardDescription className="text-blue-300">
                  Your latest vaccination records
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {userData.completedVaccines.slice(0, 3).map((vaccine) => (
                  <div
                    key={vaccine.id}
                    className="flex items-center justify-between p-3 bg-blue-950/50 rounded-lg border border-blue-500/20"
                  >
                    <div>
                      <p className="font-semibold text-blue-100">
                        {vaccine.name}
                      </p>
                      <p className="text-sm text-blue-300">
                        {vaccine.dose} • {vaccine.date}
                      </p>
                      <p className="text-xs text-blue-400">
                        Dose ID: {vaccine.doseId}
                      </p>
                    </div>
                    <Badge className="bg-blue-600 text-white border-blue-400">
                      Completed
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {userData.completedVaccines.map((vaccine, index) => (
              <Card
                key={vaccine.id}
                ref={(el) => {
                  cardsRef.current[index + 1] = el;
                }}
                className="bg-blue-900/40 border-blue-500/30"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-blue-100">
                      {vaccine.name}
                    </CardTitle>
                    <Badge className="bg-blue-600 text-white">Completed</Badge>
                  </div>
                  <CardDescription className="text-blue-300">
                    {vaccine.dose}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-blue-300">
                    <span className="text-blue-400 font-semibold">Date:</span>{" "}
                    {vaccine.date}
                  </p>
                  <p className="text-sm text-blue-300">
                    <span className="text-blue-400 font-semibold">
                      Dose ID:
                    </span>{" "}
                    {vaccine.doseId}
                  </p>
                  <Button
                    onClick={() => handleDownloadCertificate(vaccine)}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Certificate
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-4">
            {userData.upcomingVaccines.map((vaccine, index) => (
              <Card
                key={vaccine.id}
                ref={(el) => {
                  cardsRef.current[index + 10] = el;
                }}
                className="bg-blue-900/40 border-blue-500/30"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-blue-100">
                      {vaccine.name}
                    </CardTitle>
                    <Badge className="bg-blue-600 text-white">Scheduled</Badge>
                  </div>
                  <CardDescription className="text-blue-300">
                    {vaccine.dose}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-sm text-blue-300">
                      <Calendar className="w-4 h-4 inline mr-2 text-blue-400" />
                      {vaccine.dueDate} at {vaccine.time}
                    </p>
                    <p className="text-sm text-blue-300">
                      <MapPin className="w-4 h-4 inline mr-2 text-blue-400" />
                      {vaccine.center}
                    </p>
                    <p className="text-xs text-blue-400">
                      Dose ID: {vaccine.doseId}
                    </p>
                  </div>
                  <Button
                    onClick={() => handleCancelAppointment(vaccine)}
                    variant="outline"
                    className="w-full border-blue-500/50 text-blue-300 hover:bg-blue-900/50"
                  >
                    Cancel Appointment
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="due" className="space-y-4">
            {userData.dueVaccines.map((vaccine, index) => (
              <Card
                key={vaccine.id}
                ref={(el) => {
                  cardsRef.current[index + 20] = el;
                }}
                className="bg-blue-900/40 border-blue-500/30"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-blue-100">
                      {vaccine.name}
                    </CardTitle>
                    <Badge className="bg-yellow-600 text-white">Due Soon</Badge>
                  </div>
                  <CardDescription className="text-blue-300">
                    {vaccine.dose}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-blue-300">
                    <span className="text-blue-400 font-semibold">Due by:</span>{" "}
                    {vaccine.dueDate}
                  </p>
                  <p className="text-xs text-blue-400">
                    Suggested Dose ID: {vaccine.recommendedDoseId}
                  </p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Schedule Appointment
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="wishlist" className="space-y-4">
            {userData.wishlist.map((vaccine, index) => (
              <Card
                key={vaccine.id}
                ref={(el) => {
                  cardsRef.current[index + 30] = el;
                }}
                className="bg-blue-900/40 border-blue-500/30"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-blue-100">
                      {vaccine.name}
                    </CardTitle>
                    <Heart className="w-5 h-5 text-blue-400 fill-blue-400" />
                  </div>
                  <CardDescription className="text-blue-300">
                    {vaccine.dose}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-blue-300">
                    <Bell className="w-4 h-4 inline mr-2 text-blue-400" />
                    Notifications enabled
                  </p>
                  <Button disabled className="w-full bg-blue-700 text-blue-300">
                    Not Available Yet
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
