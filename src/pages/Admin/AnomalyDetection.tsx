// components/admin/AnomalyDetection.tsx

"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertTriangle,
  Activity,
  TrendingDown,
  Clock,
  Package,
  ShieldAlert,
  CheckCircle2,
  X,
} from "lucide-react";

interface Anomaly {
  id: string;
  type: "stock" | "demand" | "wastage" | "reporting" | "system";
  severity: "critical" | "high" | "medium" | "low";
  center: string;
  title: string;
  description: string;
  detectedAt: string;
  metric: {
    label: string;
    value: string;
    expected: string;
    deviation: string;
  };
  status: "new" | "investigating" | "resolved";
  actions: string[];
}

export default function AnomalyDetection() {
  const [anomalies, setAnomalies] = useState<Anomaly[]>([
    {
      id: "ANO-001",
      type: "stock",
      severity: "critical",
      center: "Community Health Clinic",
      title: "Critical Stock Depletion",
      description:
        "COVID-19 Pfizer vaccine stock dropped by 85% in 48 hours without corresponding vaccination records",
      detectedAt: "2025-01-07 08:45",
      metric: {
        label: "Stock Level",
        value: "15%",
        expected: "60-80%",
        deviation: "-65%",
      },
      status: "new",
      actions: [
        "Verify physical stock count",
        "Check vaccination records",
        "Investigate potential theft or damage",
      ],
    },
    {
      id: "ANO-002",
      type: "demand",
      severity: "high",
      center: "Regional Hospital",
      title: "Unusual Demand Spike",
      description:
        "Influenza vaccine demand increased 300% above seasonal average without outbreak reports",
      detectedAt: "2025-01-07 10:20",
      metric: {
        label: "Daily Demand",
        value: "450 units/day",
        expected: "120-150 units/day",
        deviation: "+300%",
      },
      status: "investigating",
      actions: [
        "Contact center administrator",
        "Verify appointment bookings",
        "Check for data entry errors",
      ],
    },
    {
      id: "ANO-003",
      type: "wastage",
      severity: "high",
      center: "City Medical Center",
      title: "Elevated Wastage Rate",
      description:
        "Hepatitis B vaccine wastage rate exceeds acceptable threshold (>5%)",
      detectedAt: "2025-01-07 12:15",
      metric: {
        label: "Wastage Rate",
        value: "12%",
        expected: "<5%",
        deviation: "+7%",
      },
      status: "new",
      actions: [
        "Review cold chain compliance",
        "Inspect storage facilities",
        "Train staff on handling procedures",
      ],
    },
    {
      id: "ANO-004",
      type: "reporting",
      severity: "medium",
      center: "Downtown Pharmacy",
      title: "Delayed Reporting",
      description:
        "Vaccination records not submitted for 72 hours, violating reporting requirements",
      detectedAt: "2025-01-07 14:30",
      metric: {
        label: "Reporting Delay",
        value: "72 hours",
        expected: "<24 hours",
        deviation: "+48 hours",
      },
      status: "investigating",
      actions: [
        "Contact center IT support",
        "Check system connectivity",
        "Review manual record submission",
      ],
    },
    {
      id: "ANO-005",
      type: "system",
      severity: "low",
      center: "District Health Center",
      title: "Irregular Access Pattern",
      description:
        "System access detected during non-operational hours (2 AM - 5 AM)",
      detectedAt: "2025-01-07 03:20",
      metric: {
        label: "Access Time",
        value: "02:30 AM",
        expected: "9 AM - 5 PM",
        deviation: "Off-hours",
      },
      status: "resolved",
      actions: [
        "Verified as authorized maintenance",
        "Updated security logs",
        "No further action required",
      ],
    },
  ]);

  const handleUpdateStatus = (id: string, status: Anomaly["status"]) => {
    setAnomalies((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  const handleDismiss = (id: string) => {
    setAnomalies((prev) => prev.filter((a) => a.id !== id));
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <ShieldAlert className="h-5 w-5 text-red-500" />;
      case "high":
        return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      case "medium":
        return <Activity className="h-5 w-5 text-yellow-500" />;
      case "low":
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertTriangle className="h-5 w-5" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return (
          <Badge className="bg-red-500/20 text-red-700 border-red-500/50">
            CRITICAL
          </Badge>
        );
      case "high":
        return (
          <Badge className="bg-orange-500/20 text-orange-700 border-orange-500/50">
            HIGH
          </Badge>
        );
      case "medium":
        return (
          <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/50">
            MEDIUM
          </Badge>
        );
      case "low":
        return (
          <Badge className="bg-blue-500/20 text-blue-700 border-blue-500/50">
            LOW
          </Badge>
        );
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return (
          <Badge className="bg-destructive/20 text-destructive border-destructive/50">
            NEW
          </Badge>
        );
      case "investigating":
        return (
          <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/50">
            INVESTIGATING
          </Badge>
        );
      case "resolved":
        return (
          <Badge className="bg-green-500/20 text-green-700 border-green-500/50">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            RESOLVED
          </Badge>
        );
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "stock":
        return <Package className="h-4 w-4" />;
      case "demand":
        return <TrendingDown className="h-4 w-4" />;
      case "wastage":
        return <AlertTriangle className="h-4 w-4" />;
      case "reporting":
        return <Clock className="h-4 w-4" />;
      case "system":
        return <Activity className="h-4 w-4" />;
      default:
        return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const criticalCount = anomalies.filter(
    (a) => a.severity === "critical"
  ).length;
  const newCount = anomalies.filter((a) => a.status === "new").length;
  const resolvedCount = anomalies.filter((a) => a.status === "resolved").length;

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      {criticalCount > 0 && (
        <Alert className="bg-destructive/10 border-destructive/30">
          <ShieldAlert className="h-5 w-5 text-destructive" />
          <AlertDescription className="text-destructive font-semibold">
            {criticalCount} Critical Anomal{criticalCount > 1 ? "ies" : "y"}{" "}
            Require Immediate Attention
          </AlertDescription>
        </Alert>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Total Anomalies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">
              {anomalies.length}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-red-500/10 border-red-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Critical
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">{criticalCount}</p>
          </CardContent>
        </Card>

        <Card className="bg-yellow-500/10 border-yellow-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">New</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">{newCount}</p>
          </CardContent>
        </Card>

        <Card className="bg-green-500/10 border-green-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Resolved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{resolvedCount}</p>
          </CardContent>
        </Card>
      </div>

      {/* Anomalies List */}
      <div className="space-y-4">
        {anomalies.map((anomaly) => (
          <Card
            key={anomaly.id}
            className={`border-primary/20 ${
              anomaly.severity === "critical"
                ? "border-l-4 border-l-red-500"
                : anomaly.severity === "high"
                ? "border-l-4 border-l-orange-500"
                : ""
            }`}
          >
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                      {getSeverityIcon(anomaly.severity)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-foreground text-lg">
                          {anomaly.title}
                        </p>
                        {getTypeIcon(anomaly.type)}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {anomaly.center}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Detected: {anomaly.detectedAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {getSeverityBadge(anomaly.severity)}
                    {getStatusBadge(anomaly.status)}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-foreground pl-13">
                  {anomaly.description}
                </p>

                {/* Metrics */}
                <div className="grid md:grid-cols-4 gap-3 p-4 bg-secondary/10 rounded-lg border border-primary/20">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase mb-1">
                      Metric
                    </p>
                    <p className="font-semibold text-foreground">
                      {anomaly.metric.label}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase mb-1">
                      Current Value
                    </p>
                    <p className="font-semibold text-destructive">
                      {anomaly.metric.value}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase mb-1">
                      Expected Range
                    </p>
                    <p className="font-semibold text-foreground">
                      {anomaly.metric.expected}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase mb-1">
                      Deviation
                    </p>
                    <p className="font-semibold text-orange-600">
                      {anomaly.metric.deviation}
                    </p>
                  </div>
                </div>

                {/* Recommended Actions */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">
                    Recommended Actions:
                  </p>
                  <ul className="space-y-1">
                    {anomaly.actions.map((action, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <span className="text-primary mt-0.5">•</span>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                {anomaly.status !== "resolved" && (
                  <div className="flex gap-2 pt-2 border-t border-primary/10">
                    {anomaly.status === "new" && (
                      <Button
                        onClick={() =>
                          handleUpdateStatus(anomaly.id, "investigating")
                        }
                        className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        Start Investigation
                      </Button>
                    )}
                    {anomaly.status === "investigating" && (
                      <Button
                        onClick={() =>
                          handleUpdateStatus(anomaly.id, "resolved")
                        }
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                      >
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Mark as Resolved
                      </Button>
                    )}
                    <Button
                      onClick={() => handleDismiss(anomaly.id)}
                      variant="outline"
                      className="border-destructive/30 text-destructive hover:bg-destructive/10"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Dismiss
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
