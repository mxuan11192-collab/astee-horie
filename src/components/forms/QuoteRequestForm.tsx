"use client";

import { QuoteSuccessModal } from "@/components/forms/QuoteSuccessModal";
import { company } from "@/lib/data";
import { PROJECT_TYPES } from "@/lib/quote/types";
import { FileUp } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";

interface QuoteRequestFormProps {
  id?: string;
  compact?: boolean;
  source?: string;
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="catalogue-field-label">{children}</label>;
}

export function QuoteRequestForm({ id, compact = false, source = "website" }: QuoteRequestFormProps) {
  const t = useTranslations("quoteForm");
  const locale = useLocale();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [fileNames, setFileNames] = useState<string[]>([]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorKey(null);

    const formData = new FormData(e.currentTarget);
    formData.set("locale", locale);
    formData.set("source", source);

    const fileInput = fileInputRef.current;
    if (fileInput?.files?.length) {
      formData.delete("files");
      Array.from(fileInput.files).forEach((file) => formData.append("files", file));
    }

    try {
      const res = await fetch("/api/quote", { method: "POST", body: formData });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (res.ok && data.success) {
        setStatus("success");
        setShowSuccess(true);
        e.currentTarget.reset();
        setFileNames([]);
        if (fileInput) fileInput.value = "";
      } else {
        setStatus("error");
        setErrorKey(data.message ?? "error");
      }
    } catch {
      setStatus("error");
      setErrorKey("error");
    }
  }

  function handleFileChange() {
    const files = fileInputRef.current?.files;
    setFileNames(files ? Array.from(files).map((f) => f.name) : []);
  }

  const gridClass = compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2";

  return (
    <>
      <form
        id={id}
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-border/60 bg-white/90 p-6 shadow-lg backdrop-blur-sm md:p-8"
      >
        <header className="border-b border-border/50 pb-5 text-center sm:text-left">
          <h3 className="catalogue-quote-title text-3xl font-semibold md:text-4xl">{t("title")}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t("description")}</p>
        </header>

        <div className={gridClass}>
          <div>
            <FieldLabel>{t("labels.name")}</FieldLabel>
            <input name="name" required className="form-input" />
          </div>
          <div>
            <FieldLabel>{t("labels.company")}</FieldLabel>
            <input name="company" className="form-input" />
          </div>
          <div>
            <FieldLabel>{t("labels.country")}</FieldLabel>
            <input name="country" className="form-input" />
          </div>
          <div>
            <FieldLabel>{t("labels.phone")}</FieldLabel>
            <input name="phone" required type="tel" className="form-input" />
          </div>
        </div>

        <div>
          <FieldLabel>{t("labels.email")}</FieldLabel>
          <input name="email" type="email" required className="form-input" />
        </div>

        <div>
          <FieldLabel>{t("labels.projectType")}</FieldLabel>
          <select name="projectType" className="form-input" defaultValue="">
            <option value="" disabled>
              —
            </option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(`projectTypes.${type}`)}
              </option>
            ))}
          </select>
        </div>

        <div className={gridClass}>
          <div>
            <FieldLabel>{t("labels.area")}</FieldLabel>
            <input name="area" type="text" inputMode="decimal" className="form-input" />
          </div>
          <div>
            <FieldLabel>{t("labels.quantity")}</FieldLabel>
            <input name="quantity" className="form-input" />
          </div>
          <div>
            <FieldLabel>{t("labels.colors")}</FieldLabel>
            <input name="colors" className="form-input" />
          </div>
          <div>
            <FieldLabel>{t("labels.budget")}</FieldLabel>
            <input name="budget" className="form-input" />
          </div>
        </div>

        <div>
          <FieldLabel>{t("labels.timeline")}</FieldLabel>
          <input name="timeline" className="form-input" />
        </div>

        <div>
          <FieldLabel>{t("labels.requirements")}</FieldLabel>
          <textarea
            name="requirements"
            rows={compact ? 3 : 4}
            placeholder={t("requirementsPlaceholder")}
            className="form-input"
          />
        </div>

        <div className="rounded-xl border border-dashed border-border bg-surface/40 p-4">
          <FieldLabel>{t("uploadLabel")}</FieldLabel>
          <p className="mt-1 text-xs text-muted">{t("uploadTypes")}</p>
          <p className="text-xs font-medium text-primary-dark">{t("uploadMaxSize")}</p>
          <input
            ref={fileInputRef}
            type="file"
            name="files"
            multiple
            accept=".pdf,.jpg,.jpeg,.png,.dwg,.dxf,.zip"
            onChange={handleFileChange}
            className="hidden"
            id={`${id ?? "quote"}-files`}
          />
          <label
            htmlFor={`${id ?? "quote"}-files`}
            className="mt-3 flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 transition-colors hover:border-primary"
          >
            <FileUp className="h-5 w-5 shrink-0 text-primary" />
            <span className="text-sm text-muted">
              {fileNames.length > 0 ? fileNames.join(", ") : t("uploadChoose")}
            </span>
          </label>
        </div>

        <button type="submit" disabled={status === "loading"} className="catalogue-submit-btn">
          {status === "loading" ? t("sending") : t("submit")}
        </button>

        {status === "error" && (
          <p className="text-center text-sm text-red-700">
            {t(errorKey === "max_size" ? "errorMaxSize" : errorKey === "invalid_type" ? "errorFileType" : "error")}
            {company.contact.hotlineDisplay || company.contact.hotline}
          </p>
        )}
      </form>

      <QuoteSuccessModal open={showSuccess} onClose={() => setShowSuccess(false)} />
    </>
  );
}
