import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { notFound } from "next/navigation";

async function updateTodo(formData: FormData) {
    "use server";

    const id = formData.get("id") as string;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;

    await prisma.todo.update({
        where: { id },
        data: {
            title,
            description,
        },
    });
    

    redirect(`/todos/${id}`);
}


export default async function EditTodoPage({ 
    params 
    }: { 
        params: Promise<{ id: string }>;
    }) {
        const { id } = await params;
    const todo = await prisma.todo.findUnique({
        where: {
            id,
        },
    });
    

if (!todo) {
  notFound();
}

    return (
        <div>
            <h1>Todo編集</h1>

            <form action={updateTodo}>
                <input type="hidden" name="id" value={todo?.id} />

                <div>
                    <label>タイトル</label>
                    <input 
                    type="text" 
                    name="title" 
                    defaultValue={todo?.title} 
                    />
                </div>

                <div>
                    <label>説明</label>
                    <textarea 
                    name="description" 
                    defaultValue={todo?.description ?? ""} 
                    />
                </div>

                <button type="submit">更新</button>
            </form>
        </div>
    );
}