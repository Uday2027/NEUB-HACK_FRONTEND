import React, { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

interface ExtractedRecord {
  date: string;
  doseId: string;
  provider: string;
  lotNumber: string;
}

export default function UploadVaccineCard() {
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [extracted, setExtracted] = useState<ExtractedRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mockExtractedData: ExtractedRecord = {
    date: "2024-10-15",
    doseId: "COV-PF-003",
    provider: "City Medical Center",
    lotNumber: "ABC123456XYZ",
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ["image/png", "image/jpeg"];
    if (!validTypes.includes(file.type)) {
      setError("Only PNG, JPG, or JPEG files are allowed");
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB");
      return;
    }

    setError(null);
    setUploading(true);

    // Simulate upload and processing
    setTimeout(() => {
      setUploading(false);
      setProcessing(true);

      setTimeout(() => {
        setProcessing(false);
        setExtracted(mockExtractedData);
      }, 2000);
    }, 1000);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      fileInputRef.current!.files = files;
      const event = {
        target: { files },
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      handleFileUpload(event);
    }
  };

  const handleReset = () => {
    setExtracted(null);
    setUploading(false);
    setProcessing(false);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Upload Vaccine Card
          </h1>
          <p className="text-muted-foreground text-lg">
            Upload a photo of your vaccination card for automatic data
            extraction
          </p>
        </div>

        {error && (
          <Alert className="bg-destructive/10 border-destructive/30 text-destructive">
            <AlertCircle className="h-5 w-5" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Upload Area */}
        {!extracted && (
          <Card className="bg-card border-primary/20 border-2 border-dashed">
            <CardContent className="pt-12 pb-12">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg"
                onChange={handleFileUpload}
                className="hidden"
              />

              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer text-center space-y-4"
              >
                <div className="flex justify-center">
                  {uploading || processing ? (
                    <div className="p-4 bg-primary/10 rounded-full">
                      <Loader2 className="h-12 w-12 text-primary animate-spin" />
                    </div>
                  ) : (
                    <div className="p-4 bg-primary/10 rounded-full">
                      <Upload className="h-12 w-12 text-primary" />
                    </div>
                  )}
                </div>

                {uploading ? (
                  <div>
                    <p className="text-foreground font-semibold">
                      Uploading...
                    </p>
                  </div>
                ) : processing ? (
                  <div>
                    <p className="text-foreground font-semibold">
                      Processing image...
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Extracting vaccination data
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-foreground font-semibold">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-sm text-muted-foreground">
                      PNG, JPG or JPEG (max 10MB)
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Features */}
        {!extracted && (
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="bg-card border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-primary">
                  Supported
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                All card types (physical and digital)
              </CardContent>
            </Card>

            <Card className="bg-card border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-primary">Accuracy</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                98%+ accurate data extraction
              </CardContent>
            </Card>
          </div>
        )}

        {/* Extracted Data */}
        {extracted && (
          <Card className="bg-card border-primary/20">
            <CardHeader className="border-b border-primary/10 bg-primary/10">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <CardTitle className="text-primary">
                  Extraction Complete
                </CardTitle>
              </div>
            </CardHeader>

            <CardContent className="pt-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
                    Date
                  </p>
                  <p className="text-foreground font-semibold text-lg">
                    {extracted.date}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
                    Dose ID
                  </p>
                  <p className="text-foreground font-mono text-lg">
                    {extracted.doseId}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
                    Provider
                  </p>
                  <p className="text-foreground font-semibold text-lg">
                    {extracted.provider}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
                    Lot Number
                  </p>
                  <p className="text-foreground font-mono text-lg">
                    {extracted.lotNumber}
                  </p>
                </div>
              </div>

              <div className="border-t border-primary/20 pt-6 space-y-3">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Save to Records
                </Button>

                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="w-full border-primary/30 text-foreground hover:bg-primary/10"
                >
                  Upload Another Card
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
