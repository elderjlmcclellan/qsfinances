"use client";

import { useSession } from "next-auth/react";

export default function UserInfo() {
  const { data: session } = useSession();

  if (!session) {
    return <p>Not signed in</p>;
  }

  return (
    <div>
      <p>Welcome, {session.user?.name}</p>
      <p>{session.user?.email}</p>

      {session.user?.image && (
        <img
          src={session.user.image}
          alt="Profile"
          width={50}
          height={50}
        />
      )}
    </div>
  );
}