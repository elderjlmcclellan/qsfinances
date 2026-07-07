import { prisma } from "@/lib/prisma";

export default async function TestDatabase() {
  const users = await prisma.user.findMany();

  return (
    <div>
      <h1>Users</h1>

      {users.map((user) => (
        <p key={user.id}>
          {user.email}
        </p>
      ))}
    </div>
  );
}