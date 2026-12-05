import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { AppNav } from "@/components/app-nav";

export const Route = createFileRoute("/tasks")({ component: TasksPage });

type Status = "todo" | "doing" | "done";
type Priority = "low" | "mid" | "high";

type Task = {
  id: string;
  title: string;
  note: string;
  status: Status;
  priority: Priority;
  due: string;
};

const STORAGE_KEY = "kiasacar-tasks-v1";

const STATUS_LABEL: Record<Status, string> = {
  todo: "انجام‌نشده",
  doing: "در حال انجام",
  done: "انجام‌شده",
};

const PRIORITY_LABEL: Record<Priority, string> = {
  high: "فوری",
  mid: "عادی",
  low: "کم",
};

const SEED: Task[] = [
  {
    id: "seed-1",
    title: "پیگیری مطالبه نمایندگی اصفهان",
    note: "وضعیت پرونده و مهلت پاسخ را چک کن.",
    status: "doing",
    priority: "high",
    due: "",
  },
  {
    id: "seed-2",
    title: "جمع‌بندی چارچوب قراردادها",
    note: "اگر قالب آماده نیست، نسخه اولیه را بنویس.",
    status: "todo",
    priority: "mid",
    due: "",
  },
];

function loadTasks(): Task[] {
  if (typeof window === "undefined") return SEED;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED;
    const parsed = JSON.parse(raw) as Task[];
    return Array.isArray(parsed) ? parsed : SEED;
  } catch {
    return SEED;
  }
}

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(SEED);
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState<Status | "all">("all");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [priority, setPriority] = useState<Priority>("mid");
  const [due, setDue] = useState("");

  useEffect(() => {
    setTasks(loadTasks());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, ready]);

  const visible = useMemo(
    () => (filter === "all" ? tasks : tasks.filter((t) => t.status === filter)),
    [tasks, filter],
  );

  const counts = useMemo(
    () => ({
      all: tasks.length,
      todo: tasks.filter((t) => t.status === "todo").length,
      doing: tasks.filter((t) => t.status === "doing").length,
      done: tasks.filter((t) => t.status === "done").length,
    }),
    [tasks],
  );

  function addTask() {
    const nextTitle = title.trim();
    if (!nextTitle) return;
    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        title: nextTitle,
        note: note.trim(),
        status: "todo",
        priority,
        due,
      },
      ...prev,
    ]);
    setTitle("");
    setNote("");
    setPriority("mid");
    setDue("");
  }

  function setStatus(id: string, status: Status) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  function remove(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="min-h-screen bg-bg text-ink">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <AppNav />
        <header className="rounded-2xl border border-line bg-surface p-6">
          <h1 className="text-2xl font-semibold">مدیریت وظایف</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            کارهای روتین محمود و پرونده‌های مطالبات را همین‌جا ثبت کن. روی همین دستگاه ذخیره می‌شود.
          </p>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
            <div className="rounded-xl bg-bg px-2 py-3">
              <dt className="text-muted">انجام‌نشده</dt>
              <dd className="mt-1 text-lg font-semibold">{counts.todo}</dd>
            </div>
            <div className="rounded-xl bg-bg px-2 py-3">
              <dt className="text-muted">در جریان</dt>
              <dd className="mt-1 text-lg font-semibold">{counts.doing}</dd>
            </div>
            <div className="rounded-xl bg-bg px-2 py-3">
              <dt className="text-muted">تمام‌شده</dt>
              <dd className="mt-1 text-lg font-semibold">{counts.done}</dd>
            </div>
          </dl>
        </header>

        <form
          className="mt-4 space-y-3 rounded-2xl border border-line bg-surface p-5"
          onSubmit={(e) => {
            e.preventDefault();
            addTask();
          }}
        >
          <label className="block text-sm font-medium">
            عنوان کار
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-2 w-full rounded-xl border border-line bg-bg px-3 py-3 text-ink outline-none"
              placeholder="مثلاً پیگیری چک برگشتی"
            />
          </label>
          <label className="block text-sm font-medium">
            توضیح کوتاه
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              className="mt-2 w-full rounded-xl border border-line bg-bg px-3 py-3 text-ink outline-none"
              placeholder="اختیاری"
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              اولویت
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="mt-2 w-full rounded-xl border border-line bg-bg px-3 py-3 text-ink"
              >
                <option value="high">فوری</option>
                <option value="mid">عادی</option>
                <option value="low">کم</option>
              </select>
            </label>
            <label className="block text-sm font-medium">
              موعد
              <input
                type="date"
                value={due}
                onChange={(e) => setDue(e.target.value)}
                className="mt-2 w-full rounded-xl border border-line bg-bg px-3 py-3 text-ink"
              />
            </label>
          </div>
          <button
            type="submit"
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-accent-ink"
          >
            <Plus className="size-4" />
            افزودن وظیفه
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              ["all", `همه (${counts.all})`],
              ["todo", STATUS_LABEL.todo],
              ["doing", STATUS_LABEL.doing],
              ["done", STATUS_LABEL.done],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`min-h-10 rounded-full border px-4 text-sm ${
                filter === key
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-line bg-surface text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <ul className="mt-4 space-y-3">
          {visible.length === 0 && (
            <li className="rounded-2xl border border-dashed border-line bg-surface p-6 text-center text-sm text-muted">
              وظیفه‌ای در این وضعیت نیست.
            </li>
          )}
          {visible.map((task) => (
            <li key={task.id} className="rounded-2xl border border-line bg-surface p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{task.title}</p>
                  {task.note && <p className="mt-1 text-sm text-muted">{task.note}</p>}
                  <p className="mt-2 text-xs text-muted">
                    {PRIORITY_LABEL[task.priority]}
                    {task.due ? ` · موعد ${task.due}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => remove(task.id)}
                  className="rounded-lg border border-line p-2 text-muted"
                  aria-label="حذف"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {(Object.keys(STATUS_LABEL) as Status[]).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatus(task.id, status)}
                    className={`min-h-10 rounded-full border px-3 text-xs ${
                      task.status === status
                        ? "border-accent bg-soft text-ink"
                        : "border-line text-muted"
                    }`}
                  >
                    {STATUS_LABEL[status]}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
