"use client";

import { useState, type FormEvent } from "react";
import { sessions, site } from "@/content/site";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
type Status = "idle" | "sending" | "sent" | "failed" | "unconnected";

export default function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint) return setStatus("unconnected");
    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: new FormData(e.currentTarget), headers: { Accept: "application/json" } });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className="sent" role="status">
        <p className="script">Thank you!</p>
        <p>Your inquiry is on its way to Brynn. She’ll write back to the email you gave.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={send}>
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>
        What are we photographing?
        <select name="session" defaultValue="" required>
          <option value="" disabled>Choose a session</option>
          {sessions.map((s) => <option key={s.slug}>{s.name}</option>)}
          <option>Something else</option>
        </select>
      </label>
      <label>Date, or a rough idea<input name="date" placeholder="Early October" /></label>
      <label>Where<input name="location" placeholder="Shenandoah, or not sure yet" /></label>
      <label>Instagram (optional)<input name="instagram" placeholder="@" autoCapitalize="none" /></label>
      <label className="wide">Tell me about you<textarea name="message" rows={4} required /></label>
      <input className="trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="wide form-end">
        <button className="button" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send inquiry"}</button>
        <p role="status">
          {status === "failed" && <>That didn’t send. Check your connection and try again, or message <a href={site.instagram}>@{site.handle}</a>.</>}
          {status === "unconnected" && <>This form isn’t open yet. Message <a href={site.instagram}>@{site.handle}</a> on Instagram to book.</>}
        </p>
      </div>
    </form>
  );
}
