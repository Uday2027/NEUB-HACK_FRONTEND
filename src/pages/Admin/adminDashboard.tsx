// app/admin/dashboard/page.tsx

"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Package,
  Activity,
  MapPin,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DemographicsVisualization from "./DemographicsVisualization";
import VaccineLotManagement from "./VaccineLotManagement";
import CenterMovementML from "./CenterMovementML";
import AnomalyDetection from "./AnomalyDetection";
import DemandMapVisualization from "./DemandMapVisualization";

interface MetricCard {
  title: string;
  value: string;
  change: number;
  trend: "up" | "down";
  icon: React.ReactNode;
  color: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const metrics: MetricCard[] = [
    {
      title: "Total Vaccinated",
      value: "2.5M",
      change: 12.5,
      trend: "up",
      icon: <Users className="h-5 w-5" />,
      color: "text-green-500",
    },
    {
      title: "Pending Vaccinations",
      value: "450K",
      change: -5.2,
      trend: "down",
      icon: <Activity className="h-5 w-5" />,
      color: "text-yellow-500",
    },
    {
      title: "Active Centers",
      value: "247",
      change: 3.1,
      trend: "up",
      icon: <MapPin className="h-5 w-5" />,
      color: "text-primary",
    },
    {
      title: "Vaccine Stock",
      value: "1.2M",
      change: -8.3,
      trend: "down",
      icon: <Package className="h-5 w-5" />,
      color: "text-destructive",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card/80 backdrop-blur-md border-b border-primary/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Health Admin Dashboard
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                National Vaccination Management System
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Export Reports
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Zap className="h-4 w-4 mr-2" />
                Generate Insights
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, idx) => (
            <Card
              key={idx}
              className="bg-gradient-to-br from-card to-primary/5 border-primary/20 hover:border-primary/40 transition-all shadow-md hover:shadow-lg"
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.title}
                  </CardTitle>
                  <div
                    className={`p-2 bg-primary/10 rounded-lg ${metric.color}`}
                  >
                    {metric.icon}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-foreground">
                      {metric.value}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      {metric.trend === "up" ? (
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-red-500" />
                      )}
                      <span
                        className={`text-sm font-semibold ${
                          metric.trend === "up"
                            ? "text-green-500"
                            : "text-red-500"
                        }`}
                      >
                        {metric.change}%
                      </span>
                      <span className="text-xs text-muted-foreground">
                        vs last month
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="bg-card border border-primary/20 p-1 rounded-lg">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="demographics"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Demographics
            </TabsTrigger>
            <TabsTrigger
              value="distribution"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Distribution
            </TabsTrigger>
            <TabsTrigger
              value="ml-insights"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              ML Insights
            </TabsTrigger>
            <TabsTrigger
              value="anomalies"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Anomalies
            </TabsTrigger>
            <TabsTrigger
              value="demand"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Demand Map
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <DemographicsVisualization />
          </TabsContent>

          <TabsContent value="demographics">
            <DemographicsVisualization showDetailed />
          </TabsContent>

          <TabsContent value="distribution">
            <VaccineLotManagement />
          </TabsContent>

          <TabsContent value="ml-insights">
            <CenterMovementML />
          </TabsContent>

          <TabsContent value="anomalies">
            <AnomalyDetection />
          </TabsContent>

          <TabsContent value="demand">
            <DemandMapVisualization />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
