import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return Response.json({ error: "unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return Response.json({ error: "user not found" }, { status: 404 });
    }

    const todo = await prisma.todo.findUnique({
      where: { id: params.id },
    });

    if (!todo || todo.userId !== user.id) {
      return Response.json({ error: "not allowed" }, { status: 403 });
    }

    await prisma.todo.delete({
      where: { id: params.id },
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "server error" }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();

  if (!session?.user?.email) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return Response.json({ error: "user not found" }, { status: 404 });
  }

  const todo = await prisma.todo.findUnique({
    where: { id: params.id },
  });

  if (!todo || todo.userId !== user.id) {
    return Response.json({ error: "not allowed" }, { status: 403 });
  }

  const body = await req.json();

  const updated = await prisma.todo.update({
    where: { id: params.id },
    data: {
      title: body.title ?? todo.title,
      completed:
        typeof body.completed === "boolean"
          ? body.completed
          : todo.completed,
    },
  });

  return Response.json(updated);
}