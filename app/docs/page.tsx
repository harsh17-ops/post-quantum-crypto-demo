import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-4xl space-y-12 px-4">
        <div>
          <h1 className="mb-2 text-4xl font-bold text-foreground">Documentation</h1>
          <p className="text-muted-foreground">
            Comprehensive guide to Post-Quantum Cryptography and this demo application.
          </p>
        </div>

        {/* What is PQC */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">What is Post-Quantum Cryptography?</h2>
          <p className="text-muted-foreground leading-relaxed">
            Post-Quantum Cryptography (PQC) refers to cryptographic algorithms designed to resist attacks from both classical and quantum computers. Traditional cryptographic systems like RSA and ECC rely on mathematical problems that are hard for classical computers but could potentially be solved quickly by quantum computers using Shor's algorithm.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            PQC algorithms are based on different mathematical problems that are believed to be hard even for quantum computers, such as lattice problems, multivariate polynomial problems, or hash-based problems.
          </p>
        </section>

        {/* Why Kyber */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Why Kyber was Selected by NIST</h2>
          <p className="text-muted-foreground leading-relaxed">
            In August 2022, NIST (National Institute of Standards and Technology) standardized Kyber as one of the first post-quantum cryptographic algorithms for key encapsulation. The decision was based on:
          </p>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-primary">✓</span>
              <span><strong>Security:</strong> Proven resistance to known quantum and classical attacks</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">✓</span>
              <span><strong>Performance:</strong> Efficient key generation and encapsulation</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">✓</span>
              <span><strong>Key sizes:</strong> Reasonable balance between security and practicality</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">✓</span>
              <span><strong>Adoption:</strong> Strong industry support and implementation availability</span>
            </li>
          </ul>
        </section>

        {/* X25519 vs Kyber */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">X25519 vs Kyber-512</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg">X25519</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p><strong className="text-foreground">Type:</strong> Elliptic Curve Diffie-Hellman (ECDH)</p>
                <p><strong className="text-foreground">Key Size:</strong> 32 bytes</p>
                <p><strong className="text-foreground">Security:</strong> Classical only (not quantum-safe)</p>
                <p><strong className="text-foreground">Speed:</strong> Very fast</p>
                <p><strong className="text-foreground">Use:</strong> Current standard for ephemeral key exchange</p>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg">Kyber-512</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p><strong className="text-foreground">Type:</strong> Lattice-based Key Encapsulation</p>
                <p><strong className="text-foreground">Public Key:</strong> 736 bytes</p>
                <p><strong className="text-foreground">Security:</strong> Quantum-resistant</p>
                <p><strong className="text-foreground">Speed:</strong> Slower than X25519</p>
                <p><strong className="text-foreground">Use:</strong> Future-proof key exchange</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* How This Project Works */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">How This Project Works</h2>
          <div className="space-y-3">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-semibold text-foreground">1. Frontend Request</p>
              <p className="text-sm text-muted-foreground">User clicks "Run Comparison" button on the home page</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-semibold text-foreground">2. Backend Execution</p>
              <p className="text-sm text-muted-foreground">FastAPI backend executes X25519 and Kyber-512 algorithms</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-semibold text-foreground">3. Performance Metrics</p>
              <p className="text-sm text-muted-foreground">Backend measures keygen, encapsulation, and decapsulation times</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-semibold text-foreground">4. Data Visualization</p>
              <p className="text-sm text-muted-foreground">Results are displayed in table, chart, and summary card formats</p>
            </div>
          </div>
        </section>

        {/* API Schema */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">API Schema</h2>
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg">GET /api/compare</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Response (200 OK)</p>
                <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs text-muted-foreground font-mono">
{`{
  "results": [
    {
      "method": "X25519",
      "keygen_ms": 0.12,
      "encaps_ms": 0.06,
      "decaps_ms": 0.06,
      "public_key_size": 32,
      "ciphertext_size": 0,
      "secret_size": 32
    },
    {
      "method": "Kyber512",
      "keygen_ms": 0.8,
      "encaps_ms": 0.7,
      "decaps_ms": 0.7,
      "public_key_size": 736,
      "ciphertext_size": 768,
      "secret_size": 32
    }
  ]
}`}
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg">GET /api/status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Response (200 OK)</p>
                <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs text-muted-foreground font-mono">
{`{
  "backend": "liboqs" | "pqcrypto",
  "status": "healthy"
}`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Running the Project */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">How to Run</h2>

          <div>
            <h3 className="mb-2 font-semibold text-foreground">Frontend Setup</h3>
            <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs text-muted-foreground font-mono">
{`# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000`}
            </pre>
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-foreground">Backend Setup</h3>
            <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs text-muted-foreground font-mono">
{`# Install FastAPI dependencies
pip install fastapi uvicorn liboqs

# Run backend server
uvicorn main:app --reload --port 8000

# Backend should be running at http://localhost:8000`}
            </pre>
          </div>
        </section>

        {/* Use Cases */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Real-World Use Cases</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">🏦 Financial Services</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Protecting long-term encrypted records and blockchain transactions from future quantum attacks.
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">🏥 Healthcare</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Securing sensitive patient data that must remain confidential for decades.
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">🛡️ Government & Defense</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Protecting classified information against advanced persistent threats.
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">🔐 Infrastructure</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Securing critical infrastructure communications and control systems.
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex gap-4 border-t border-border pt-8">
          <Link href="/" className="text-primary hover:underline">
            ← Back to Demo
          </Link>
          <Link href="/test-backend" className="text-primary hover:underline">
            Test Backend →
          </Link>
        </div>
      </div>
    </main>
  );
}
