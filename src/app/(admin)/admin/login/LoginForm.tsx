"use client";

import { useActionState } from "react";

import { loginAction, type LoginState } from "../actions";

const initialState: LoginState = { error: null };

const messages: Record<Exclude<LoginState["error"], null>, string> = {
  invalid: "Gebruikersnaam of wachtwoord is onjuist.",
  locked: "Te veel pogingen. Probeer het over enkele minuten opnieuw.",
};

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="mt-8 space-y-5">
      <div>
        <label htmlFor="username" className="field-label">
          Gebruikersnaam
        </label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          required
          className="field-input"
          placeholder="admin"
        />
      </div>

      <div>
        <label htmlFor="password" className="field-label">
          Wachtwoord
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="field-input"
          placeholder="••••••"
        />
      </div>

      {state.error && (
        <p role="alert" className="rounded-xl border border-[#BC4A2A]/30 bg-[#BC4A2A]/5 px-4 py-3 text-sm font-medium text-[#A8401F]">
          {messages[state.error]}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary w-full">
        {pending ? "Bezig met inloggen…" : "Inloggen"}
      </button>
    </form>
  );
}
