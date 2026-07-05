"use client";

import { useState } from "react";

export default function SignupPage() {
    const [name,setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

            const response = await fetch("/api/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                }),
            });

            const data = await response.json();

            console.log(data);
        };

  return (
    <main>
      <h1>サインアップ</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">名前</label>
          <input
           id="name"
           type="text"
           value={name}
           onChange={(e) => setName(e.target.value)} 
           />
        </div>

        <div>
          <label htmlFor="email">メールアドレス</label>
          <input
           id="email"
           type="email"
           value={email}
           onChange={(e) => setEmail(e.target.value)} 
           />
        </div>

        <div>
          <label htmlFor="password">パスワード</label>
          <input
           id="password"
           type="password"
           value={password}
           onChange={(e) => setPassword(e.target.value)} 
           />
        </div>

        <button type="submit">
          登録
        </button>
      </form>
    </main>
  );
}