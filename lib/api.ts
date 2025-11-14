// API helper functions for backend communication
export interface CryptoResult {
  method: string;
  keygen_ms: number;
  encaps_ms: number;
  decaps_ms: number;
  public_key_size: number;
  ciphertext_size: number;
  secret_size: number;
}

export interface ComparisonResponse {
  results: CryptoResult[];
}

// Mock data for fallback when backend is unavailable
const MOCK_DATA: ComparisonResponse = {
  results: [
    {
      method: "X25519",
      keygen_ms: 0.12,
      encaps_ms: 0.06,
      decaps_ms: 0.06,
      public_key_size: 32,
      ciphertext_size: 0,
      secret_size: 32,
    },
    {
      method: "Kyber512",
      keygen_ms: 0.8,
      encaps_ms: 0.7,
      decaps_ms: 0.7,
      public_key_size: 736,
      ciphertext_size: 768,
      secret_size: 32,
    },
  ],
};

export async function fetchComparisonData(
  timeout: number = 5000
): Promise<{ data: ComparisonResponse; isBackendAvailable: boolean; error?: string }> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    const response = await fetch("http://localhost:8000/api/compare", {
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Backend returned status ${response.status}`);
    }

    const data: ComparisonResponse = await response.json();
    return { data, isBackendAvailable: true };
  } catch (error) {
    console.warn("Backend unavailable, using mock data:", error);
    return {
      data: MOCK_DATA,
      isBackendAvailable: false,
      error: error instanceof Error ? error.message : "Backend not reachable",
    };
  }
}

export async function checkBackendStatus(): Promise<{
  isAlive: boolean;
  backend?: string;
  error?: string;
}> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const response = await fetch("http://localhost:8000/api/status", {
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Status check failed with ${response.status}`);
    }

    const data = await response.json();
    return {
      isAlive: true,
      backend: data.backend || "Unknown",
    };
  } catch (error) {
    return {
      isAlive: false,
      error: error instanceof Error ? error.message : "Connection failed",
    };
  }
}
