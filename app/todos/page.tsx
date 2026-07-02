import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";


export default async function TodosPage({
  searchParams,
}: {
  searchParams: { filter?: string };
}) {
  const filter = searchParams.filter ?? "all";

    const todos = await prisma.todo.findMany({
        where:
      filter === "done"
        ? { completed: true }
        : filter === "todo"
        ? { completed: false }
        : {},
    orderBy: {
      createdAt: "desc",
    },
  });

    async function deleteTodo(formData: FormData) {
        "use server";
      
        const id = formData.get("id") as string;
      
        await prisma.todo.delete({
          where: { id },
        });
      
        redirect("/todos");
      }

    return (
    <div>
        <h1>Todo一覧</h1>

        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                  <Link href={`/todos/${todo.id}`}>
                    <h3>{todo.title}</h3>
                  </Link>
                    <p>{todo.description}</p>

                    <form action={deleteTodo}>
                        <input type="hidden" name="id" value={todo.id} />
                        <button type="submit">削除</button>
                    </form>
                </li>
            ))}
        </ul>
    </div>
    );
}