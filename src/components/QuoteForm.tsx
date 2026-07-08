"use client";

import { useState, useTransition } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Loader2 } from "lucide-react";
import { houseServices, upholsteryServices } from "@/content/services";
import { locations } from "@/content/locations";

const QuoteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Phone is required"),
  email: z.string().email("Valid email").optional().or(z.literal("")),
  serviceType: z.enum(["house", "upholstery"]),
  serviceSubtype: z.string().min(1, "Select a service"),
  city: z.string().min(1, "Select your city"),
  homeSize: z.string().optional(),
  itemDetails: z.string().optional(),
  preferredDate: z.string().optional(),
  preferredTime: z
    .enum(["morning", "afternoon", "evening", "flexible"])
    .optional()
    .or(z.literal("")),
  notes: z.string().max(500).optional(),
});

type QuoteValues = z.infer<typeof QuoteSchema>;

interface QuoteFormProps {
  defaultService?: "house" | "upholstery";
}

type Status = "idle" | "submitting" | "success" | "error";

export function QuoteForm({ defaultService = "house" }: QuoteFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<QuoteValues>({
    resolver: zodResolver(QuoteSchema),
    defaultValues: { serviceType: defaultService, preferredTime: "" },
  });

  const serviceType = watch("serviceType");

  const onSubmit: SubmitHandler<QuoteValues> = (data) => {
    setStatus("submitting");
    startTransition(async () => {
      try {
        const res = await fetch("/api/booking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("success");
        reset();
      } catch {
        setStatus("error");
      }
    });
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-5">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{ background: "var(--brand-fixed)", color: "var(--brand-deep)" }}
        >
          <Check size={26} strokeWidth={2.2} aria-hidden />
        </div>
        <h3 className="text-display text-[28px] md:text-[32px] leading-[1.15]">
          Thanks — we&apos;ll be in touch within the hour.
        </h3>
        <p className="text-[16px] text-ink-soft leading-[1.65] max-w-md">
          Our team typically responds within an hour during business hours (Mon–Sat 8 AM–5 PM). For
          urgent same-day needs, call us directly at{" "}
          <a
            href="tel:+15551234567"
            className="font-semibold text-brand-deep hover:text-brand tnum underline underline-offset-4"
          >
            (555) 123-4567
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-[12px] text-muted uppercase tracking-[0.14em] font-semibold underline underline-offset-4 hover:text-brand"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const subservices = serviceType === "upholstery" ? upholsteryServices : houseServices;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 md:grid-cols-2 gap-5"
      noValidate
    >
      <div>
        <label htmlFor="name" className="field-label">
          Full name <span className="text-brand">*</span>
        </label>
        <input id="name" {...register("name")} className="field" autoComplete="name" />
        {errors.name && <p className="mt-1.5 text-[12px] text-error">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="field-label">
          Phone <span className="text-brand">*</span>
        </label>
        <input id="phone" type="tel" {...register("phone")} className="field" autoComplete="tel" />
        {errors.phone && <p className="mt-1.5 text-[12px] text-error">{errors.phone.message}</p>}
      </div>

      <div className="md:col-span-2">
        <label htmlFor="email" className="field-label">
          Email{" "}
          <span className="text-muted normal-case tracking-normal text-[11px] font-normal">
            (optional)
          </span>
        </label>
        <input id="email" type="email" {...register("email")} className="field" autoComplete="email" />
      </div>

      <div>
        <label htmlFor="serviceType" className="field-label">
          Service type <span className="text-brand">*</span>
        </label>
        <select id="serviceType" {...register("serviceType")} className="field">
          <option value="house">House cleaning</option>
          <option value="upholstery">Upholstery / Carpet / Mattress</option>
        </select>
      </div>

      <div>
        <label htmlFor="serviceSubtype" className="field-label">
          Specific service <span className="text-brand">*</span>
        </label>
        <select id="serviceSubtype" {...register("serviceSubtype")} className="field">
          <option value="">Select…</option>
          {subservices.map((s) => (
            <option key={s.key} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
        {errors.serviceSubtype && (
          <p className="mt-1.5 text-[12px] text-error">{errors.serviceSubtype.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="city" className="field-label">
          City <span className="text-brand">*</span>
        </label>
        <select id="city" {...register("city")} className="field">
          <option value="">Select…</option>
          {locations.map((l) => (
            <option key={l.slug} value={l.city}>
              {l.city}
            </option>
          ))}
          <option value="other">Other (tell us in notes)</option>
        </select>
        {errors.city && <p className="mt-1.5 text-[12px] text-error">{errors.city.message}</p>}
      </div>

      {serviceType === "house" ? (
        <div>
          <label htmlFor="homeSize" className="field-label">
            Home size{" "}
            <span className="text-muted normal-case tracking-normal text-[11px] font-normal">
              (optional)
            </span>
          </label>
          <input
            id="homeSize"
            {...register("homeSize")}
            className="field"
            placeholder="e.g. 3 bed / 2 bath / 2,200 sq ft"
          />
        </div>
      ) : (
        <div>
          <label htmlFor="itemDetails" className="field-label">
            Items to clean{" "}
            <span className="text-muted normal-case tracking-normal text-[11px] font-normal">
              (optional)
            </span>
          </label>
          <input
            id="itemDetails"
            {...register("itemDetails")}
            className="field"
            placeholder="e.g. 3-seat sofa + 2 chairs"
          />
        </div>
      )}

      <div>
        <label htmlFor="preferredDate" className="field-label">
          Preferred date{" "}
          <span className="text-muted normal-case tracking-normal text-[11px] font-normal">
            (optional)
          </span>
        </label>
        <input id="preferredDate" type="date" {...register("preferredDate")} className="field" />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="preferredTime" className="field-label">
          Preferred time{" "}
          <span className="text-muted normal-case tracking-normal text-[11px] font-normal">
            (optional)
          </span>
        </label>
        <select id="preferredTime" {...register("preferredTime")} className="field">
          <option value="">No preference</option>
          <option value="morning">Morning (8–11 AM)</option>
          <option value="afternoon">Afternoon (11 AM–2 PM)</option>
          <option value="evening">Evening (2–5 PM)</option>
          <option value="flexible">Flexible</option>
        </select>
      </div>

      <div className="md:col-span-2">
        <label htmlFor="notes" className="field-label">
          Notes{" "}
          <span className="text-muted normal-case tracking-normal text-[11px] font-normal">
            (optional)
          </span>
        </label>
        <textarea
          id="notes"
          {...register("notes")}
          className="field field-textarea"
          placeholder="Anything we should know — pets, allergies, access instructions, special requests?"
          rows={4}
        />
      </div>

      <div className="md:col-span-2 mt-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-primary w-full md:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            "Send my request"
          )}
        </button>
        {status === "error" && (
          <p className="text-[13px] text-error mt-3">
            Something went wrong. Please call us directly at{" "}
            <a href="tel:+15551234567" className="font-semibold underline underline-offset-4">
              (555) 123-4567
            </a>
            .
          </p>
        )}
        <p className="text-[12px] text-muted mt-5 leading-relaxed">
          We respond within an hour during business hours (Mon–Sat 8 AM–5 PM). Your info is used
          only to provide your quote and is never sold.
        </p>
      </div>
    </form>
  );
}
