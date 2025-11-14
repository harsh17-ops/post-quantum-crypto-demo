import { CryptoResult } from "@/lib/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ResultSummaryCardProps {
  data: CryptoResult[];
  isBackendAvailable: boolean;
}

export function ResultSummaryCard({
  data,
  isBackendAvailable,
}: ResultSummaryCardProps) {
  const x25519 = data.find((d) => d.method === "X25519");
  const kyber = data.find((d) => d.method === "Kyber512");

  const keygenDiff = kyber && x25519 ? (kyber.keygen_ms / x25519.keygen_ms).toFixed(1) : 0;
  const keySizeDiff = kyber && x25519 ? (kyber.public_key_size / x25519.public_key_size).toFixed(0) : 0;

  return (
    <Card className="border-border shadow-md">
      <CardHeader>
        <CardTitle>Key Insights</CardTitle>
        {!isBackendAvailable && (
          <CardDescription className="text-amber-600">
            Backend not reachable — showing mock comparison data
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">
            🔐 Kyber is Quantum-Safe
          </p>
          <p className="text-sm text-muted-foreground">
            Kyber-512 is resistant to quantum computing attacks and was selected by NIST as a standardized post-quantum algorithm.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">
            ⚡ X25519 is Faster
          </p>
          <p className="text-sm text-muted-foreground">
            X25519 keygen is ~{keygenDiff}x faster than Kyber, but offers no quantum protection.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">
            📦 Kyber Has Larger Keys
          </p>
          <p className="text-sm text-muted-foreground">
            Kyber public keys are ~{keySizeDiff}x larger ({kyber?.public_key_size} bytes vs {x25519?.public_key_size} bytes), reflecting the trade-off for quantum safety.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">
            🔄 Kyber Uses Encapsulation
          </p>
          <p className="text-sm text-muted-foreground">
            Unlike X25519, Kyber uses key encapsulation mechanism (KEM) producing separate ciphertexts and secrets.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
