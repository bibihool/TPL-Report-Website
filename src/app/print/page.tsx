"use client";

import HomePage from "../page";
import BackgroundPage from "../background/page";
import LanguageElementsPage from "../language-elements/page";
import SampleApplicationPage from "../sample-application/page";
import ShortTrainingPage from "../short-training/page";
import IntegrityReferencesPage from "../integrity-references/page";

export default function PrintAllReportPage() {
  return (
    <div>
      <div className="callout no-print" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <strong>Softcopy PDF Compilation View:</strong> All five report pages are combined below with print page breaks.
        </div>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          Print / Save as PDF
        </button>
      </div>

      <HomePage />
      <div className="print-section-break" />
      <BackgroundPage />
      <div className="print-section-break" />
      <LanguageElementsPage />
      <div className="print-section-break" />
      <SampleApplicationPage />
      <div className="print-section-break" />
      <ShortTrainingPage />
      <div className="print-section-break" />
      <IntegrityReferencesPage />
    </div>
  );
}
