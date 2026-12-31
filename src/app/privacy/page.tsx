import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Midhula Farm Hut handles the details you share on this website and on WhatsApp.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy">
      <p>
        This site does not ask you to create an account. Your bag is saved in your
        browser (local storage) so you can come back to the same list on this device.
      </p>
      <p>
        If you type a name, place or note in the bag, it is only added to the WhatsApp
        message you send. We do not run a payment gateway or sell your data.
      </p>
      <p>
        WhatsApp is Meta’s service. Once you send a message, their terms apply to that
        chat.
      </p>
    </LegalPage>
  );
}
