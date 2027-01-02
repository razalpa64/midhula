"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { CatalogueProduct } from "@/lib/catalogue";
import { formatPrice } from "@/lib/catalogue";

export default function AdminPage() {
  const [products, setProducts] = useState<CatalogueProduct[]>([]);
  const [full, setFull] = useState<Record<string, unknown> | null>(null);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/catalogue")
      .then((r) => r.json())
      .then((data) => {
        setFull(data);
        setProducts(data.products);
      })
      .catch(() => setMsg("Could not load catalogue"));
  }, []);

  const filtered = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (!n) return products;
    return products.filter((p) => p.name.toLowerCase().includes(n) || p.category.toLowerCase().includes(n));
  }, [products, q]);

  const patch = (id: string, next: Partial<CatalogueProduct>) => {
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, ...next } : p)));
  };

  const save = async () => {
    if (!full) return;
    const body = { ...full, products };
    const res = await fetch("/api/catalogue", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setMsg(res.ok ? "Saved." : "Save failed.");
  };

  const csv = () => {
    const rows = [
      ["id", "name", "category", "minPrice", "maxPrice", "unit"].join(","),
      ...products.map((p) =>
        [p.id, `"${p.name.replace(/"/g, '""')}"`, p.category, p.minPrice, p.maxPrice, p.unit].join(",")
      ),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "midhula-catalogue.csv";
    a.click();
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">Midhula Farm Hut</p>
      <h1 className="mt-1 font-display text-2xl font-extrabold">Catalogue admin</h1>
      <p className="mt-2 text-sm text-muted">
        Edit listed prices and availability. Do not invent products. {products.length} rows.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search inventory…"
          className="min-w-[200px] flex-1 rounded-full border border-line px-4 py-2 text-sm"
        />
        <button type="button" onClick={save} className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-on-navy">
          Save
        </button>
        <button type="button" onClick={csv} className="rounded-full border border-line px-4 py-2 text-sm font-semibold">
          Export CSV
        </button>
        <Link href="/shop" className="rounded-full border border-line px-4 py-2 text-sm font-semibold">
          View shop
        </Link>
      </div>
      {msg ? <p className="mt-2 text-sm">{msg}</p> : null}
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="rounded-2xl bg-soft p-4">
          <p className="text-xs text-muted">Products</p>
          <p className="font-display text-2xl font-extrabold">{products.length}</p>
        </div>
        <div className="rounded-2xl bg-soft p-4">
          <p className="text-xs text-muted">Categories</p>
          <p className="font-display text-2xl font-extrabold">
            {new Set(products.map((p) => p.category)).size}
          </p>
        </div>
        <div className="rounded-2xl bg-soft p-4">
          <p className="text-xs text-muted">Price ranges</p>
          <p className="font-display text-2xl font-extrabold">{products.filter((p) => p.hasRange).length}</p>
        </div>
        <div className="rounded-2xl bg-soft p-4">
          <p className="text-xs text-muted">WhatsApp</p>
          <p className="font-display text-lg font-extrabold">8129120437</p>
        </div>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
              <th className="py-2">Name</th>
              <th>Category</th>
              <th>Min</th>
              <th>Max</th>
              <th>Unit</th>
              <th>Availability</th>
              <th>Listed</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-line/70">
                <td className="py-2 pr-2 font-medium">{p.name}</td>
                <td className="pr-2 text-xs">{p.category}</td>
                <td>
                  <input
                    type="number"
                    className="w-20 rounded border border-line px-1 py-1"
                    value={p.minPrice}
                    onChange={(e) =>
                      patch(p.id, {
                        minPrice: Number(e.target.value),
                        hasRange: Number(e.target.value) !== p.maxPrice,
                        price: Number(e.target.value) === p.maxPrice ? Number(e.target.value) : null,
                      })
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    className="w-20 rounded border border-line px-1 py-1"
                    value={p.maxPrice}
                    onChange={(e) =>
                      patch(p.id, {
                        maxPrice: Number(e.target.value),
                        hasRange: p.minPrice !== Number(e.target.value),
                        price: p.minPrice === Number(e.target.value) ? Number(e.target.value) : null,
                      })
                    }
                  />
                </td>
                <td>{p.unit}</td>
                <td>
                  <input
                    className="w-48 rounded border border-line px-1 py-1"
                    value={p.availability}
                    onChange={(e) => patch(p.id, { availability: e.target.value })}
                  />
                </td>
                <td className="whitespace-nowrap text-xs">{formatPrice(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
