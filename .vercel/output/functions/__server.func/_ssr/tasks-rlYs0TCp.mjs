import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Plus, n as Trash2 } from "../_libs/lucide-react.mjs";
import { t as AppNav } from "./app-nav-Bzi-wFfO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tasks-rlYs0TCp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "kiasacar-tasks-v1";
var STATUS_LABEL = {
	todo: "انجام‌نشده",
	doing: "در حال انجام",
	done: "انجام‌شده"
};
var PRIORITY_LABEL = {
	high: "فوری",
	mid: "عادی",
	low: "کم"
};
var SEED = [{
	id: "seed-1",
	title: "پیگیری مطالبه نمایندگی اصفهان",
	note: "وضعیت پرونده و مهلت پاسخ را چک کن.",
	status: "doing",
	priority: "high",
	due: ""
}, {
	id: "seed-2",
	title: "جمع‌بندی چارچوب قراردادها",
	note: "اگر قالب آماده نیست، نسخه اولیه را بنویس.",
	status: "todo",
	priority: "mid",
	due: ""
}];
function loadTasks() {
	if (typeof window === "undefined") return SEED;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return SEED;
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : SEED;
	} catch {
		return SEED;
	}
}
function TasksPage() {
	const [tasks, setTasks] = (0, import_react.useState)(SEED);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [title, setTitle] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [priority, setPriority] = (0, import_react.useState)("mid");
	const [due, setDue] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setTasks(loadTasks());
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
	}, [tasks, ready]);
	const visible = (0, import_react.useMemo)(() => filter === "all" ? tasks : tasks.filter((t) => t.status === filter), [tasks, filter]);
	const counts = (0, import_react.useMemo)(() => ({
		all: tasks.length,
		todo: tasks.filter((t) => t.status === "todo").length,
		doing: tasks.filter((t) => t.status === "doing").length,
		done: tasks.filter((t) => t.status === "done").length
	}), [tasks]);
	function addTask() {
		const nextTitle = title.trim();
		if (!nextTitle) return;
		setTasks((prev) => [{
			id: crypto.randomUUID(),
			title: nextTitle,
			note: note.trim(),
			status: "todo",
			priority,
			due
		}, ...prev]);
		setTitle("");
		setNote("");
		setPriority("mid");
		setDue("");
	}
	function setStatus(id, status) {
		setTasks((prev) => prev.map((t) => t.id === id ? {
			...t,
			status
		} : t));
	}
	function remove(id) {
		setTasks((prev) => prev.filter((t) => t.id !== id));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-bg text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-2xl px-4 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppNav, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "rounded-2xl border border-line bg-surface p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-semibold",
							children: "مدیریت وظایف"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: "کارهای روتین محمود و پرونده‌های مطالبات را همین‌جا ثبت کن. روی همین دستگاه ذخیره می‌شود."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 grid grid-cols-3 gap-2 text-center text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-bg px-2 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "انجام‌نشده"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 text-lg font-semibold",
										children: counts.todo
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-bg px-2 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "در جریان"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 text-lg font-semibold",
										children: counts.doing
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-bg px-2 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "تمام‌شده"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 text-lg font-semibold",
										children: counts.done
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-4 space-y-3 rounded-2xl border border-line bg-surface p-5",
					onSubmit: (e) => {
						e.preventDefault();
						addTask();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-medium",
							children: ["عنوان کار", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: title,
								onChange: (e) => setTitle(e.target.value),
								className: "mt-2 w-full rounded-xl border border-line bg-bg px-3 py-3 text-ink outline-none",
								placeholder: "مثلاً پیگیری چک برگشتی"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm font-medium",
							children: ["توضیح کوتاه", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: note,
								onChange: (e) => setNote(e.target.value),
								rows: 2,
								className: "mt-2 w-full rounded-xl border border-line bg-bg px-3 py-3 text-ink outline-none",
								placeholder: "اختیاری"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-medium",
								children: ["اولویت", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: priority,
									onChange: (e) => setPriority(e.target.value),
									className: "mt-2 w-full rounded-xl border border-line bg-bg px-3 py-3 text-ink",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "high",
											children: "فوری"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "mid",
											children: "عادی"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "low",
											children: "کم"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-medium",
								children: ["موعد", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: due,
									onChange: (e) => setDue(e.target.value),
									className: "mt-2 w-full rounded-xl border border-line bg-bg px-3 py-3 text-ink"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							className: "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-accent-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "افزودن وظیفه"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [
						["all", `همه (${counts.all})`],
						["todo", STATUS_LABEL.todo],
						["doing", STATUS_LABEL.doing],
						["done", STATUS_LABEL.done]
					].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setFilter(key),
						className: `min-h-10 rounded-full border px-4 text-sm ${filter === key ? "border-accent bg-accent text-accent-ink" : "border-line bg-surface text-ink"}`,
						children: label
					}, key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-3",
					children: [visible.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-2xl border border-dashed border-line bg-surface p-6 text-center text-sm text-muted",
						children: "وظیفه‌ای در این وضعیت نیست."
					}), visible.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl border border-line bg-surface p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold",
									children: task.title
								}),
								task.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: task.note
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-xs text-muted",
									children: [PRIORITY_LABEL[task.priority], task.due ? ` · موعد ${task.due}` : ""]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => remove(task.id),
								className: "rounded-lg border border-line p-2 text-muted",
								"aria-label": "حذف",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: Object.keys(STATUS_LABEL).map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setStatus(task.id, status),
								className: `min-h-10 rounded-full border px-3 text-xs ${task.status === status ? "border-accent bg-soft text-ink" : "border-line text-muted"}`,
								children: STATUS_LABEL[status]
							}, status))
						})]
					}, task.id))]
				})
			]
		})
	});
}
//#endregion
export { TasksPage as component };
