"use client";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export function FloatingLanguageSwitcher() {
  return (
    <div className="fixed bottom-24 left-4 z-50 hidden md:block">
      <LanguageSwitcher variant="floating" />
    </div>
  );
}
