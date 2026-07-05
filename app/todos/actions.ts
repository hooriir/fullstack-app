"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation"; // 🔴 1. これを一番上に追加！

// ① 完了切替
export async function toggleTodo(formData: FormData) {
  const rawId = formData.get("id");
  if (!rawId) return;

  const id = String(rawId);

  const todo = await prisma.todo.findUnique({
    where: { id },
  });

  if (!todo) return;

  await prisma.todo.update({
    where: { id },
    data: {
      completed: !todo.completed,
    },
  });

  revalidatePath("/");
}

// ② 削除
export async function deleteTodo(formData: FormData) {
  const rawId = formData.get("id");
  if (!rawId) return;

  const id = String(rawId);

  try {
    await prisma.todo.delete({
      where: { id },
    });
  } catch (error) {
    return;
  }

  revalidatePath("/");
}

// ③ 更新
export async function updateTodo(formData: FormData) {
  const rawId = formData.get("id");
  const rawTitle = formData.get("title");
  const rawDescription = formData.get("description");

  if (!rawId || !rawTitle) return;

  const id = String(rawId);
  const title = String(rawTitle);
  const description = rawDescription ? String(rawDescription) : null;

  try {
    await prisma.todo.update({
      where: { id },
      data: {
        title,
        description,
      },
    });
  } catch (error) {
    console.error("更新エラー:", error);
    return;
  }

  // 🔴 2. データを更新したら、キャッシュをクリアして一覧画面へ移動する！
  // ※もしTodo一覧のURLが "/todos" の場合は、ここを "/" から "/todos" に変えてください。
  revalidatePath("/");
  redirect("/"); 
}