"use client";

import { useSession } from "next-auth/react";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  return (
    <main>
      <h1>Dashboard</h1>

      <p>ようこそ</p>

      <p>ログインユーザー：</p>
      <p>{session?.user?.email}</p>
    </main>
  );
}