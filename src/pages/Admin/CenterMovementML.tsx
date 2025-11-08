// components/admin/CenterMovementML.tsx

"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  ArrowRightLeft,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Brain,
  BarChart3,
  Sparkles,
} from "lucide-react";

interface MLSuggestion {
  id: string;
  from: string;
  to: string;
  vaccine: string;
  quantity: number;
  confidence: number;
  reason: string;
  priority: "high" | "medium" | "low";
  estimatedImpact: {
    fromCenter: string;
    toCenter: string;
  };
  approved: boolean;
}

export default function CenterMovementML() {
  const [suggestions, setSuggestions] = useState<MLSuggestion[]>([
    {
      id: "ML-001",
      from: "City Medical Center",
      to: "Community Health Clinic",
      vaccine: "COVID-19 Pfizer",
      quantity: 500,
      confidence: 92,
      reason: "High demand detected at destination, surplus at source",
      priority: "high",
      estimatedImpact: {
        fromCenter: "Optimal stock maintained (78% → 68%)",
        toCenter: "Critical shortage resolved (15% → 45%)",
      },
      approved: false,
    },
    {
      id: "ML-002",
      from: "Regional Hospital",
      to: "Downtown Pharmacy",
      vaccine: "Influenza",
      quantity: 300,
      confidence: 87,
      reason: "Predicted demand spike based on seasonal trends",
      priority: "medium",
      estimatedImpact: {
        fromCenter: "Stock level normalized (82% → 70%)",
        toCenter: "Prepared for demand surge (45% → 70%)",
      },
      approved: false,
    },
    {
      id: "ML-003",
      from: "District Health Center",
      to: "City Medical Center",
      vaccine: "Hepatitis B",
      quantity: 200,
      confidence: 78,
      reason:
        "Expiry date approaching at source, higher utilization at destination",
      priority: "high",
      estimatedImpact: {
        fromCenter: "Prevents wastage (expiring in 45 days)",
        toCenter: "Meets growing pediatric vaccination needs",
      },
      approved: false,
    },
    {
      id: "ML-004",
      from: "Community Health Clinic",
      to: "Regional Hospital",
      vaccine: "Typhoid (TCV)",
      quantity: 400,
      confidence: 84,
      reason: "Geographic coverage optimization",
      priority: "low",
      estimatedImpact: {
        fromCenter: "Reduces excess inventory (95% → 75%)",
        toCenter: "Improves rural area coverage (40% → 65%)",
      },
      approved: false,
    },
  ]);

  const [processing, setProcessing] = useState(false);

  const handleApprove = (id: string) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, approved: true } : s))
    );
  };

  const handleReject = (id: string) => {
    setSuggestions((prev) => prev.filter((s) => s.id !== id));
  };

  const handleGenerateNew = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
    }, 2000);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive/20 text-destructive border-destructive/50";
      case "medium":
        return "bg-yellow-500/20 text-yellow-700 border-yellow-500/50";
      case "low":
        return "bg-blue-500/20 text-blue-700 border-blue-500/50";
      default:
        return "";
    }
  };

  const approvedCount = suggestions.filter((s) => s.approved).length;

  return (
    <div className="space-y-6">
      {/* ML Insights Header */}
      <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md">
                <Brain className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-primary flex items-center gap-2">
                  ML-Powered Movement Suggestions
                  <Badge className="bg-green-500/20 text-green-700 border-green-500/50">
                    <Sparkles className="h-3 w-3 mr-1" />
                    AI Optimized
                  </Badge>
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Intelligent redistribution recommendations based on demand,
                  stock levels, and predictive analytics
                </p>
              </div>
            </div>
            <Button
              onClick={handleGenerateNew}
              disabled={processing}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {processing ? (
                <>
                  <Zap className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Refresh Insights
                </>
              )}
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Total Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">
              {suggestions.length}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Approved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{approvedCount}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Avg Confidence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">
              {Math.round(
                suggestions.reduce((sum, s) => sum + s.confidence, 0) /
                  suggestions.length
              )}
              %
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              Total Units
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">
              {suggestions
                .reduce((sum, s) => sum + s.quantity, 0)
                .toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Suggestions List */}
      <div className="space-y-4">
        {suggestions.map((suggestion) => (
          <Card
            key={suggestion.id}
            className={`border-primary/20 ${
              suggestion.approved ? "bg-green-500/5" : "bg-card"
            }`}
          >
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <ArrowRightLeft className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-lg">
                        {suggestion.id}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {suggestion.vaccine} •{" "}
                        {suggestion.quantity.toLocaleString()} units
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getPriorityColor(suggestion.priority)}>
                      {suggestion.priority.toUpperCase()}
                    </Badge>
                    <Badge className="bg-primary/20 text-primary border-primary/50">
                      {suggestion.confidence}% Confidence
                    </Badge>
                    {suggestion.approved && (
                      <Badge className="bg-green-500/20 text-green-700 border-green-500/50">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Approved
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Movement Details */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-secondary/10 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                      <p className="text-xs font-semibold text-muted-foreground uppercase">
                        Source Center
                      </p>
                    </div>
                    <p className="font-semibold text-foreground mb-1">
                      {suggestion.from}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {suggestion.estimatedImpact.fromCenter}
                    </p>
                  </div>

                  <div className="p-4 bg-secondary/10 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <p className="text-xs font-semibold text-muted-foreground uppercase">
                        Destination Center
                      </p>
                    </div>
                    <p className="font-semibold text-foreground mb-1">
                      {suggestion.to}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {suggestion.estimatedImpact.toCenter}
                    </p>
                  </div>
                </div>

                {/* AI Reasoning */}
                <Alert className="bg-blue-500/10 border-blue-500/20">
                  <Brain className="h-4 w-4 text-blue-600" />
                  <AlertDescription className="text-sm">
                    <span className="font-semibold text-blue-600">
                      AI Analysis:
                    </span>{" "}
                    {suggestion.reason}
                  </AlertDescription>
                </Alert>

                {/* Action Buttons */}
                {!suggestion.approved && (
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => handleApprove(suggestion.id)}
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Approve Transfer
                    </Button>
                    <Button
                      onClick={() => handleReject(suggestion.id)}
                      variant="outline"
                      className="flex-1 border-destructive/30 text-destructive hover:bg-destructive/10"
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Reject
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
