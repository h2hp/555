import { getTasks } from "@/db/queries";
import { addTask, removeTask } from "./actions";

export default async function Home() {
  const tasks = await getTasks();

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow">
        <h1 className="mb-6 text-3xl font-bold">Список задач</h1>

        <form action={addTask} className="mb-6 flex gap-3">
          <input
            type="text"
            name="title"
            placeholder="Введите задачу"
            className="flex-1 rounded-xl border border-gray-300 px-4 py-2 outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-black px-5 py-2 text-white"
          >
            Добавить
          </button>
        </form>

        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between rounded-xl border border-gray-200 p-4"
            >
              <span>{task.title}</span>

              <form
                action={async () => {
                  "use server";
                  await removeTask(task.id);
                }}
              >
                <button
                  type="submit"
                  className="rounded-lg bg-red-500 px-4 py-2 text-white"
                >
                  Удалить
                </button>
              </form>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}