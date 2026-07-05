import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { toggleTodo, deleteTodo } from "./todos/actions";

// 🔴 HOME画面は「EditTodoPage」ではなく、この「Home」が正解です！
export default async function Home() {
  const session = await auth();

  if (!session?.user?.email) {
    return <div style={{ padding: "20px" }}>ログインしてください</div>;
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return <div style={{ padding: "20px" }}>ユーザー情報が見つかりません</div>;
  }

  const todos = await prisma.todo.findMany({
    where: { 
      userId: user.id,
      completed: false,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main style={{ padding: "20px" }}>
      <h1>Todo一覧</h1>

      <Link href="/todos/new" style={{ display: "inline-block", marginBottom: "20px" }}>
        ＋ Todo作成
      </Link>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {todos.map((todo) => (
          <div key={todo.id} style={{ display: "flex", gap: "15px", alignItems: "center" }}>
            
            {/* ① 詳細画面へのリンク */}
            <Link href={`/todos/${todo.id}`}>
              <h3 style={{ cursor: "pointer", color: "blue", margin: 0 }}>
                {todo.title}
              </h3>
            </Link>

            {/* ② 編集画面へのリンク */}
            <Link 
              href={`/todos/${todo.id}/edit`} 
              style={{ color: "#666", textDecoration: "underline", fontSize: "14px" }}
            >
              編集
            </Link>

            {/* ③ 完了ボタン */}
            <form action={toggleTodo}>
              <input type="hidden" name="id" value={todo.id} />
              <button type="submit">完了</button>
            </form>

            {/* ④ 削除ボタン */}
            <form action={deleteTodo}>
              <input type="hidden" name="id" value={todo.id} />
              <button type="submit">削除</button>
            </form>
            
          </div>
        ))}
      </div>
    </main>
  );
}