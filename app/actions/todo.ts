"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 削除
export async function deleteTodo(formData: FormData) {
  const rawId = formData.get("id");
  if (!rawId) return; // 安全策

  const id = String(rawId);

  try {
    // 💡 存在チェックを挟まず、直接削除（DBアクセスが1回で済む）
    await prisma.todo.delete({
      where: { id },
    });
  } catch (error) {
    // すでに存在しない場合は何もしない
    return;
  }

  revalidatePath("/");
}

// 更新
export async function updateTodo(formData: FormData) {
  const rawId = formData.get("id");
  const rawTitle = formData.get("title");
  const rawDescription = formData.get("description");

  // 💡 1. 必須データの存在チェック（ガード句）
  if (!rawId || !rawTitle) return;

  const id = String(rawId);
  const title = String(rawTitle);
  
  // 💡 2. description が null の時は、"null" という文字にせず、本物の null または空文字にする
  const description = rawDescription ? String(rawDescription) : null;

  await prisma.todo.update({
    where: { id },
    data: {
      title,
      description, // Prisma スキーマに合わせて null を許容
    },
  });

  // 💡 3. キャッシュの更新（完璧です！）
  revalidatePath("/");
  revalidatePath(`/todos/${id}`);
}