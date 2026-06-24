"use client";

import { Button } from "@/components/ui/Button";
import { Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface ApplicationFormProps {
  jobTitle: string;
}

export function ApplicationForm({ jobTitle }: ApplicationFormProps) {
  const t = useTranslations("applicationForm");
  const tf = useTranslations("form");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    formData.append("jobTitle", jobTitle);

    await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    setStatus("success");
    e.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
      <h3 className="text-xl font-bold">
        {t("title")}: {jobTitle}
      </h3>
      <input type="hidden" name="type" value="application" />
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder={tf("name")} className="form-input" />
        <input name="phone" required placeholder={tf("phone")} className="form-input" />
      </div>
      <input name="email" type="email" required placeholder={tf("email")} className="form-input w-full" />
      <textarea name="coverLetter" rows={4} placeholder={t("coverLetter")} className="form-input w-full" />
      <div>
        <label className="mb-2 flex cursor-pointer items-center gap-2 rounded-xl border-2 border-dashed border-primary/30 p-6 text-center hover:border-primary">
          <Upload className="h-5 w-5 text-primary" />
          <span>{t("uploadCv")}</span>
          <input name="cv" type="file" accept=".pdf,.doc,.docx" className="hidden" />
        </label>
      </div>
      <Button type="submit" disabled={status === "loading"} className="w-full">
        {status === "loading" ? tf("sending") : t("submit")}
      </Button>
      {status === "success" && <p className="text-center text-sm text-green-600">{t("success")}</p>}
    </form>
  );
}
