"use client";

const ITEMS = [
  { title: "Farm-bred", body: "Raised in Nooluvally ponds, not trader-passed." },
  { title: "Listed prices", body: "What you see is the list. Live batch on chat." },
  { title: "Pay after confirm", body: "WhatsApp photos and dispatch before you pay." },
  { title: "Oxygen packed", body: "Sealed bags from Chembuchira, Kerala & India." },
];

export function TrustStrip() {
  return (
    <section aria-label="Why buy from the farm" className="border-b border-line bg-page">
      <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-px bg-line md:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.title} className="bg-page px-4 py-4 md:px-6 md:py-5">
            <p className="font-display text-[13px] font-bold md:text-sm">{item.title}</p>
            <p className="mt-1 text-[12px] leading-snug text-muted md:text-[13px]">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
