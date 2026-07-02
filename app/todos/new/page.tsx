import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";


async function createTodo(formData: FormData) {
    "use server";
    const title = String(formData.get("title") ?? "");
    const description = String(formData.get("description") ?? "");

    await prisma.todo.create({
        data: {
            title,
            description,
        },
    });

    redirect("/todos");
}

export default function NewTodoPage() {
    return (
        <div>
            <h1>Todo作成</h1>

            <form action={createTodo}>
                <div>
                    <label>タイトル</label>
                    <br />
                    <input type="text" name="title" />
                </div>

                <br />

                <div>
                    <label>説明</label>
                    <br />
                    <textarea name="description"></textarea>
                </div>

                <br />

                <button type="submit">
                    作成
                </button>
            </form>
        </div>
    );
}