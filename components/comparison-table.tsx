import { CryptoResult } from "@/lib/api";

interface ComparisonTableProps {
  data: CryptoResult[];
}

export function ComparisonTable({ data }: ComparisonTableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-border shadow-md">
      <table className="w-full text-sm">
        <thead className="border-b border-border bg-muted">
          <tr>
            <th className="px-6 py-4 text-left font-semibold">Algorithm</th>
            <th className="px-6 py-4 text-left font-semibold">Keygen (ms)</th>
            <th className="px-6 py-4 text-left font-semibold">
              Encapsulation (ms)
            </th>
            <th className="px-6 py-4 text-left font-semibold">
              Decapsulation (ms)
            </th>
            <th className="px-6 py-4 text-left font-semibold">
              Public Key Size
            </th>
            <th className="px-6 py-4 text-left font-semibold">
              Ciphertext Size
            </th>
            <th className="px-6 py-4 text-left font-semibold">
              Secret Size
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              className="border-b border-border transition-colors hover:bg-muted/50"
            >
              <td className="px-6 py-4 font-medium">{row.method}</td>
              <td className="px-6 py-4">{row.keygen_ms.toFixed(2)}</td>
              <td className="px-6 py-4">{row.encaps_ms.toFixed(2)}</td>
              <td className="px-6 py-4">{row.decaps_ms.toFixed(2)}</td>
              <td className="px-6 py-4">{row.public_key_size} bytes</td>
              <td className="px-6 py-4">
                {row.ciphertext_size === 0 ? "N/A" : `${row.ciphertext_size} bytes`}
              </td>
              <td className="px-6 py-4">{row.secret_size} bytes</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
