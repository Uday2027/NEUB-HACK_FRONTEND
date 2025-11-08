import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Package,
  Clock,
  TrendingUp,
  Bell,
  AlertTriangle,
  Plus,
  Users,
  Database,
  Truck,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
} from "lucide-react";
import { gsap } from "gsap";

interface VaccineStock {
  id: string;
  name: string;
  stock: number;
  capacity: number;
  expiredCount: number;
  damagedCount: number;
  lastUpdated: string;
  batchNumber: string;
}

interface Metrics {
  todayAppointments: number;
  completedToday: number;
  totalCapacity: number;
  averageWaitTime: number;
}

export default function CenterDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [metrics] = useState<Metrics>({
    todayAppointments: 24,
    completedToday: 18,
    totalCapacity: 100,
    averageWaitTime: 12,
  });

  const [vaccineStocks] = useState<VaccineStock[]>([
    {
      id: "1",
      name: "COVID-19 Pfizer",
      stock: 450,
      capacity: 500,
      expiredCount: 5,
      damagedCount: 2,
      lastUpdated: "2025-01-07 14:30",
      batchNumber: "PFIZER-2024-Q4-001",
    },
    {
      id: "2",
      name: "COVID-19 Moderna",
      stock: 320,
      capacity: 400,
      expiredCount: 8,
      damagedCount: 3,
      lastUpdated: "2025-01-07 14:30",
      batchNumber: "MODERNA-2024-Q4-002",
    },
    {
      id: "3",
      name: "Influenza",
      stock: 200,
      capacity: 300,
      expiredCount: 12,
      damagedCount: 1,
      lastUpdated: "2025-01-07 14:30",
      batchNumber: "FLU-2024-Q4-003",
    },
    {
      id: "4",
      name: "Hepatitis B",
      stock: 150,
      capacity: 200,
      expiredCount: 3,
      damagedCount: 0,
      lastUpdated: "2025-01-07 14:30",
      batchNumber: "HEP-B-2024-Q4-004",
    },
  ]);

  const metricsRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(metricsRef.current?.querySelectorAll(".metric-card"), {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  const getStockStatus = (stock: number, capacity: number) => {
    const percentage = (stock / capacity) * 100;
    if (percentage <= 20) return { color: "bg-destructive", label: "Critical" };
    if (percentage <= 50) return { color: "bg-yellow-500", label: "Low" };
    if (percentage <= 80) return { color: "bg-blue-500", label: "Moderate" };
    return { color: "bg-green-500", label: "Optimal" };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-primary/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Vaccination Center Dashboard
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                City Medical Center • Administrator View
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10"
              >
                <Bell className="h-4 w-4" />
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Plus className="h-4 w-4 mr-2" />
                New Task
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Key Metrics */}
        <div
          ref={metricsRef}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <Card className="metric-card bg-gradient-to-br from-card to-primary/10 border-primary/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Today's Appointments</span>
                <Calendar className="h-4 w-4 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-foreground">
                  {metrics.completedToday}/{metrics.todayAppointments}
                </p>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <ArrowUpRight className="h-3 w-3" />
                  +12% vs yesterday
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="metric-card bg-gradient-to-br from-card to-primary/10 border-primary/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Total Capacity</span>
                <Users className="h-4 w-4 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-foreground">
                  {metrics.totalCapacity}
                </p>
                <div className="w-full bg-secondary/30 rounded-full h-2">
                  <div
                    className="bg-primary rounded-full h-2"
                    style={{
                      width: `${
                        (metrics.completedToday / metrics.todayAppointments) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="metric-card bg-gradient-to-br from-card to-primary/10 border-primary/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Avg Wait Time</span>
                <Clock className="h-4 w-4 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-foreground">
                  {metrics.averageWaitTime}m
                </p>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <ArrowDownRight className="h-3 w-3" />
                  -5 min vs avg
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="metric-card bg-gradient-to-br from-card to-primary/10 border-primary/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>System Status</span>
                <Zap className="h-4 w-4 text-green-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-foreground">
                  Operational
                </p>
                <Badge className="bg-green-500/20 text-green-700 border-green-500/50">
                  All Systems Normal
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Navigation */}
        <div className="flex gap-2 border-b border-primary/10">
          {[
            { id: "overview", label: "Stock Overview", icon: Package },
            { id: "records", label: "Vaccination Records", icon: Database },
            { id: "appointments", label: "Appointments", icon: Clock },
            { id: "demand", label: "Demand Analysis", icon: TrendingUp },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Stock Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {vaccineStocks.map((vaccine) => {
                const status = getStockStatus(vaccine.stock, vaccine.capacity);
                const percentage = (vaccine.stock / vaccine.capacity) * 100;

                return (
                  <Card
                    key={vaccine.id}
                    className="bg-card border-primary/20 hover:border-primary/40 transition-all"
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-primary">
                            {vaccine.name}
                          </CardTitle>
                          <p className="text-xs text-muted-foreground mt-1">
                            {vaccine.batchNumber}
                          </p>
                        </div>
                        <Badge
                          className={`${status.color}/20 border-${status.color}/50`}
                        >
                          {status.label}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Stock Bar */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-semibold text-foreground">
                            Stock Level
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {vaccine.stock}/{vaccine.capacity}
                          </span>
                        </div>
                        <div className="w-full bg-secondary/30 rounded-full h-3 overflow-hidden">
                          <div
                            className={`${status.color} h-3 transition-all`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>

                      {/* Issues */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                          <p className="text-xs text-muted-foreground mb-1">
                            Expired
                          </p>
                          <p className="text-xl font-bold text-destructive">
                            {vaccine.expiredCount}
                          </p>
                        </div>
                        <div className="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                          <p className="text-xs text-muted-foreground mb-1">
                            Damaged
                          </p>
                          <p className="text-xl font-bold text-yellow-600">
                            {vaccine.damagedCount}
                          </p>
                        </div>
                      </div>

                      {/* Last Updated */}
                      <p className="text-xs text-muted-foreground border-t border-primary/10 pt-3">
                        Last updated: {vaccine.lastUpdated}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="grid md:grid-cols-3 gap-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6">
                <Plus className="h-4 w-4 mr-2" />
                Report Damaged/Expired
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6">
                <Truck className="h-4 w-4 mr-2" />
                Receive Vaccine Lot
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Request Vaccines
              </Button>
            </div>
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === "appointments" && (
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">
                Hourly Appointment Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { hour: "9:00 AM", appointments: 8, completed: 7 },
                  { hour: "10:00 AM", appointments: 12, completed: 11 },
                  { hour: "11:00 AM", appointments: 10, completed: 9 },
                  { hour: "2:00 PM", appointments: 15, completed: 12 },
                  { hour: "3:00 PM", appointments: 9, completed: 8 },
                ].map((slot, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold text-foreground">
                        {slot.hour}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {slot.completed}/{slot.appointments} completed
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {Array.from({ length: slot.appointments }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${
                            i < slot.completed ? "bg-green-500" : "bg-secondary"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

const Calendar = ({ className }: { className?: string }) => (
  <Activity className={className} />
);
