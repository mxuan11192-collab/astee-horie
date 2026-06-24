import { TranslatedPageHero } from "@/components/ui/TranslatedPageHero";
import { PrivacyContent } from "@/components/legal/PrivacyContent";

export default function PrivacyPage() {
  return (
    <>
      <TranslatedPageHero pageKey="privacy" />
      <PrivacyContent />
    </>
  );
}
