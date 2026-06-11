"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/app/members/actions";
import { LockIcon } from "@/components/Icons";

const initialState: LoginState = { error: "" };

export function MemberLoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);

  return (
    <form className="member-form" action={action}>
      <label htmlFor="access-code">Member access code</label>
      <div className="member-form__field">
        <LockIcon />
        <input
          id="access-code"
          name="accessCode"
          type="password"
          autoComplete="current-password"
          required
          minLength={4}
          placeholder="Enter the secret phrase"
          aria-describedby={state.error ? "login-error" : "login-help"}
        />
      </div>
      <p id="login-help" className="form-help">Your code is supplied with your membership.</p>
      {state.error && <p id="login-error" className="form-error" role="alert">{state.error}</p>}
      <button className="button button--dark button--wide" type="submit" disabled={pending}>
        {pending ? <><span className="mini-loader" /> Checking the guest list…</> : "Enter the clubhouse"}
      </button>
    </form>
  );
}
