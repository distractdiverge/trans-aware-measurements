"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useMeasurements } from "@/hooks/useMeasurements";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { ExportData } from "@/types";

// Dynamically import PDFDownloadLink to avoid SSR issues
const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

const MeasurementsPDF = dynamic(
  () =>
    import("@/components/export/PDFDocument").then((mod) => mod.MeasurementsPDF),
  { ssr: false }
);

export default function PDFExportPage() {
  const router = useRouter();
  const { preferences, measurements, tailorNotes, isLoaded } = useMeasurements();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isLoaded && !preferences) {
      router.push("/comfort");
    }
  }, [isLoaded, preferences, router]);

  if (!isLoaded || !preferences || !isClient) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500 dark:text-gray-400">
          Preparing PDF...
        </div>
      </div>
    );
  }

  const exportData: ExportData = {
    schema_version: "0.1.0",
    exported_at: new Date().toISOString(),
    preferences,
    measurements,
    tailorNotes,
  };

  const filename = `measurements-${new Date().toISOString().split("T")[0]}.pdf`;

  return (
    <div className="space-y-8 py-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
          Download Your PDF
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Your measurement sheet is ready for download.
        </p>
      </div>

      <Card className="text-center">
        <div className="py-8">
          <div className="mb-6">
            <svg
              className="w-16 h-16 mx-auto text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>

          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {filename}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Includes all your measurements and fit preferences
          </p>

          <PDFDownloadLink
            document={<MeasurementsPDF data={exportData} />}
            fileName={filename}
          >
            {({ loading }) => (
              <Button size="lg" disabled={loading}>
                {loading ? "Generating PDF..." : "Download PDF"}
              </Button>
            )}
          </PDFDownloadLink>
        </div>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="secondary"
          onClick={() => router.push("/review")}
          className="flex-1"
        >
          Back to Review
        </Button>
        <Button variant="ghost" onClick={() => router.push("/")} className="flex-1">
          Home
        </Button>
      </div>
    </div>
  );
}
