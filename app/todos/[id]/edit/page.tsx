import { prisma } from "@/lib/prisma";
import { updateTodo } from "@/app/todos/actions"; // 🔴 確実に裏方の処理を読み込みます

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditTodoPage({ params }: Props) {
  const { id } = await params;

  const todo = await prisma.todo.findUnique({
    where: { id },
  });

  if (!todo) {
    return <div style={{ padding: "20px" }}>Todoが見つかりません</div>;
  }

  return (
    <main style={{ padding: "20px", maxWidth: "400px" }}>
      <h1>Todo編集</h1>

      {/* 🔴 action={updateTodo} で、ボタンを押したときに裏方の処理が走るようにします */}
      <form action={updateTodo}>
        
        {/* 🔴 どのTodoを更新するかを伝えるための隠しIDです。これが無いと動きません */}
        <input type="hidden" name="id" value={todo.id} />

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="title" style={{ display: "block", marginBottom: "5px" }}>タイトル</label>
          <input
            id="title"
            name="title"
            defaultValue={todo.title}
            placeholder="タイトルを入力"
            required
            style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="description" style={{ display: "block", marginBottom: "5px" }}>説明</label>
          <textarea
            id="description"
            name="description"
            defaultValue={todo.description ?? ""}
            placeholder="説明を入力"
            rows={4}
            style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
          />
        </div>

        {/* 🔴 type="submit" でフォームを送信します */}
        <button 
          type="submit" 
          style={{ padding: "10px 20px", backgroundColor: "#0070f3", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          編集完了
        </button>
      </form>
    </main>
  );
}