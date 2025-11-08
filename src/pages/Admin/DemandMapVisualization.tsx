// components/admin/DemandMapVisualization.tsx

"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  TrendingUp,
  TrendingDown,
  Users,
  Package,
  Activity,
  AlertCircle,
} from "lucide-react";

interface CenterDemand {
  id: string;
  name: string;
  location: string;
  demand: "critical" | "high" | "moderate" | "low";
  demandScore: number;
  currentStock: number;
  capacity: number;
  dailyDemand: number;
  daysRemaining: number;
  vaccines: {
    name: string;
    demand: number;
    stock: number;
  }[];
  coordinates: { x: number; y: number };
}

export default function DemandMapVisualization() {
  const [selectedCenter, setSelectedCenter] = useState<CenterDemand | null>(
    null
  );

  const centers: CenterDemand[] = [
    {
      id: "1",
      name: "City Medical Center",
      location: "Dhaka - Gulshan",
      demand: "high",
      demandScore: 85,
      currentStock: 2500,
      capacity: 5000,
      dailyDemand: 150,
      daysRemaining: 16,
      vaccines: [
        { name: "COVID-19 Pfizer", demand: 95, stock: 800 },
        { name: "Influenza", demand: 75, stock: 1200 },
        { name: "Hepatitis B", demand: 60, stock: 500 },
      ],
      coordinates: { x: 30, y: 40 },
    },
    {
      id: "2",
      name: "Community Health Clinic",
      location: "Dhaka - Mirpur",
      demand: "critical",
      demandScore: 95,
      currentStock: 500,
      capacity: 3000,
      dailyDemand: 200,
      daysRemaining: 2,
      vaccines: [
        { name: "COVID-19 Pfizer", demand: 98, stock: 200 },
        { name: "Influenza", demand: 90, stock: 200 },
        { name: "Typhoid", demand: 85, stock: 100 },
      ],
      coordinates: { x: 25, y: 55 },
    },
    {
      id: "3",
      name: "Regional Hospital",
      location: "Chittagong",
      demand: "moderate",
      demandScore: 65,
      currentStock: 4000,
      capacity: 6000,
      dailyDemand: 120,
      daysRemaining: 33,
      vaccines: [
        { name: "COVID-19 Moderna", demand: 70, stock: 2000 },
        { name: "Influenza", demand: 65, stock: 1500 },
        { name: "Hepatitis B", demand: 55, stock: 500 },
      ],
      coordinates: { x: 70, y: 60 },
    },
    {
      id: "4",
      name: "Downtown Pharmacy",
      location: "Dhaka - Dhanmondi",
      demand: "high",
      demandScore: 80,
      currentStock: 1200,
      capacity: 2000,
      dailyDemand: 80,
      daysRemaining: 15,
      vaccines: [
        { name: "Influenza", demand: 85, stock: 800 },
        { name: "Typhoid", demand: 75, stock: 400 },
      ],
      coordinates: { x: 35, y: 45 },
    },
    {
      id: "5",
      name: "District Health Center",
      location: "Rajshahi",
      demand: "low",
      demandScore: 45,
      currentStock: 3500,
      capacity: 4000,
      dailyDemand: 60,
      daysRemaining: 58,
      vaccines: [
        { name: "COVID-19 Pfizer", demand: 50, stock: 1500 },
        { name: "Hepatitis B", demand: 40, stock: 2000 },
      ],
      coordinates: { x: 20, y: 25 },
    },
    {
      id: "6",
      name: "Rural Health Post",
      location: "Sylhet",
      demand: "moderate",
      demandScore: 70,
      currentStock: 1800,
      capacity: 3000,
      dailyDemand: 90,
      daysRemaining: 20,
      vaccines: [
        { name: "COVID-19 Moderna", demand: 75, stock: 1000 },
        { name: "Influenza", demand: 65, stock: 800 },
      ],
      coordinates: { x: 80, y: 30 },
    },
  ];

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case "critical":
        return "bg-red-500";
      case "high":
        return "bg-orange-500";
      case "moderate":
        return "bg-yellow-500";
      case "low":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getDemandBadge = (demand: string) => {
    switch (demand) {
      case "critical":
        return (
          <Badge className="bg-red-500/20 text-red-700 border-red-500/50">
            <AlertCircle className="h-3 w-3 mr-1" />
            CRITICAL
          </Badge>
        );
      case "high":
        return (
          <Badge className="bg-orange-500/20 text-orange-700 border-orange-500/50">
            <TrendingUp className="h-3 w-3 mr-1" />
            HIGH
          </Badge>
        );
      case "moderate":
        return (
          <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/50">
            <Activity className="h-3 w-3 mr-1" />
            MODERATE
          </Badge>
        );
      case "low":
        return (
          <Badge className="bg-green-500/20 text-green-700 border-green-500/50">
            <TrendingDown className="h-3 w-3 mr-1" />
            LOW
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-red-500/10 border-red-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Critical
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">
              {centers.filter((c) => c.demand === "critical").length}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-orange-500/10 border-orange-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              High
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">
              {centers.filter((c) => c.demand === "high").length}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-yellow-500/10 border-yellow-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Moderate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">
              {centers.filter((c) => c.demand === "moderate").length}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-green-500/10 border-green-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Low</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">
              {centers.filter((c) => c.demand === "low").length}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Interactive Map */}
        <Card className="lg:col-span-2 bg-card border-primary/20">
          <CardHeader className="border-b border-primary/10">
            <CardTitle className="text-primary flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Bangladesh Demand Heat Map
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="relative w-full h-96 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-lg border border-primary/20 overflow-hidden">
              {/* Background Map Grid */}
              <svg className="absolute inset-0 w-full h-full">
                <defs>
                  <pattern
                    id="grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.5"
                      className="text-primary/10"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              {/* Center Markers */}
              {centers.map((center) => (
                <div
                  key={center.id}
                  className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group"
                  style={{
                    left: `${center.coordinates.x}%`,
                    top: `${center.coordinates.y}%`,
                  }}
                  onClick={() => setSelectedCenter(center)}
                >
                  {/* Pulse Animation */}
                  <div
                    className={`absolute inset-0 ${getDemandColor(
                      center.demand
                    )} rounded-full animate-ping opacity-75`}
                    style={{ width: "24px", height: "24px" }}
                  />

                  {/* Main Marker */}
                  <div
                    className={`relative ${getDemandColor(
                      center.demand
                    )} rounded-full border-2 border-white shadow-lg group-hover:scale-125 transition-transform`}
                    style={{ width: "16px", height: "16px" }}
                  />

                  {/* Tooltip */}
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-card border border-primary/20 rounded-lg shadow-xl p-2 whitespace-nowrap">
                      <p className="text-xs font-semibold text-foreground">
                        {center.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Score: {center.demandScore}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-4 mt-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-muted-foreground">Critical</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-muted-foreground">High</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="text-muted-foreground">Moderate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-muted-foreground">Low</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Center Details */}
        <Card className="bg-card border-primary/20">
          <CardHeader className="border-b border-primary/10">
            <CardTitle className="text-primary">
              {selectedCenter ? "Center Details" : "Select a Center"}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {selectedCenter ? (
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-lg text-foreground">
                    {selectedCenter.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedCenter.location}
                  </p>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Demand Level
                  </span>
                  {getDemandBadge(selectedCenter.demand)}
                </div>

                <div className="p-3 bg-secondary/10 rounded-lg border border-primary/20">
                  <p className="text-xs text-muted-foreground mb-1">
                    Demand Score
                  </p>
                  <div className="flex items-end gap-2">
                    <p className="text-2xl font-bold text-foreground">
                      {selectedCenter.demandScore}%
                    </p>
                    <div className="flex-1">
                      <div className="h-2 bg-secondary/30 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getDemandColor(
                            selectedCenter.demand
                          )}`}
                          style={{ width: `${selectedCenter.demandScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      <Package className="h-3 w-3 inline mr-1" />
                      Stock
                    </p>
                    <p className="text-lg font-bold text-foreground">
                      {selectedCenter.currentStock}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      / {selectedCenter.capacity}
                    </p>
                  </div>
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      <Users className="h-3 w-3 inline mr-1" />
                      Daily Demand
                    </p>
                    <p className="text-lg font-bold text-foreground">
                      {selectedCenter.dailyDemand}
                    </p>
                    <p className="text-xs text-muted-foreground">units/day</p>
                  </div>
                </div>

                <div
                  className={`p-3 rounded-lg border ${
                    selectedCenter.daysRemaining < 7
                      ? "bg-red-500/10 border-red-500/20"
                      : selectedCenter.daysRemaining < 14
                      ? "bg-yellow-500/10 border-yellow-500/20"
                      : "bg-green-500/10 border-green-500/20"
                  }`}
                >
                  <p className="text-xs text-muted-foreground mb-1">
                    Days of Stock Remaining
                  </p>
                  <p
                    className={`text-2xl font-bold ${
                      selectedCenter.daysRemaining < 7
                        ? "text-red-600"
                        : selectedCenter.daysRemaining < 14
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {selectedCenter.daysRemaining} days
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">
                    Vaccine Breakdown
                  </p>
                  <div className="space-y-2">
                    {selectedCenter.vaccines.map((vaccine, idx) => (
                      <div
                        key={idx}
                        className="p-2 bg-secondary/10 rounded border border-primary/20"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-xs font-semibold text-foreground">
                            {vaccine.name}
                          </p>
                          <Badge
                            className={`text-xs ${
                              vaccine.demand > 80
                                ? "bg-red-500/20 text-red-700"
                                : vaccine.demand > 60
                                ? "bg-yellow-500/20 text-yellow-700"
                                : "bg-green-500/20 text-green-700"
                            }`}
                          >
                            {vaccine.demand}%
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-secondary/30 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                vaccine.demand > 80
                                  ? "bg-red-500"
                                  : vaccine.demand > 60
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                              }`}
                              style={{ width: `${vaccine.demand}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {vaccine.stock}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Package className="h-4 w-4 mr-2" />
                  Send Vaccine Lot
                </Button>
              </div>
            ) : (
              <div className="text-center py-12">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-sm text-muted-foreground">
                  Click on a center marker to view details
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Centers List */}
      <Card className="bg-card border-primary/20">
        <CardHeader className="border-b border-primary/10">
          <CardTitle className="text-primary">
            All Centers - Demand Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-2">
            {centers
              .sort((a, b) => b.demandScore - a.demandScore)
              .map((center) => (
                <div
                  key={center.id}
                  onClick={() => setSelectedCenter(center)}
                  className={`p-4 bg-secondary/10 border border-primary/20 rounded-lg cursor-pointer hover:border-primary/40 transition-all ${
                    selectedCenter?.id === center.id
                      ? "ring-2 ring-primary"
                      : ""
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-foreground">
                          {center.name}
                        </p>
                        {getDemandBadge(center.demand)}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {center.location}
                      </p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">
                          Demand Score
                        </p>
                        <p className="text-lg font-bold text-foreground">
                          {center.demandScore}%
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Stock</p>
                        <p className="text-lg font-bold text-foreground">
                          {center.currentStock}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">
                          Days Left
                        </p>
                        <p
                          className={`text-lg font-bold ${
                            center.daysRemaining < 7
                              ? "text-red-600"
                              : center.daysRemaining < 14
                              ? "text-yellow-600"
                              : "text-green-600"
                          }`}
                        >
                          {center.daysRemaining}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 h-2 bg-secondary/30 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getDemandColor(center.demand)}`}
                      style={{ width: `${center.demandScore}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
