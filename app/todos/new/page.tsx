import { createTodo } from "./actions";

export default function NewTodoPage() {
  return (
    <form action={createTodo}>
      <input name="title" placeholder="title" />
      <input name="description" placeholder="description" />

      <button type="submit">作成</button>
    </form>
  );
}