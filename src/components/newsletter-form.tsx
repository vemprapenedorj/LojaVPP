"use client";

import { ArrowRight, Check } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p
        className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-6 py-3.5 text-sm font-semibold text-primary"
        role="status"
      >
        <Check size={18} weight="bold" aria-hidden="true" />
        Obrigada! Anotamos seu contato para as próximas novidades.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-lg">
      <label htmlFor="newsletter-email" className="sr-only">
        Seu melhor e-mail
      </label>
      {/* text-base (16px) evita zoom automático no iOS Safari */}
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Seu melhor e-mail"
        className="h-14 w-full rounded-full border border-border bg-surface px-6 pr-16 text-base text-ink outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 md:text-sm"
      />
      <button
        type="submit"
        className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-hover active:scale-95"
        aria-label="Cadastrar e-mail para receber novidades"
      >
        <ArrowRight size={20} />
      </button>
    </form>
  );
}
