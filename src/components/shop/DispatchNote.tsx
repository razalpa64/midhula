import Link from "next/link";

// Delivery, dispatch and DOA terms, shown beside buy buttons. These match /shipping and /returns.
// No delivery charge or dispatch schedule is invented here: both are confirmed with the batch.
export function DispatchNote({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-2xl bg-soft p-3 text-[12px] leading-relaxed text-muted ${className}`}>
      <ul className="space-y-1">
        <li>Totals are listed rates × quantity. The farm confirms the final rate for your batch on WhatsApp.</li>
        <li>Delivery is not in the listed price. The farm quotes the charge with your batch.</li>
        <li>Dispatch day is confirmed on WhatsApp before you pay. Live fish travel in oxygen-sealed bags.</li>
        <li>Dead-on-arrival (DOA) cover is agreed on WhatsApp before you pay.</li>
      </ul>
      <p className="mt-2">
        <Link href="/shipping" className="font-semibold text-navy underline underline-offset-2">
          Dispatch &amp; delivery
        </Link>
        {" · "}
        <Link href="/returns" className="font-semibold text-navy underline underline-offset-2">
          Returns &amp; DOA
        </Link>
      </p>
    </div>
  );
}
