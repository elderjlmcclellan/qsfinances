"use client";

import { signIn, signOut } from "next-auth/react";

export default function LoginButton() {
  return (
    <div>
      <button onClick={() => signIn("google")}>
        Sign in with Google
      </button>

      <button onClick={() => signOut()}>
        Sign out
      </button>
    </div>
  );
}