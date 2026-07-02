import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function TodoDetailPage({
  params,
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

return(

    <div>
  <h1>Todo詳細</h1>

  <h3>{todo.title}</h3>


  <p>説明：{todo.description}</p>

  <p>状態：{todo.completed ? "完了" : "未完了"}</p>

  <Link href={`/todos/${todo.id}/edit`}> 
  編集する 
  </Link> 
  <Link href="/todos"> 一覧へ戻る 
  </Link>
</div>

)

}
