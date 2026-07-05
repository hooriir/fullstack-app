import { prisma } from "@/lib/prisma";

// 💡 1. params を Promise で包む型定義にする
type Props = {
  params: Promise<{
    id: string;
  }>;
};

// 💡 2. コンポーネントの引数で params を受け取る
export default async function TodoDetailPage({ params }: Props) {
  // 💡 3. ここが重要！使う前に必ず await して id を取り出す
  const { id } = await params;

  const todo = await prisma.todo.findUnique({
    where: { id }, // 💡 await しているので、ちゃんと正しいIDが渡ります
  });

  if (!todo) {
    return <div>Todoが見つかりません</div>;
  }

  return (
    <main>
      <h1>{todo.title}</h1>
      <p>{todo.description}</p>
      {/* 他の表示コードがあればここに続ける */}
    </main>
  );
}