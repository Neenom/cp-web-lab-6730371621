"use client";

import { useState, type FormEvent } from "react";

/**
 * Renders a small form that asks the backend /greet endpoint for a greeting
 * and displays the returned message.
 */
export function GreetForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch(
        `/api/greet?name=${encodeURIComponent(name)}`,
      );
      const data = (await response.json()) as { message?: string };
      setMessage(data.message ?? "No greeting returned");
    } catch {
      setMessage("Could not reach the greeting service");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm"
    >
      <label
        htmlFor="greet-name"
        className="block text-sm font-medium uppercase tracking-[0.24em] text-zinc-500"
      >
        Your name
      </label>
      <input
        id="greet-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Name or student ID"
        className="mt-4 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-base text-zinc-950 outline-none transition-colors focus:border-zinc-400"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 inline-flex rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-60"
      >
        {isLoading ? "Greeting…" : "Greet me"}
      </button>
      {message ? (
        <p role="status" className="mt-6 text-base leading-7 text-zinc-600">
          {message}
        </p>
      ) : null}
    </form>
  );
}
