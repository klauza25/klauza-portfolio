"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

const fields = [
  { name: "name", label: "Nom complet", type: "text", placeholder: "Votre nom", required: true },
  { name: "email", label: "Email", type: "email", placeholder: "vous@exemple.com", required: true },
  { name: "subject", label: "Sujet", type: "text", placeholder: "De quoi souhaitez-vous parler ?", required: true },
];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Une erreur est survenue.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible d'envoyer le message.");
      setStatus("error");
    }
  }

  return (
    <div className="glass rounded-3xl p-7 sm:p-10">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-bold text-white">Message envoyé !</h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Merci pour votre message. Je vous réponds dès que possible — en général sous 24 à 48 heures.
            </p>
            <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-8 !py-3">
              Envoyer un autre message
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="space-y-5">
              {fields.map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                    {field.label} <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    required={field.required}
                    placeholder={field.placeholder}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-300 focus:border-violet-400/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/10"
                  />
                </div>
              ))}
              <div>
                <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Message <span className="text-violet-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Parlez-moi de votre projet, de votre besoin ou simplement d'une idée..."
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-300 focus:border-violet-400/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/10"
                />
              </div>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Site web</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              {status === "error" && (
                <p className="flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-400/[0.06] px-4 py-3 text-sm text-rose-200">
                  <TriangleAlert className="h-4 w-4 shrink-0" /> {error}
                </p>
              )}

              <button type="submit" disabled={status === "loading"} className="btn-primary group w-full disabled:cursor-not-allowed disabled:opacity-70">
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Envoyer le message
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
              <p className="text-center text-xs text-slate-500">
                Vos informations restent confidentielles et ne sont utilisées que pour répondre à votre demande.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
