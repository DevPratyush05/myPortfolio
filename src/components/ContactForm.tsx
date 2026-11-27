import { useRef, useState, type FormEvent } from "react";

import { site } from "../data/site";

const FORMSPREE_ENDPOINT =
  site.contactFormEndpoint ?? "https://formspree.io/f/xeozbkve";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  // Synchronous guard: React state updates are async; ref blocks rapid
  // repeated submits within the same tick.
  const submittingRef = useRef(false);

  const submitting = status === "submitting";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return; // prevent accidental repeat submissions

    const form = event.currentTarget;

    // Native validation gate (also runs before `submit`); stay informed.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);

    submittingRef.current = true;
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        let detail = "";
        try {
          const data = (await response.json()) as {
            error?: string;
            errors?: Array<{ message?: string }>;
          };
          detail =
            data?.error ??
            data?.errors
              ?.map((e) => e.message)
              .filter(Boolean)
              .join(" ") ??
            "";
        } catch {
          /* non-JSON error body */
        }
        throw new Error(
          detail ||
            `Formspree responded with ${response.status}. Please try again.`,
        );
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error && error.message
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      submittingRef.current = false;
    }
  }

  return (
    <form
      className="contact-form"
      action={FORMSPREE_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      aria-label="Contact form"
      aria-busy={submitting}
      noValidate={false}
    >
      <div className="contact-form__field">
        <label className="contact-form__label" htmlFor="contact-name">
          Name
        </label>
        <input
          id="contact-name"
          className="contact-form__input"
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder="Your name"
          disabled={submitting}
        />
      </div>

      <div className="contact-form__field">
        <label className="contact-form__label" htmlFor="contact-email">
          Email
        </label>
        <input
          id="contact-email"
          className="contact-form__input"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          disabled={submitting}
        />
      </div>

      <div className="contact-form__field">
        <label className="contact-form__label" htmlFor="contact-message">
          Message
        </label>
        <textarea
          id="contact-message"
          className="contact-form__input contact-form__input--textarea"
          name="message"
          required
          rows={5}
          placeholder="Tell me about your project…"
          disabled={submitting}
        />
      </div>

      <button
        className="contact-form__submit"
        type="submit"
        disabled={submitting}
        aria-disabled={submitting}
      >
        {submitting ? "Sending…" : "Send message"}
      </button>

      {/* Live status, announced; user kept informed, no redirect. */}
      <p className="contact-form__status" aria-live="polite" role="status">
        {status === "success"
          ? "Message sent — thank you. I'll get back to you."
          : null}
      </p>
      {status === "error" ? (
        <p
          className="contact-form__status contact-form__status--error"
          role="alert"
          aria-live="assertive"
        >
          {errorMessage || "Something went wrong. Please try again."}
        </p>
      ) : null}
    </form>
  );
}
