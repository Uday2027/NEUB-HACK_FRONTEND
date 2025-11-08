// components/admin/DemographicsVisualization.tsx

"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, TrendingUp, MapPin } from "lucide-react";

interface DemographicData {
  category: string;
  vaccinated: number;
  unvaccinated: number;
  total: number;
  percentage: number;
}

interface DemographicsVisualizationProps {
  showDetailed?: boolean;
}

export default function DemographicsVisualization({
  showDetailed = false,
}: DemographicsVisualizationProps) {
  const ageData: DemographicData[] = [
    {
      category: "0-5 years",
      vaccinated: 450000,
      unvaccinated: 50000,
      total: 500000,
      percentage: 90,
    },
    {
      category: "6-17 years",
      vaccinated: 800000,
      unvaccinated: 120000,
      total: 920000,
      percentage: 87,
    },
    {
      category: "18-45 years",
      vaccinated: 1200000,
      unvaccinated: 200000,
      total: 1400000,
      percentage: 86,
    },
    {
      category: "46-60 years",
      vaccinated: 400000,
      unvaccinated: 80000,
      total: 480000,
      percentage: 83,
    },
    {
      category: "60+ years",
      vaccinated: 250000,
      unvaccinated: 50000,
      total: 300000,
      percentage: 83,
    },
  ];

  const genderData: DemographicData[] = [
    {
      category: "Male",
      vaccinated: 1500000,
      unvaccinated: 250000,
      total: 1750000,
      percentage: 86,
    },
    {
      category: "Female",
      vaccinated: 1400000,
      unvaccinated: 200000,
      total: 1600000,
      percentage: 88,
    },
    {
      category: "Other",
      vaccinated: 100000,
      unvaccinated: 50000,
      total: 150000,
      percentage: 67,
    },
  ];

  const areaData: DemographicData[] = [
    {
      category: "Dhaka",
      vaccinated: 800000,
      unvaccinated: 120000,
      total: 920000,
      percentage: 87,
    },
    {
      category: "Chittagong",
      vaccinated: 650000,
      unvaccinated: 100000,
      total: 750000,
      percentage: 87,
    },
    {
      category: "Rajshahi",
      vaccinated: 450000,
      unvaccinated: 80000,
      total: 530000,
      percentage: 85,
    },
    {
      category: "Khulna",
      vaccinated: 380000,
      unvaccinated: 70000,
      total: 450000,
      percentage: 84,
    },
    {
      category: "Sylhet",
      vaccinated: 320000,
      unvaccinated: 60000,
      total: 380000,
      percentage: 84,
    },
    {
      category: "Barisal",
      vaccinated: 280000,
      unvaccinated: 50000,
      total: 330000,
      percentage: 85,
    },
    {
      category: "Rangpur",
      vaccinated: 320000,
      unvaccinated: 60000,
      total: 380000,
      percentage: 84,
    },
    {
      category: "Mymensingh",
      vaccinated: 300000,
      unvaccinated: 60000,
      total: 360000,
      percentage: 83,
    },
  ];

  const renderDemographicChart = (
    title: string,
    data: DemographicData[],
    icon: React.ReactNode
  ) => (
    <Card className="bg-card border-primary/20">
      <CardHeader className="border-b border-primary/10">
        <CardTitle className="text-primary flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {data.map((item, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-foreground">
                  {item.category}
                </span>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-500/20 text-green-700 border-green-500/50">
                    {item.percentage}% Vaccinated
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {item.vaccinated.toLocaleString()} /{" "}
                    {item.total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative h-8 bg-secondary/20 rounded-lg overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-500 to-green-400 flex items-center justify-end pr-2"
                  style={{ width: `${item.percentage}%` }}
                >
                  <span className="text-xs font-bold text-white">
                    {item.vaccinated.toLocaleString()}
                  </span>
                </div>
                <div
                  className="absolute right-0 top-0 h-full bg-gradient-to-r from-red-500 to-red-400 flex items-center justify-start pl-2"
                  style={{ width: `${100 - item.percentage}%` }}
                >
                  <span className="text-xs font-bold text-white">
                    {item.unvaccinated.toLocaleString()}
                  </span>
                </div>
              </div>

              {showDetailed && (
                <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                  <div className="p-2 bg-green-500/10 rounded border border-green-500/20">
                    <p className="text-muted-foreground">Vaccinated</p>
                    <p className="font-bold text-green-700">
                      {item.vaccinated.toLocaleString()}
                    </p>
                  </div>
                  <div className="p-2 bg-red-500/10 rounded border border-red-500/20">
                    <p className="text-muted-foreground">Unvaccinated</p>
                    <p className="font-bold text-red-700">
                      {item.unvaccinated.toLocaleString()}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Total Vaccinated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">3,000,000</p>
            <p className="text-xs text-muted-foreground mt-1">
              85.7% of population
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Total Unvaccinated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">500,000</p>
            <p className="text-xs text-muted-foreground mt-1">
              14.3% of population
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Coverage Goal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">95%</p>
            <p className="text-xs text-muted-foreground mt-1">Target by 2026</p>
          </CardContent>
        </Card>
      </div>

      {/* Demographic Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {renderDemographicChart(
          "Age-Based Distribution",
          ageData,
          <Users className="h-5 w-5" />
        )}
        {renderDemographicChart(
          "Gender-Based Distribution",
          genderData,
          <TrendingUp className="h-5 w-5" />
        )}
      </div>

      {/* Area-Based Distribution */}
      <div className="grid grid-cols-1 gap-6">
        {renderDemographicChart(
          "Area-Based Distribution (Divisions)",
          areaData,
          <MapPin className="h-5 w-5" />
        )}
      </div>
    </div>
  );
}
