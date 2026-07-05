"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createTodo(formData: FormData) {
  const session = await auth();

  const email = session?.user?.email;

  if (!email) {
    throw new Error("Not authenticated");
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const title = String(formData.get("title") ?? "");
  const description = String(formData.get("description") ?? "");

  await prisma.todo.create({
    data: {
      title,
      description,
      userId: user.id,
    },
  });

  // ⭐これが重要
  redirect("/");
}