"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

type State = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "We could not send your enquiry.");
      form.reset();
      setState("success");
      setMessage("Thanks — your project details are on their way to us. We’ll reply within one business day.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please email hello@roedrop.com.");
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="contact-fields">
      <label><span>Name</span><input name="name" autoComplete="name" required minLength={2} placeholder="Your name" /></label>
      <label><span>Work email</span><input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
      <label><span>Company</span><input name="company" autoComplete="organization" placeholder="Company name" /></label>
      <label><span>What do you need?</span><select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Web development</option><option>Web design</option><option>SEO, AEO & GEO</option><option>Shopify or WooCommerce</option><option>AI automation</option><option>Custom software</option><option>Digital marketing</option><option>Website maintenance</option></select></label>
    </div>
    <label className="message-field"><span>Tell us about the goal</span><textarea name="message" required minLength={20} rows={5} placeholder="What are you building or trying to improve?" /></label>
    <input className="form-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className="form-submit"><button type="submit" disabled={state === "sending"}>{state === "sending" ? <><Loader2 className="spin" size={18}/> Sending…</> : <>Send project enquiry <ArrowRight size={18}/></>}</button><span>No generic sales pitch. Just a useful next step.</span></div>
    {message && <p className={`form-status ${state}`} role="status">{state === "success" && <CheckCircle2 size={18}/>} {message}</p>}
  </form>;
}
