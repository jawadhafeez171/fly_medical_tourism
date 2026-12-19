"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { enquirySchema, interests, timings, type Enquiry } from "@/lib/enquiry";
import { Turnstile } from "./Turnstile";

type ServiceOption = { slug: string; name: string; area: "medical" | "dental" };
type Failure = "failed" | "unavailable" | "challenge";
type ContactField = "name" | "country" | "email" | "phone" | "message" | "consent";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.875rem] font-semibold text-navy lg:text-[0.9375rem]">{label}</label>
      {hint && <p id={`${id}-hint`} className="caption mb-2">{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-base font-medium text-[#b42318]">{error}</p>}
    </div>
  );
}

export function EnquiryForm({ services, initial }: { services: ServiceOption[]; initial: Pick<Enquiry, "interest" | "service"> }) {
  const t = useTranslations("enquiry");
  const [step, setStep] = useState<1 | 2>(1);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [token, setToken] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const { register, handleSubmit, setValue, control, formState: { errors, isSubmitting } } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { ...initial, timing: "unsure", name: "", country: "", email: "", phone: "", message: "", consent: false, website: "" },
  });
  const interest = useWatch({ control, name: "interest" });

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    // The sticky header can cover the heading, so bring the whole panel into view.
    heading.current?.parentElement?.scrollIntoView({ block: "start" });
  }, [step, sentTo]);

  const go = (next: 1 | 2) => {
    moved.current = true;
    setStep(next);
  };

  const send = async (enquiry: Enquiry) => {
    setFailure(null);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...enquiry, token: token || undefined }),
      });
      if (response.ok) {
        moved.current = true;
        setSentTo(enquiry.email);
        return;
      }
      setFailure(response.status === 503 ? "unavailable" : response.status === 403 ? "challenge" : "failed");
    } catch {
      setFailure("failed");
    }
  };

  if (sentTo) {
    return (
      <div role="status" className="scroll-mt-28">
        <h2 ref={heading} tabIndex={-1} className="outline-none">{t("sentTitle")}</h2>
        <p className="mt-4">{t("sentText", { email: sentTo })}</p>
      </div>
    );
  }

  const errorFor = (name: ContactField) => {
    const key = errors[name]?.message;
    return key && t.has(`errors.${key}` as "errors.name") ? t(`errors.${key}` as "errors.name") : undefined;
  };
  const a11y = (name: ContactField, hint = false) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": [hint && `${name}-hint`, errors[name] && `${name}-error`].filter(Boolean).join(" ") || undefined,
  });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 1) go(2);
    else void handleSubmit(send)(event);
  };

  return (
    <form noValidate className="scroll-mt-28" onSubmit={submit}>
      <p className="caption">{t("step", { step })}</p>
      <div aria-hidden="true" className="mt-2 h-1 overflow-hidden rounded-full bg-line">
        <div className={`h-full rounded-full bg-teal transition-[width] duration-500 ${step === 1 ? "w-1/2" : "w-full"}`} />
      </div>
      <h2 ref={heading} tabIndex={-1} className="mt-6 outline-none">{step === 1 ? t("interest") : t("contact")}</h2>

      {step === 1 ? (
        <div key="plans" className="mt-6 space-y-6">
          <fieldset>
            <legend className="sr-only">{t("interest")}</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {interests.map((value) => (
                <label key={value} className="flex cursor-pointer items-center gap-3 rounded-btn border border-muted p-4 text-base font-semibold text-navy leading-tight transition-colors has-checked:border-teal has-checked:bg-mint has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy">
                  <input type="radio" value={value} className="size-5 shrink-0 accent-teal" {...register("interest", { onChange: () => setValue("service", "") })} />
                  {t(value)}
                </label>
              ))}
            </div>
          </fieldset>
          {interest === "medical" && (
            <Field id="service" label={t("service")}>
              <select id="service" className="field" {...register("service")}>
                <option value="">{t("serviceUnsure")}</option>
                {services.filter((s) => s.area === "medical").map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </Field>
          )}
          <Field id="timing" label={t("timing")}>
            <select id="timing" className="field" {...register("timing")}>
              {timings.map((value) => <option key={value} value={value}>{t(`timings.${value}`)}</option>)}
            </select>
          </Field>
          <button type="submit" className="btn btn-primary w-full">{t("continue")}</button>
        </div>
      ) : (
        <div key="contact" className="mt-6 space-y-5">
          <Field id="name" label={t("name")} error={errorFor("name")}>
            <input className="field" autoComplete="name" {...a11y("name")} {...register("name")} />
          </Field>
          <Field id="country" label={t("country")} error={errorFor("country")}>
            <input className="field" autoComplete="country-name" {...a11y("country")} {...register("country")} />
          </Field>
          <Field id="email" label={t("email")} error={errorFor("email")}>
            <input className="field" type="email" autoComplete="email" {...a11y("email")} {...register("email")} />
          </Field>
          <Field id="phone" label={t("phone")} error={errorFor("phone")}>
            <input className="field" type="tel" autoComplete="tel" {...a11y("phone")} {...register("phone")} />
          </Field>
          <Field id="message" label={t("message")} hint={t("messageHint")} error={errorFor("message")}>
            <textarea rows={3} className="field" {...a11y("message", true)} {...register("message")} />
          </Field>
          <div hidden>
            <input tabIndex={-1} autoComplete="off" aria-hidden="true" {...register("website")} />
          </div>
          <div>
            <label className="flex cursor-pointer gap-3 text-base">
              <input type="checkbox" className="mt-1 size-5 shrink-0 accent-teal" {...a11y("consent")} {...register("consent")} />
              {t("consent")}
            </label>
            {errorFor("consent") && <p id="consent-error" className="mt-1.5 text-base font-medium text-[#b42318]">{errorFor("consent")}</p>}
          </div>
          {siteKey && <Turnstile siteKey={siteKey} onToken={setToken} />}
          {failure && <p role="alert" className="rounded-xl bg-[#fdecea] p-4 font-medium text-[#8f1d14]">{t(failure)}</p>}
          <div className="flex gap-3">
            <button type="button" onClick={() => go(1)} className="btn btn-outline">{t("back")}</button>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary flex-1">{isSubmitting ? t("sending") : t("submit")}</button>
          </div>
        </div>
      )}
    </form>
  );
}
