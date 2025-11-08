import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Download, Share2, CheckCircle2, Loader2 } from "lucide-react";

interface VaccineRecord {
  date: string;
  doseId: string;
  provider: string;
  lotNumber: string;
}

interface CertificateData {
  name: string;
  dob: string;
  userId: string;
  issueDate: string;
  qrCode: string;
  vaccines: VaccineRecord[];
}

export default function VaccinationCertificate() {
  const [copied, setCopied] = useState(false);
  const [qrCodeImage, setQrCodeImage] = useState<string | null>(null);
  const [loadingQr, setLoadingQr] = useState(true);
  const [loadingUserData, setLoadingUserData] = useState(true);
  const [certificateData, setCertificateData] = useState<CertificateData>({
    name: "Loading...",
    dob: "",
    userId: "",
    issueDate: new Date().toISOString().split("T")[0],
    qrCode: "QR-CODE-DATA-HERE",
    vaccines: [
      {
        date: "2024-01-15",
        doseId: "COV-PF-001",
        provider: "City Medical Center",
        lotNumber: "ABC123456",
      },
      {
        date: "2024-02-15",
        doseId: "COV-PF-002",
        provider: "City Medical Center",
        lotNumber: "DEF123456",
      },
      {
        date: "2024-10-15",
        doseId: "COV-PF-003",
        provider: "Regional Hospital",
        lotNumber: "GHI123456",
      },
    ],
  });

  // Fetch user data from API
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const authToken = localStorage.getItem("authToken");
        if (!authToken) {
          console.error("No auth token found");
          setLoadingUserData(false);
          return;
        }

        const response = await fetch("http://192.168.0.153:8080/users/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${authToken}`,
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const userData = await response.json();
          console.log("User data received:", userData);

          // Format date of birth
          let formattedDob = "";
          if (userData.dateOfBirth) {
            try {
              formattedDob = new Date(userData.dateOfBirth)
                .toISOString()
                .split("T")[0];
            } catch (e) {
              console.error("Error formatting date:", e);
            }
          }

          // Update certificate data with user information
          setCertificateData((prev) => ({
            ...prev,
            name: userData.fullName || userData.name || "N/A",
            dob: formattedDob || userData.dateOfBirth || "N/A",
            userId: userData.userId
              ? `VAX-${userData.userId}`
              : userData.username || "N/A",
          }));
        } else {
          console.error(
            "Failed to fetch user data:",
            response.status,
            await response.text()
          );
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoadingUserData(false);
      }
    };

    fetchUserData();
  }, []);

  // Fetch QR code from API
  useEffect(() => {
    const fetchQrCode = async () => {
      try {
        const authToken = localStorage.getItem("authToken");
        if (!authToken) {
          console.error("No auth token found");
          setLoadingQr(false);
          return;
        }

        const response = await fetch("http://192.168.0.115:8000/qrcode/qr/", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        });

        if (response.ok) {
          const blob = await response.blob();
          const imageUrl = URL.createObjectURL(blob);
          setQrCodeImage(imageUrl);
        } else {
          console.error("Failed to fetch QR code:", response.status);
        }
      } catch (error) {
        console.error("Error fetching QR code:", error);
      } finally {
        setLoadingQr(false);
      }
    };

    fetchQrCode();

    // Cleanup function to revoke object URL
    return () => {
      if (qrCodeImage) {
        URL.revokeObjectURL(qrCodeImage);
      }
    };
  }, []);

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/certificate/${certificateData.userId}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.getElementById("certificate-content");
    if (element) {
      const printWindow = window.open("", "", "height=600,width=800");
      if (printWindow) {
        printWindow.document.write(element.innerHTML);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Vaccination Certificate
          </h1>
          <p className="text-muted-foreground text-lg">
            Official digital health record
          </p>
        </div>

        {/* Loading State */}
        {loadingUserData && (
          <Alert className="bg-blue-50 border-blue-200 text-blue-800">
            <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
            <AlertDescription>
              Loading your certificate information...
            </AlertDescription>
          </Alert>
        )}

        {copied && (
          <Alert className="bg-primary/10 border-primary text-primary">
            <CheckCircle2 className="h-5 w-5" />
            <AlertDescription>
              Certificate Share link copied to clipboard
            </AlertDescription>
          </Alert>
        )}

        <div id="certificate-content" className="space-y-6">
          {/* Header Section */}
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20 shadow-lg">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-primary text-2xl">
                    VaxGuard Health System
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Official Digital Vaccination Certificate
                  </p>
                </div>
                <Badge className="bg-primary/20 text-primary border-primary">
                  Verified
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Personal Information */}
          <Card className="bg-card border-primary/20">
            <CardHeader className="border-b border-primary/10">
              <CardTitle className="text-primary">
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {loadingUserData ? (
                <div className="flex justify-center items-center py-8">
                  <Loader2 className="h-8 w-8 text-primary animate-spin" />
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Full Name
                    </p>
                    <p className="text-foreground font-semibold">
                      {certificateData.name || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Date of Birth
                    </p>
                    <p className="text-foreground font-semibold">
                      {certificateData.dob || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Patient ID
                    </p>
                    <p className="text-foreground font-semibold">
                      {certificateData.userId || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Issue Date
                    </p>
                    <p className="text-foreground font-semibold">
                      {certificateData.issueDate || "N/A"}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Vaccination Records */}
          <Card className="bg-card border-primary/20">
            <CardHeader className="border-b border-primary/10">
              <CardTitle className="text-primary">
                Vaccination Records
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {certificateData.vaccines.map((vaccine, index) => (
                  <div
                    key={index}
                    className="p-4 bg-secondary/10 border border-primary/20 rounded-lg"
                  >
                    <div className="grid md:grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Dose ID
                        </p>
                        <p className="text-foreground font-semibold">
                          {vaccine.doseId}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Date
                        </p>
                        <p className="text-foreground font-semibold">
                          {vaccine.date}
                        </p>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Provider
                        </p>
                        <p className="text-foreground font-semibold">
                          {vaccine.provider}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Lot Number
                        </p>
                        <p className="text-foreground font-semibold">
                          {vaccine.lotNumber}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Verification Section with QR Code */}
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Verification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center justify-center p-6 bg-card border-2 border-primary/20 rounded-lg">
                {loadingQr ? (
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="h-12 w-12 text-primary animate-spin" />
                    <p className="text-sm text-muted-foreground">
                      Loading QR Code...
                    </p>
                  </div>
                ) : qrCodeImage ? (
                  <div className="flex flex-col items-center gap-3">
                    <p className="text-sm text-muted-foreground mb-2">
                      Scan QR Code to Verify
                    </p>
                    <img
                      src={qrCodeImage}
                      alt="Vaccination Certificate QR Code"
                      className="w-48 h-48 object-contain border-2 border-primary/10 rounded-lg"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      Certificate ID: {certificateData.userId}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-48 h-48 bg-secondary/20 border-2 border-dashed border-primary/30 rounded-lg flex items-center justify-center">
                      <p className="text-sm text-muted-foreground text-center px-4">
                        QR Code unavailable
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Certificate ID: {certificateData.userId}
                    </p>
                  </div>
                )}
              </div>
              <p className="text-xs text-muted-foreground text-center">
                This certificate can be verified using the QR code or by
                visiting
                <a
                  href="https://vaxguard.health/verify"
                  className="text-primary hover:underline ml-1"
                >
                  vaxguard.health/verify
                </a>
              </p>
            </CardContent>
          </Card>

          {/* Footer Information */}
          <Card className="bg-secondary/10 border-primary/20">
            <CardContent className="pt-6">
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                This is an official digital vaccination certificate issued by{" "}
                <strong className="text-primary">VaxGuard Health System</strong>
                . For verification inquiries, visit{" "}
                <a
                  href="https://vaxguard.health/verify"
                  className="text-primary hover:underline"
                >
                  vaxguard.health/verify
                </a>
                <br />
                <br />
                Download and print anytime • Valid worldwide • Always accessible
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center pt-6">
          <Button
            onClick={handleDownload}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Certificate
          </Button>
          <Button
            onClick={handleShare}
            variant="outline"
            className="border-primary/30 text-foreground hover:bg-primary/10"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share Certificate
          </Button>
        </div>
      </div>
    </div>
  );
}
