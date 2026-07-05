"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Header() {
  const { data: session, status } = useSession();

  return (
    <header
      style={{
        display: "flex",
        gap: 12,
        padding: 12,
        borderBottom: "1px solid #ddd",
      }}
    >
      <Link href="/">Home</Link>

      {/* ログイン時のみ表示 */}
      {session && <Link href="/dashboard">Dashboard</Link>}

      <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
        {status === "loading" ? null : session ? (
          <>
            <span>{session.user?.email}</span>
            <button onClick={() => signOut({ callbackUrl: "/login" })}>
              ログアウト
            </button>
          </>
        ) : (
          <>
            <Link href="/login">ログイン</Link>
            <Link href="/signup">サインアップ</Link>
          </>
        )}
      </div>
    </header>
  );
}