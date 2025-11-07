import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Share2,
  Mail,
  FileText,
  CheckCircle2,
  Shield,
} from "lucide-react";
import { gsap } from "gsap";
import type { CertificateData } from "@/types";

const certificateData: CertificateData = {
  userId: "VAX-2024-001234",
  name: "John Doe",
  dob: "January 15, 1990",
  vaccinations: [
    {
      id: 1,
      name: "COVID-19 Pfizer-BioNTech",
      dose: "Dose 1",
      date: "January 15, 2024",
      doseId: "COV-PF-001",
      provider: "City Medical Center",
      lotNumber: "EL9261",
    },
    {
      id: 2,
      name: "COVID-19 Pfizer-BioNTech",
      dose: "Dose 2",
      date: "February 15, 2024",
      doseId: "COV-PF-002",
      provider: "City Medical Center",
      lotNumber: "EL9262",
    },
    {
      id: 3,
      name: "Influenza Vaccine",
      dose: "Annual 2024",
      date: "March 20, 2024",
      doseId: "FLU-AN-001",
      provider: "Community Health Clinic",
      lotNumber: "FLU2024",
    },
  ],
  issueDate: "November 7, 2024",
  qrCode: "QR-VAX-2024-001234",
};

export default function VaccinationCertificate() {
  const [downloading, setDownloading] = useState(false);
  const [shared, setShared] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(certificateRef.current, {
        scale: 0.95,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(buttonRefs.current.filter(Boolean), {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        delay: 0.4,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  const handleDownload = () => {
    setDownloading(true);
    const certificateCard = document.querySelector(".certificate-card");
    if (certificateCard) {
      gsap.to(certificateCard, {
        scale: 0.98,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
      });
    }
    setTimeout(() => {
      const link = document.createElement("a");
      link.download = `Vaccination_Certificate_${certificateData.userId}.pdf`;
      link.click();
      setDownloading(false);
    }, 1500);
  };

  const handleShare = () => {
    setShared(true);
    setTimeout(() => {
      const shareAlert = document.querySelector(".share-alert");
      if (shareAlert) {
        gsap.from(shareAlert, {
          y: -20,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(1.7)",
        });
      }
    }, 0);
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-gradient-to-r bg-blue-900/40 border-blue-500/30 rounded-xl p-6 shadow-xl border border-blue-400/30">
          <h1 className="text-3xl font-bold text-white mb-2">
            Vaccination Certificate
          </h1>
          <p className="text-blue-100">Official digital health record</p>
        </div>

        {shared && (
          <div className="share-alert bg-blue-600 border border-blue-400 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-white" />
              <div>
                <p className="font-semibold text-white">Certificate Shared!</p>
                <p className="text-sm text-blue-100">
                  Share link copied to clipboard
                </p>
              </div>
            </div>
          </div>
        )}

        <Card
          ref={certificateRef}
          className="certificate-card bg-gradient-to-br from-blue-900/60 to-blue-950/60 border-blue-500/30 backdrop-blur-sm"
        >
          <CardHeader className="border-b border-blue-500/30 bg-blue-900/40">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl text-blue-100 mb-2">
                  VaxGuard Digital Health Record
                </CardTitle>
                <Badge className="bg-blue-600 text-white">
                  <Shield className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              </div>
              <div className="w-24 h-24 bg-blue-950 border-2 border-blue-500 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/10 rounded"></div>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-blue-400 mb-1">Full Name</p>
                <p className="text-lg font-semibold text-blue-100">
                  {certificateData.name}
                </p>
              </div>
              <div>
                <p className="text-sm text-blue-400 mb-1">Date of Birth</p>
                <p className="text-lg font-semibold text-blue-100">
                  {certificateData.dob}
                </p>
              </div>
              <div>
                <p className="text-sm text-blue-400 mb-1">Patient ID</p>
                <p className="text-lg font-semibold text-blue-100">
                  {certificateData.userId}
                </p>
              </div>
              <div>
                <p className="text-sm text-blue-400 mb-1">Issue Date</p>
                <p className="text-lg font-semibold text-blue-100">
                  {certificateData.issueDate}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-blue-100 border-b border-blue-500/30 pb-2">
                Vaccination History
              </h3>
              {certificateData.vaccinations.map((vaccine) => (
                <div
                  key={vaccine.id}
                  className="p-4 bg-blue-950/50 rounded-lg border border-blue-500/20"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-blue-100">
                      {vaccine.name}
                    </h4>
                    <Badge className="bg-blue-600 text-white">
                      {vaccine.dose}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-blue-400">Date</p>
                      <p className="text-blue-100">{vaccine.date}</p>
                    </div>
                    <div>
                      <p className="text-blue-400">Dose ID</p>
                      <p className="text-blue-100">{vaccine.doseId}</p>
                    </div>
                    <div>
                      <p className="text-blue-400">Provider</p>
                      <p className="text-blue-100">{vaccine.provider}</p>
                    </div>
                    <div>
                      <p className="text-blue-400">Lot Number</p>
                      <p className="text-blue-100">{vaccine.lotNumber}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-blue-950/50 rounded-lg border border-blue-500/20">
              <p className="text-sm text-blue-300 mb-2">
                <Shield className="w-4 h-4 inline mr-2 text-blue-400" />
                Scan for verification
              </p>
              <p className="text-xs text-blue-400">
                This certificate can be verified using the QR code or
                verification number.
              </p>
              <p className="text-xs text-blue-300 mt-2">
                Verification: {certificateData.qrCode}
              </p>
            </div>

            <div className="border-t border-blue-500/30 pt-4 space-y-2 text-center">
              <p className="text-xs text-blue-400">
                This is an official digital vaccination certificate issued by{" "}
                <strong>VaxGuard Health System</strong>.
              </p>
              <p className="text-xs text-blue-400">
                For verification inquiries, visit vaxguard.health/verify
              </p>
              <div className="flex items-center justify-center gap-4 mt-3">
                <div className="flex items-center gap-1 text-xs text-blue-300">
                  <CheckCircle2 className="w-3 h-3" />
                  Digital signature ensures authenticity
                </div>
                <div className="flex items-center gap-1 text-xs text-blue-300">
                  <Shield className="w-3 h-3" />
                  Recognized by health authorities
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Button
            ref={(el) => {
              buttonRefs.current[0] = el;
            }}
            onClick={handleDownload}
            disabled={downloading}
            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white"
          >
            {downloading ? (
              <>
                <FileText className="w-4 h-4 mr-2 animate-spin" />
                Generating PDF...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </>
            )}
          </Button>
          <Button
            ref={(el) => {
              buttonRefs.current[1] = el;
            }}
            onClick={handleShare}
            variant="outline"
            className="flex-1 border-blue-500/50 text-blue-300 hover:bg-blue-900/50"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button
            ref={(el) => {
              buttonRefs.current[2] = el;
            }}
            variant="outline"
            className="flex-1 border-blue-500/50 text-blue-300 hover:bg-blue-900/50"
          >
            <Mail className="w-4 h-4 mr-2" />
            Email
          </Button>
        </div>

        <div className="text-center text-sm text-blue-400">
          <p>
            Download and print anytime • Valid worldwide • Always accessible
          </p>
        </div>
      </div>
    </div>
  );
}
