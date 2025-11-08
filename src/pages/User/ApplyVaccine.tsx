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
import { CheckCircle2, MapPin, Clock, AlertCircle } from "lucide-react";
import { gsap } from "gsap";
import { useNavigate } from "react-router";

interface AvailableVaccine {
  id: string;
  name: string;
  doses: string[];
}

export default function ApplyVaccine() {
  const [selectedVaccine, setSelectedVaccine] = useState("");
  const [selectedDose, setSelectedDose] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [availableDoses, setAvailableDoses] = useState<string[]>([]);
  const [availableVaccines, setAvailableVaccines] = useState<
    AvailableVaccine[]
  >([]);
  const formRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const navigate = useNavigate();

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

  // Fetch available vaccines (you can add a GET endpoint later)
  useEffect(() => {
    // For now, using mock data. Replace with actual API call if available
    const mockVaccines: AvailableVaccine[] = [
      {
        id: "covishield",
        name: "Covishield",
        doses: ["dose1", "dose2"],
      },
      {
        id: "pfizer",
        name: "Pfizer-BioNTech",
        doses: ["dose1", "dose2", "booster1"],
      },
      {
        id: "moderna",
        name: "Moderna",
        doses: ["dose1", "dose2", "booster1"],
      },
      {
        id: "sinovac",
        name: "Sinovac",
        doses: ["dose1", "dose2"],
      },
      {
        id: "covaxin",
        name: "Covaxin",
        doses: ["dose1", "dose2"],
      },
    ];
    setAvailableVaccines(mockVaccines);
  }, []);

  const handleVaccineChange = (vaccineId: string) => {
    setSelectedVaccine(vaccineId);
    const vaccine = availableVaccines.find((v) => v.id === vaccineId);
    if (vaccine) {
      setAvailableDoses(vaccine.doses);
      setSelectedDose("");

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (!selectedVaccine || !selectedDose || !preferredDate) {
        throw new Error("Please fill in all required fields");
      }

      // Get user data from localStorage
      const userData = localStorage.getItem("userData");
      if (!userData) {
        throw new Error("User not logged in. Please login first.");
      }

      const user = JSON.parse(userData);
      const userId =
        user.nid_or_birth_registration_no || user.id || "DEFAULT_USER_001";

      // Generate a temporary appointment ID (will be replaced by backend)
      const tempAppointmentId = Math.floor(Math.random() * 900000) + 100000;

      // Prepare application data to store temporarily
      const applicationData = {
        appointment_id: tempAppointmentId,
        user_id: userId,
        vaccine_id: selectedVaccine,
        dose_id: selectedDose,
        vaccination_date: preferredDate,
        status: "pending",
        center_id: 0, // Will be filled after center selection
        staff_id: 1001, // Default staff ID
        // Additional fallback fields in case API needs them
        patient_name: user.name || "Patient Name",
        patient_age: user.age || 25,
        patient_contact: user.contact || "01700000000",
      };

      // Store application data temporarily in localStorage
      localStorage.setItem(
        "pendingApplication",
        JSON.stringify(applicationData)
      );

      console.log("Application data stored in localStorage:", applicationData);

      // Navigate to center map for center selection
      navigate("/center-map");
    } catch (err) {
      console.error("Application error:", err);
      setError(
        err instanceof Error ? err.message : "Failed to prepare application"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
      <div ref={formRef} className="max-w-2xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Apply for Vaccination
          </h1>
          <p className="text-muted-foreground text-lg">
            Schedule your next vaccine appointment
          </p>
        </div>

        {error && (
          <Alert className="bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <AlertDescription className="text-red-700 dark:text-red-400">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <Card
          ref={(el) => {
            cardsRef.current[0] = el;
          }}
          className="bg-card border-primary/20 shadow-lg"
        >
          <CardHeader className="border-b border-primary/10">
            <CardTitle className="text-primary">
              Vaccine Application Form
            </CardTitle>
            <CardDescription>
              Fill in the details below to apply for vaccination
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Vaccine Selection */}
              <div className="space-y-3">
                <Label
                  htmlFor="vaccine-select"
                  className="text-foreground font-semibold"
                >
                  Select Vaccine *
                </Label>
                <Select
                  value={selectedVaccine}
                  onValueChange={handleVaccineChange}
                  required
                >
                  <SelectTrigger
                    id="vaccine-select"
                    className="bg-secondary/20 border-primary/30 text-foreground"
                  >
                    <SelectValue placeholder="Choose a vaccine" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-primary/20">
                    {availableVaccines.map((vaccine) => (
                      <SelectItem key={vaccine.id} value={vaccine.id}>
                        {vaccine.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Dose Selection */}
              {availableDoses.length > 0 && (
                <div className="space-y-3 animate-in fade-in">
                  <Label
                    htmlFor="dose-select"
                    className="text-foreground font-semibold"
                  >
                    Select Dose *
                  </Label>
                  <Select
                    value={selectedDose}
                    onValueChange={setSelectedDose}
                    required
                  >
                    <SelectTrigger
                      id="dose-select"
                      className="bg-secondary/20 border-primary/30 text-foreground"
                    >
                      <SelectValue placeholder="Choose a dose" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-primary/20">
                      {availableDoses.map((dose) => (
                        <SelectItem key={dose} value={dose}>
                          {dose.charAt(0).toUpperCase() + dose.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Date Selection */}
              <div className="space-y-3">
                <Label
                  htmlFor="date-input"
                  className="text-foreground font-semibold"
                >
                  Preferred Date *
                </Label>
                <Input
                  id="date-input"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="bg-secondary/20 border-primary/30 text-foreground placeholder:text-muted-foreground"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 h-10"
              >
                {submitting ? "Processing..." : "Continue to Center Selection"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="bg-card border-primary/20"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-primary flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Quick Processing
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Applications are typically processed within 24 hours
            </CardContent>
          </Card>

          <Card
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
            className="bg-card border-primary/20"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-primary flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Choose Your Center
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              After submission, you'll be able to select your preferred
              vaccination center
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
