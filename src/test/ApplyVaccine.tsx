import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Clock,
  AlertCircle,
} from "lucide-react";
import { gsap } from "gsap";
import type { AvailableVaccine } from "@/types";

const availableVaccines: AvailableVaccine[] = [
  {
    id: 1,
    name: "COVID-19 Pfizer",
    doses: ["Dose 1", "Dose 2", "Booster 1", "Booster 2"],
    suggestedDoseIds: ["COV-PF-001", "COV-PF-002", "COV-PF-003", "COV-PF-004"],
  },
  {
    id: 2,
    name: "COVID-19 Moderna",
    doses: ["Dose 1", "Dose 2", "Booster 1"],
    suggestedDoseIds: ["COV-MD-001", "COV-MD-002", "COV-MD-003"],
  },
  {
    id: 3,
    name: "Influenza",
    doses: ["Annual"],
    suggestedDoseIds: ["FLU-AN-001"],
  },
  {
    id: 4,
    name: "Hepatitis B",
    doses: ["Dose 1", "Dose 2", "Dose 3"],
    suggestedDoseIds: ["HEP-B-001", "HEP-B-002", "HEP-B-003"],
  },
  {
    id: 5,
    name: "Tetanus",
    doses: ["Booster"],
    suggestedDoseIds: ["TET-BST-001"],
  },
];

export default function ApplyVaccine() {
  const [selectedVaccine, setSelectedVaccine] = useState("");
  const [selectedDose, setSelectedDose] = useState("");
  const [suggestedDoseId, setSuggestedDoseId] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [availableDoses, setAvailableDoses] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(formRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(cardsRef.current.filter(Boolean), {
        scale: 0.9,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "back.out(1.7)",
        delay: 0.3,
      });
    });

    return () => ctx.revert();
  }, []);

  const handleVaccineChange = (vaccineId: string) => {
    setSelectedVaccine(vaccineId);
    const vaccine = availableVaccines.find(
      (v) => v.id.toString() === vaccineId
    );
    if (vaccine) {
      setAvailableDoses(vaccine.doses);
      setSelectedDose("");
      setSuggestedDoseId("");

      // Animate dose selection appearance
      setTimeout(() => {
        const doseSelect = document.getElementById("dose-select");
        if (doseSelect) {
          gsap.from(doseSelect, {
            x: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
          });
        }
      }, 0);
    }
  };

  const handleDoseChange = (dose: string) => {
    setSelectedDose(dose);
    const vaccine = availableVaccines.find(
      (v) => v.id.toString() === selectedVaccine
    );
    if (vaccine) {
      const doseIndex = vaccine.doses.indexOf(dose);
      setSuggestedDoseId(vaccine.suggestedDoseIds[doseIndex]);

      // Animate dose ID appearance
      setTimeout(() => {
        const doseIdDisplay = document.getElementById("dose-id-display");
        if (doseIdDisplay) {
          gsap.from(doseIdDisplay, {
            scale: 0.9,
            opacity: 0,
            duration: 0.4,
            ease: "back.out(1.7)",
          });
        }
      }, 0);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedVaccine && selectedDose && preferredDate) {
      setSubmitted(true);

      // Animate success message
      setTimeout(() => {
        const successAlert = document.querySelector(".success-alert");
        if (successAlert) {
          gsap.from(successAlert, {
            y: -20,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.7)",
          });
        }
      }, 0);

      setTimeout(() => {
        setSubmitted(false);
        setSelectedVaccine("");
        setSelectedDose("");
        setSuggestedDoseId("");
        setPreferredDate("");
        setAvailableDoses([]);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-blue-900/40 border-blue-500/30 rounded-xl p-6 shadow-xl border border-blue-400/30">
          <h1 className="text-3xl font-bold text-white mb-2">
            Apply for Vaccination
          </h1>
          <p className="text-blue-100">
            Schedule your next vaccine appointment
          </p>
        </div>

        {submitted && (
          <Alert className="success-alert bg-blue-600 border-blue-400">
            <CheckCircle2 className="h-5 w-5 text-white" />
            <AlertDescription className="text-white">
              Application submitted successfully! You'll receive confirmation
              shortly.
            </AlertDescription>
          </Alert>
        )}

        <Card className="bg-blue-900/40 border-blue-500/30">
          <CardHeader>
            <CardTitle className="text-blue-100">
              Vaccine Application Form
            </CardTitle>
            <CardDescription className="text-blue-300">
              Fill in the details below to apply for vaccination
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="vaccine" className="text-blue-100">
                  Select Vaccine
                </Label>
                <Select
                  value={selectedVaccine}
                  onValueChange={handleVaccineChange}
                >
                  <SelectTrigger
                    id="vaccine"
                    className="bg-blue-950/50 border-blue-500/30 text-blue-100"
                  >
                    <SelectValue placeholder="Choose a vaccine" />
                  </SelectTrigger>
                  <SelectContent className="bg-blue-900 border-blue-500/30">
                    {availableVaccines.map((vaccine) => (
                      <SelectItem
                        key={vaccine.id}
                        value={vaccine.id.toString()}
                        className="text-blue-100"
                      >
                        {vaccine.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {availableDoses.length > 0 && (
                <div id="dose-select" className="space-y-2">
                  <Label htmlFor="dose" className="text-blue-100">
                    Select Dose
                  </Label>
                  <Select value={selectedDose} onValueChange={handleDoseChange}>
                    <SelectTrigger
                      id="dose"
                      className="bg-blue-950/50 border-blue-500/30 text-blue-100"
                    >
                      <SelectValue placeholder="Choose dose" />
                    </SelectTrigger>
                    <SelectContent className="bg-blue-900 border-blue-500/30">
                      {availableDoses.map((dose) => (
                        <SelectItem
                          key={dose}
                          value={dose}
                          className="text-blue-100"
                        >
                          {dose}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {suggestedDoseId && (
                <div
                  id="dose-id-display"
                  className="p-4 bg-blue-950/50 rounded-lg border border-blue-500/20"
                >
                  <p className="text-sm text-blue-300">Suggested Dose ID:</p>
                  <p className="font-mono text-lg text-blue-100 mt-1">
                    {suggestedDoseId}
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="date" className="text-blue-100">
                  Preferred Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="bg-blue-950/50 border-blue-500/30 text-blue-100"
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>

              <Button
                type="submit"
                disabled={!selectedVaccine || !selectedDose || !preferredDate}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white disabled:bg-blue-900 disabled:text-blue-400"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Submit Application
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="bg-blue-900/40 border-blue-500/30"
          >
            <CardContent className="pt-6">
              <Clock className="w-8 h-8 text-blue-400 mb-3" />
              <h3 className="font-semibold text-blue-100 mb-2">
                Quick Processing
              </h3>
              <p className="text-sm text-blue-300">
                Applications are typically processed within 24 hours
              </p>
            </CardContent>
          </Card>

          <Card
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="bg-blue-900/40 border-blue-500/30"
          >
            <CardContent className="pt-6">
              <MapPin className="w-8 h-8 text-blue-400 mb-3" />
              <h3 className="font-semibold text-blue-100 mb-2">
                Choose Your Center
              </h3>
              <p className="text-sm text-blue-300">
                After submission, you'll be able to select your preferred
                vaccination center
              </p>
            </CardContent>
          </Card>
        </div>

        <Alert className="bg-blue-950/50 border-blue-500/30">
          <AlertCircle className="h-5 w-5 text-blue-400" />
          <AlertDescription className="text-blue-300">
            Your dose ID will be automatically generated and tracked in your
            records
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
