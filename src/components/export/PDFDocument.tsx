"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import type { ExportData, MeasurementKey } from "@/types";
import { quickModeSteps } from "@/lib/measurements";
import { tailorTerms } from "@/lib/terms";
import { formatMeasurement, convertMeasurement } from "@/lib/units";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    fontSize: 11,
    lineHeight: 1.5,
  },
  header: {
    marginBottom: 30,
    borderBottom: "1pt solid #e5e7eb",
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
    marginBottom: 8,
    color: "#1f2937",
  },
  subtitle: {
    fontSize: 12,
    color: "#6b7280",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    marginBottom: 12,
    color: "#374151",
    borderBottom: "1pt solid #e5e7eb",
    paddingBottom: 6,
  },
  table: {
    width: "100%",
  },
  tableRow: {
    flexDirection: "row",
    borderBottom: "0.5pt solid #f3f4f6",
    paddingVertical: 8,
  },
  tableHeader: {
    backgroundColor: "#f9fafb",
    borderBottom: "1pt solid #e5e7eb",
  },
  tableColLabel: {
    width: "40%",
    paddingRight: 10,
  },
  tableColValue: {
    width: "30%",
  },
  tableColAlt: {
    width: "30%",
    color: "#6b7280",
  },
  tableCellHeader: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    color: "#6b7280",
    textTransform: "uppercase",
  },
  tableCell: {
    fontSize: 11,
  },
  skipped: {
    color: "#9ca3af",
    fontStyle: "italic",
  },
  infoBox: {
    backgroundColor: "#f3e8ff",
    padding: 12,
    borderRadius: 4,
    marginBottom: 16,
  },
  infoText: {
    fontSize: 10,
    color: "#6b21a8",
  },
  notesBox: {
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 4,
  },
  notesText: {
    fontSize: 10,
    color: "#374151",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 9,
    color: "#9ca3af",
    borderTop: "0.5pt solid #e5e7eb",
    paddingTop: 10,
  },
});

interface PDFDocumentProps {
  data: ExportData;
}

export function MeasurementsPDF({ data }: PDFDocumentProps) {
  const { preferences, measurements, tailorNotes } = data;
  const exportDate = new Date(data.exported_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const contextNotes: string[] = [];
  if (preferences.context.binding) {
    contextNotes.push("Client uses chest binding");
  }
  if (preferences.context.tucking) {
    contextNotes.push("Client tucks");
  }
  if (preferences.context.fluctuation) {
    contextNotes.push("Measurements may fluctuate");
  }

  const fitGoalText =
    preferences.fitGoal === "neutral"
      ? "Balanced / neutral fit"
      : preferences.fitGoal === "masc"
      ? "Masculine-leaning fit"
      : "Feminine-leaning fit";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Body Measurements</Text>
          <Text style={styles.subtitle}>Generated {exportDate}</Text>
        </View>

        {(contextNotes.length > 0 || preferences.fitGoal !== "neutral") && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Fit Preferences</Text>
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>Preferred fit: {fitGoalText}</Text>
              {contextNotes.map((note, i) => (
                <Text key={i} style={styles.infoText}>
                  {note}
                </Text>
              ))}
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Measurements</Text>
          <View style={styles.table}>
            <View style={[styles.tableRow, styles.tableHeader]}>
              <View style={styles.tableColLabel}>
                <Text style={styles.tableCellHeader}>Measurement</Text>
              </View>
              <View style={styles.tableColValue}>
                <Text style={styles.tableCellHeader}>
                  {preferences.unit === "cm" ? "Centimeters" : "Inches"}
                </Text>
              </View>
              <View style={styles.tableColAlt}>
                <Text style={styles.tableCellHeader}>
                  {preferences.unit === "cm" ? "Inches" : "Centimeters"}
                </Text>
              </View>
            </View>

            {quickModeSteps.map((step) => {
              const measurement = measurements[step.key];
              const primaryValue = formatMeasurement(
                measurement.value,
                preferences.unit
              );
              const altUnit = preferences.unit === "cm" ? "in" : "cm";
              const altValue = measurement.value
                ? formatMeasurement(
                    convertMeasurement(
                      measurement.value,
                      preferences.unit,
                      altUnit
                    ),
                    altUnit
                  )
                : "—";

              return (
                <View key={step.key} style={styles.tableRow}>
                  <View style={styles.tableColLabel}>
                    <Text style={styles.tableCell}>
                      {tailorTerms[step.key as MeasurementKey]}
                    </Text>
                  </View>
                  <View style={styles.tableColValue}>
                    <Text
                      style={[
                        styles.tableCell,
                        measurement.skipped ? styles.skipped : {},
                      ]}
                    >
                      {measurement.skipped ? "Not provided" : primaryValue}
                    </Text>
                  </View>
                  <View style={styles.tableColAlt}>
                    <Text style={styles.tableCell}>
                      {measurement.skipped ? "" : altValue}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {tailorNotes && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Additional Notes</Text>
            <View style={styles.notesBox}>
              <Text style={styles.notesText}>{tailorNotes}</Text>
            </View>
          </View>
        )}

        <Text style={styles.footer}>
          Generated by Trans-aware Measurement Kit • Schema v{data.schema_version}
        </Text>
      </Page>
    </Document>
  );
}
