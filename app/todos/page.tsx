"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TodoPage() {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    fetch("/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  const startEdit = (todo: Todo) => {
  setEditingId(todo.id);
  setEditText(todo.title);
};

const saveEdit = async (id: string) => {
  const res = await fetch(`/api/todos/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title: editText }),
  });

  const updated = await res.json();

  setTodos((prev) =>
    prev.map((t) => (t.id === id ? updated : t))
  );

  setEditingId(null);
};

  const toggleTodo = async (id: string) => {
    const res = await fetch(`/api/todos/${id}`, {
      method: "PATCH",
    });

    const updated = await res.json();

    // 画面更新（差し替え）
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? updated : todo
      )
    );
  };

  const deleteTodo = async (id: string) => {
  await fetch(`/api/todos/${id}`, {
    method: "DELETE",
  });

  setTodos((prev) => prev.filter((todo) => todo.id !== id));
};

  return (
    <main>
      <h1>Todo一覧</h1>

      <ul>
  {todos.map((todo) => (
    <li key={todo.id} style={{ display: "flex", gap: 10 }}>
      
      {/* 編集中 */}
      {editingId === todo.id ? (
        <>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

          <button onClick={() => saveEdit(todo.id)}>
            保存
          </button>

          <button onClick={() => setEditingId(null)}>
            キャンセル
          </button>
        </>
      ) : (
        <>
          {/* 通常表示 */}
          <span
            onClick={() => toggleTodo(todo.id)}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {todo.completed ? "✅" : "⬜"} {todo.title}
          </span>

          <button onClick={() => startEdit(todo)}>
            編集
          </button>

          <button onClick={() => deleteTodo(todo.id)}>
            削除
          </button>
        </>
      )}
    </li>
  ))}
</ul>
    </main>
  );
}