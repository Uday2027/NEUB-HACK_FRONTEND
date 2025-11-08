import React, { useState, useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, FileImage, CheckCircle2, Loader2, X } from "lucide-react";
import { gsap } from "gsap";
import type { OCRResult, OCRVaccineData } from "@/types";

const simulateOCR = (): Promise<OCRResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: [
          {
            vaccineName: "COVID-19 Pfizer",
            dose: "Dose 1",
            date: "2024-01-15",
            doseId: "COV-PF-001",
            provider: "City Medical Center",
            lotNumber: "EL9261",
          },
          {
            vaccineName: "COVID-19 Pfizer",
            dose: "Dose 2",
            date: "2024-02-15",
            doseId: "COV-PF-002",
            provider: "City Medical Center",
            lotNumber: "EL9262",
          },
          {
            vaccineName: "Influenza",
            dose: "Annual",
            date: "2024-03-20",
            doseId: "FLU-AN-001",
            provider: "Community Health Clinic",
            lotNumber: "FLU2024",
          },
        ],
      });
    }, 2500);
  });
};

export default function UploadVaccineCard() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [ocrResults, setOcrResults] = useState<OCRResult | null>(null);
  const [imported, setImported] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (ocrResults) {
      const ctx = gsap.context(() => {
        gsap.from(resultsRef.current.filter(Boolean), {
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: "power3.out",
        });
      });
      return () => ctx.revert();
    }
  }, [ocrResults]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setTimeout(() => {
          const previewImage = document.querySelector(".preview-image");
          if (previewImage) {
            gsap.from(previewImage, {
              scale: 0.8,
              opacity: 0,
              duration: 0.5,
              ease: "back.out(1.7)",
            });
          }
        }, 0);
      };
      reader.readAsDataURL(file);
      setOcrResults(null);
      setImported(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setOcrResults(null);
      setImported(false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleProcessImage = async () => {
    if (!selectedFile) return;
    setProcessing(true);
    try {
      const results = await simulateOCR();
      setOcrResults(results);
    } catch (error) {
      console.error("OCR processing failed:", error);
    } finally {
      setProcessing(false);
    }
  };

  const handleImportData = () => {
    setImported(true);
    setTimeout(() => {
      const importSuccess = document.querySelector(".import-success");
      if (importSuccess) {
        gsap.from(importSuccess, {
          scale: 0.8,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(1.7)",
        });
      }
    }, 0);
    setTimeout(() => {
      setSelectedFile(null);
      setPreview(null);
      setOcrResults(null);
      setImported(false);
    }, 2000);
  };

  const handleClear = () => {
    gsap.to([".preview-image"], {
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        setSelectedFile(null);
        setPreview(null);
        setOcrResults(null);
        setImported(false);
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 shadow-xl border border-blue-400/30">
          <h1 className="text-3xl font-bold text-white mb-2">
            Upload Vaccine Card
          </h1>
          <p className="text-blue-100">
            Upload a photo of your vaccination card for automatic data
            extraction
          </p>
        </div>

        {imported && (
          <Alert className="import-success bg-blue-600 border-blue-400">
            <CheckCircle2 className="h-5 w-5 text-white" />
            <AlertDescription className="text-white">
              Data imported successfully to your profile!
            </AlertDescription>
          </Alert>
        )}

        <Card className="bg-blue-900/40 border-blue-500/30">
          <CardHeader>
            <CardTitle className="text-blue-100">Upload Image</CardTitle>
            <CardDescription className="text-blue-300">
              Drag and drop or click to upload
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!preview ? (
              <div
                ref={dropZoneRef}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-blue-500/50 rounded-lg p-12 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-950/30 transition-all"
              >
                <Upload className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <p className="text-blue-100 mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-sm text-blue-400">
                  PNG, JPG or JPEG (max 10MB)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={preview}
                    alt="Preview"
                    className="preview-image w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    onClick={handleClear}
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {!ocrResults && !processing && (
                  <Button
                    onClick={handleProcessImage}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white"
                  >
                    <FileImage className="w-4 h-4 mr-2" />
                    Process Image
                  </Button>
                )}

                {processing && (
                  <div className="flex items-center justify-center p-8 bg-blue-950/50 rounded-lg border border-blue-500/20">
                    <Loader2 className="w-8 h-8 text-blue-400 animate-spin mr-3" />
                    <div>
                      <p className="text-blue-100 font-semibold">
                        Processing image...
                      </p>
                      <p className="text-sm text-blue-300">
                        Extracting vaccination data
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-950/50 rounded-lg border border-blue-500/20">
                <p className="text-sm text-blue-300 mb-1">Supported</p>
                <p className="text-lg font-semibold text-blue-100">
                  All card types
                </p>
              </div>
              <div className="p-4 bg-blue-950/50 rounded-lg border border-blue-500/20">
                <p className="text-sm text-blue-300 mb-1">Accuracy</p>
                <p className="text-lg font-semibold text-blue-100">
                  98%+ accurate
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {ocrResults && (
          <Card className="bg-blue-900/40 border-blue-500/30">
            <CardHeader>
              <CardTitle className="text-blue-100">Extracted Data</CardTitle>
              <CardDescription className="text-blue-300">
                Review and import your vaccination records
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {ocrResults.data.map((record: OCRVaccineData, index: number) => (
                <div
                  key={index}
                  ref={(el) => {
                    resultsRef.current[index] = el;
                  }}
                  className="p-4 bg-blue-950/50 rounded-lg border border-blue-500/20"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-blue-100">
                        {record.vaccineName}
                      </h3>
                      <Badge className="mt-1 bg-blue-600 text-white">
                        {record.dose}
                      </Badge>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-blue-400">Date:</p>
                      <p className="text-blue-100">{record.date}</p>
                    </div>
                    <div>
                      <p className="text-blue-400">Dose ID:</p>
                      <p className="text-blue-100">{record.doseId}</p>
                    </div>
                    <div>
                      <p className="text-blue-400">Provider:</p>
                      <p className="text-blue-100">{record.provider}</p>
                    </div>
                    <div>
                      <p className="text-blue-400">Lot Number:</p>
                      <p className="text-blue-100">{record.lotNumber}</p>
                    </div>
                  </div>
                </div>
              ))}
              <Button
                onClick={handleImportData}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Import All Records
              </Button>
            </CardContent>
          </Card>
        )}

        <Card className="bg-blue-900/40 border-blue-500/30">
          <CardHeader>
            <CardTitle className="text-blue-100">How It Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  step: "1",
                  text: "Take a clear photo of your vaccination card",
                },
                {
                  step: "2",
                  text: "AI extracts vaccine names, dates, and dose IDs",
                },
                {
                  step: "3",
                  text: "Review extracted information for accuracy",
                },
                {
                  step: "4",
                  text: "Data is automatically added to your profile",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-3 bg-blue-950/50 rounded-lg"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                    {item.step}
                  </div>
                  <p className="text-blue-100">{item.text}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
