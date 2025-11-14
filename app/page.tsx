"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ComparisonTable } from "@/components/comparison-table";
import { ComparisonChart } from "@/components/comparison-chart";
import { ResultSummaryCard } from "@/components/result-summary-card";
import { fetchComparisonData, CryptoResult } from "@/lib/api";
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [results, setResults] = useState<CryptoResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isBackendAvailable, setIsBackendAvailable] = useState(true);

  const handleRunComparison = async () => {
    setIsLoading(true);
    setError(null);

    const { data, isBackendAvailable: available, error: err } = await fetchComparisonData();
    
    setResults(data.results);
    setIsBackendAvailable(available);
    setHasRun(true);
    setIsLoading(false);

    if (err) {
      setError(err);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b border-border bg-card py-12">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground">
            Post-Quantum Cryptography Key Exchange Demo
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Compare classical cryptographic key exchange (X25519) with post-quantum key exchange (Kyber-512). 
            Learn why quantum-safe cryptography is essential for protecting long-term encrypted data against future quantum computing threats.
          </p>
          <Button
            onClick={handleRunComparison}
            disabled={isLoading}
            size="lg"
            className="bg-primary hover:bg-primary/90"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Running Comparison...
              </>
            ) : (
              "Run Comparison"
            )}
          </Button>
        </div>
      </section>

      {/* Error State */}
      {error && !isBackendAvailable && (
        <div className="border-b border-amber-200 bg-amber-50 py-4 dark:border-amber-900 dark:bg-amber-950">
          <div className="mx-auto max-w-5xl px-4">
            <p className="text-sm text-amber-800 dark:text-amber-100">
              ⚠️ {error} — Showing mock comparison data for demonstration.
            </p>
          </div>
        </div>
      )}

      {/* Results Section */}
      {hasRun && (
        <section className="py-12">
          <div className="mx-auto max-w-5xl space-y-8 px-4">
            {/* Summary Card */}
            <ResultSummaryCard data={results} isBackendAvailable={isBackendAvailable} />

            {/* Chart */}
            <ComparisonChart data={results} />

            {/* Table */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Detailed Results</h2>
              <ComparisonTable data={results} />
            </div>
          </div>
        </section>
      )}

      {/* Empty State */}
      {!hasRun && (
        <section className="py-16">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <p className="text-muted-foreground">
              Click the button above to run the cryptographic comparison and see the results.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
