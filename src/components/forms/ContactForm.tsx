"use client";

import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { Button } from "@/components/ui/Button";
import { company } from "@/lib/data";
import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface ContactFormProps {
  id?: string;
  showQuoteFields?: boolean;
}

export function ContactForm({ id, showQuoteFields = false }: ContactFormProps) {
  const t = useTranslations("form");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  if (showQuoteFields) {
    return <QuoteRequestForm id={id} source="contact_page" />;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      if (res.ok) {
        setStatus("success");
        e.currentTarget.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800"
    >
      <h3 className="text-xl font-bold text-foreground">{t("title")}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder={t("name")} className="form-input" />
        <input name="phone" required placeholder={t("phone")} className="form-input" />
      </div>
      <input name="email" type="email" required placeholder={t("email")} className="form-input" />
      <textarea name="message" required rows={4} placeholder={t("message")} className="form-input" />
      <Button type="submit" disabled={status === "loading"} className="w-full">
        <Send className="h-4 w-4" />
        {status === "loading" ? t("sending") : t("sendRequest")}
      </Button>
      {status === "success" && <p className="text-center text-sm text-green-600">{t("success")}</p>}
      {status === "error" && (
        <p className="text-center text-sm text-red-600">
          {t("error")} {company.contact.hotline}
        </p>
      )}
    </form>
  );
}
