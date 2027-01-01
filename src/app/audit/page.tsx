import type { Metadata } from "next";
import audit from "@/data/catalogue-audit.json";

// Internal verification page. Not for search engines.
export const metadata: Metadata = {
  title: "Inventory verification",
  robots: { index: false, follow: false },
};

export default function AuditPage() {
  return (
    <div className="mx-auto max-w-[800px] px-4 py-10">
      <h1 className="font-display text-2xl font-extrabold">Inventory verification</h1>
      <p className="mt-2 text-sm">
        Status: <strong>{audit.overallVerificationStatus}</strong>
      </p>
      <p className="mt-1 text-sm text-muted">{audit.note}</p>
      <p className="mt-2 text-sm">
        Products {audit.importedProductCount}/{audit.sourceProductCount} · Categories{" "}
        {audit.importedCategoryCount}/{audit.sourceCategoryCount}
      </p>
      <table className="mt-6 w-full text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs uppercase text-muted">
            <th className="py-2">Category</th>
            <th>Expected</th>
            <th>Imported</th>
            <th>Missing</th>
          </tr>
        </thead>
        <tbody>
          {audit.categories.map((c) => (
            <tr key={c.category} className="border-b border-line/70">
              <td className="py-2">{c.category}</td>
              <td>{c.expected}</td>
              <td>{c.imported}</td>
              <td>{c.missing.length ? c.missing.join(", ") : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
