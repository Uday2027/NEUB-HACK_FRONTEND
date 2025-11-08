import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Heart,
  BarChart3,
  PieChart,
  Calendar,
} from "lucide-react";

interface DemandMetric {
  vaccine: string;
  appointments: number;
  wishlist: number;
  trend: "up" | "down";
  trendValue: number;
}

export default function DemandAnalysis() {
  const [demandData] = useState<DemandMetric[]>([
    {
      vaccine: "COVID-19 Pfizer",
      appointments: 150,
      wishlist: 45,
      trend: "up",
      trendValue: 12,
    },
    {
      vaccine: "COVID-19 Moderna",
      appointments: 89,
      wishlist: 32,
      trend: "down",
      trendValue: -5,
    },
    {
      vaccine: "Influenza",
      appointments: 120,
      wishlist: 67,
      trend: "up",
      trendValue: 8,
    },
    {
      vaccine: "Hepatitis B",
      appointments: 45,
      wishlist: 23,
      trend: "down",
      trendValue: -3,
    },
  ]);

  const totalDemand = demandData.reduce(
    (sum, d) => sum + d.appointments + d.wishlist,
    0
  );
  const highestDemand = demandData.reduce((prev, current) =>
    prev.appointments + prev.wishlist > current.appointments + current.wishlist
      ? prev
      : current
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Vaccine Demand Analysis
          </h1>
          <p className="text-muted-foreground">
            Analyze vaccine demand based on appointments and wishlists
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-card to-primary/10 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Total Demand</span>
                <Users className="h-4 w-4 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">
                {totalDemand}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Appointments + Wishlists
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-card to-primary/10 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Highest Demand</span>
                <TrendingUp className="h-4 w-4 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-bold text-foreground">
                {highestDemand.vaccine}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {highestDemand.appointments + highestDemand.wishlist} total
                requests
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-card to-primary/10 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Market Trend</span>
                <BarChart3 className="h-4 w-4 text-green-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-500">+8.5%</p>
              <p className="text-xs text-muted-foreground mt-1">
                Week-over-week growth
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Demand Table */}
        <Card className="bg-card border-primary/20">
          <CardHeader className="border-b border-primary/10">
            <CardTitle className="text-primary flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Demand by Vaccine
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {demandData.map((item, idx) => {
                const totalItem = item.appointments + item.wishlist;
                const appointmentPercent =
                  (item.appointments / totalItem) * 100;

                return (
                  <div
                    key={idx}
                    className="p-4 bg-secondary/10 border border-primary/20 rounded-lg"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold text-foreground">
                          {item.vaccine}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {item.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-yellow-500" />
                        )}
                        <span
                          className={
                            item.trend === "up"
                              ? "text-sm text-green-600"
                              : "text-sm text-yellow-600"
                          }
                        >
                          {item.trend === "up" ? "+" : ""}
                          {item.trendValue}%
                        </span>
                      </div>
                    </div>

                    {/* Stacked Bar */}
                    <div className="mb-3">
                      <div className="flex gap-1 h-8 bg-secondary/30 rounded-lg overflow-hidden">
                        <div
                          className="bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground"
                          style={{ width: `${appointmentPercent}%` }}
                        >
                          {item.appointments > 20 && `${item.appointments}`}
                        </div>
                        <div
                          className="bg-accent flex items-center justify-center text-xs font-bold text-accent-foreground"
                          style={{
                            width: `${100 - appointmentPercent}%`,
                          }}
                        >
                          {item.wishlist > 10 && item.wishlist}
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                          <Calendar className="h-3 w-3" />
                          Appointments
                        </p>
                        <p className="text-foreground font-semibold">
                          {item.appointments}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                          <Heart className="h-3 w-3" />
                          Wishlist
                        </p>
                        <p className="text-foreground font-semibold">
                          {item.wishlist}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Total Demand
                        </p>
                        <p className="text-foreground font-semibold">
                          {totalItem}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Pie Chart Distribution */}
        <Card className="bg-card border-primary/20">
          <CardHeader className="border-b border-primary/10">
            <CardTitle className="text-primary flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Demand Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Legend */}
              <div className="space-y-3">
                {demandData.map((item, idx) => {
                  const totalItem = item.appointments + item.wishlist;
                  const percent = ((totalItem / totalDemand) * 100).toFixed(1);

                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{
                            backgroundColor: [
                              "rgb(59, 130, 246)",
                              "rgb(139, 92, 246)",
                              "rgb(34, 197, 94)",
                              "rgb(239, 68, 68)",
                            ][idx],
                          }}
                        />
                        <p className="text-sm text-foreground">
                          {item.vaccine}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-primary">
                        {percent}%
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Circular Chart Representation */}
              <div className="flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border-8 border-primary/20 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">
                      Total Demand
                    </p>
                    <p className="text-3xl font-bold text-primary">
                      {totalDemand}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      requests this month
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
