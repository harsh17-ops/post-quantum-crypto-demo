"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { checkBackendStatus } from "@/lib/api";
import { Loader2, CheckCircle2, XCircle } from 'lucide-react';

export default function TestBackendPage() {
  const [status, setStatus] = useState<{
    isAlive: boolean;
    backend?: string;
    error?: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckStatus = async () => {
    setIsLoading(true);
    const result = await checkBackendStatus();
    setStatus(result);
    setIsLoading(false);
  };

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-2xl px-4">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Backend Status Checker</h1>
        <p className="mb-8 text-muted-foreground">
          Verify that your FastAPI backend is running and accessible.
        </p>

        <Button
          onClick={handleCheckStatus}
          disabled={isLoading}
          size="lg"
          className="bg-primary hover:bg-primary/90"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Checking...
            </>
          ) : (
            "Check Backend Status"
          )}
        </Button>

        {status && (
          <Card className="mt-8 border-border">
            <CardHeader>
              <div className="flex items-center gap-3">
                {status.isAlive ? (
                  <>
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                    <CardTitle>Backend is Alive</CardTitle>
                  </>
                ) : (
                  <>
                    <XCircle className="h-6 w-6 text-red-600" />
                    <CardTitle>Backend is Unreachable</CardTitle>
                  </>
                )}
              </div>
              <CardDescription>
                {status.isAlive
                  ? "Your FastAPI backend is running and ready to serve requests."
                  : "The backend endpoint is not responding. Make sure it's running."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {status.isAlive && status.backend && (
                <div>
                  <p className="text-sm font-semibold text-foreground">Backend Type</p>
                  <p className="text-sm text-muted-foreground">{status.backend}</p>
                </div>
              )}
              {status.error && (
                <div>
                  <p className="text-sm font-semibold text-foreground">Error Details</p>
                  <p className="text-sm text-red-600">{status.error}</p>
                </div>
              )}
              <div className="rounded-lg bg-muted p-4">
                <p className="text-xs font-mono text-muted-foreground">
                  Endpoint: http://localhost:8000/api/status
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
