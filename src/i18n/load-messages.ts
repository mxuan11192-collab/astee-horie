import type { Locale } from "./config";

export async function loadMessages(locale: Locale) {
  switch (locale) {
    case "en":
      return (await import("../../messages/en.json")).default;
    case "ja":
      return (await import("../../messages/ja.json")).default;
    default:
      return (await import("../../messages/vi.json")).default;
  }
}
