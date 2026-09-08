import { useState } from "react";
import { sendContactMessage } from "../api/contact.js";
import { socials } from "../data/staticData.js";

const initialForm = { name: "", email: "", subject: "", message: "" };

function validate(form) {
  const errors = {};

  if (!form.name.trim()) errors.name = "Name is required";

  if (!form.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = "Enter a valid email address";
  }

  if (!form.message.trim()) {
    errors.message = "Message is required";
  } else if (form.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters";
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      await sendContactMessage(form);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section id="contact" className="section">
      <p className="section-label">06 · Contact</p>

      <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="max-w-sm text-3xl font-medium leading-tight text-paper sm:text-4xl">
            Have a project in mind, or just want to say hi?
          </h2>
          <p className="mt-4 max-w-sm text-muted">
            Fill out the form and I'll get back to you within a couple of
            days — or reach me directly below.
          </p>
          <div className="mt-8 space-y-3 font-mono text-sm">
            <a href={`mailto:${socials.email}`} className="block text-amber hover:text-amber-light">
              {socials.email}
            </a>
            <a href={socials.github} target="_blank" rel="noreferrer" className="block text-muted hover:text-amber">
              github.com/KavyashreeSN
            </a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" className="block text-muted hover:text-amber">
              linkedin.com/in/kavyashreesn
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-6 sm:p-8">
          <div>
            <label htmlFor="name" className="font-mono text-xs text-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-md border border-ink-border bg-ink px-4 py-2.5 text-paper placeholder:text-muted/60 focus:border-amber"
              placeholder="Jane Doe"
            />
            {errors.name && <p className="mt-1.5 text-sm text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="font-mono text-xs text-muted">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-md border border-ink-border bg-ink px-4 py-2.5 text-paper placeholder:text-muted/60 focus:border-amber"
              placeholder="jane@example.com"
            />
            {errors.email && <p className="mt-1.5 text-sm text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="subject" className="font-mono text-xs text-muted">
              Subject <span className="text-muted/60">(optional)</span>
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              className="mt-2 w-full rounded-md border border-ink-border bg-ink px-4 py-2.5 text-paper placeholder:text-muted/60 focus:border-amber"
              placeholder="Let's work together"
            />
          </div>

          <div>
            <label htmlFor="message" className="font-mono text-xs text-muted">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              className="mt-2 w-full resize-none rounded-md border border-ink-border bg-ink px-4 py-2.5 text-paper placeholder:text-muted/60 focus:border-amber"
              placeholder="Tell me a bit about what you're building..."
            />
            {errors.message && <p className="mt-1.5 text-sm text-red-400">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full rounded-md bg-amber px-6 py-3 font-mono text-sm font-medium text-ink transition-colors hover:bg-amber-light disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? "Sending..." : "Send message"}
          </button>

          {status === "success" && (
            <p className="text-sm text-amber">Message sent — thanks for reaching out!</p>
          )}
          {status === "error" && <p className="text-sm text-red-400">{errorMsg}</p>}
        </form>
      </div>
    </section>
  );
}
