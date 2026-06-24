import { TranslatedPageHero } from "@/components/ui/TranslatedPageHero";
import { TermsContent } from "@/components/legal/TermsContent";

export default function TermsPage() {
  return (
    <>
      <TranslatedPageHero pageKey="terms" />
      <TermsContent />
    </>
  );
}
