import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Copy, o as Check, r as Send } from "../_libs/lucide-react.mjs";
import { t as AppNav } from "./app-nav-Bzi-wFfO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-KTX2qG9S.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var QUESTIONS = [
	{
		id: "q1",
		title: "وضعیت دفتر و نمایندگی‌های شرکت چگونه است؟",
		options: [
			"فقط دفتر مرکزی در همدان داریم",
			"دفتر در اصفهان هم داریم و در چند استان نمایندگی فعال است",
			"نمایندگی در اکثر استان‌ها داریم",
			"فعلاً فقط به‌صورت آنلاین فعالیت می‌کنیم"
		]
	},
	{
		id: "q2",
		title: "نقشه راه و برنامه استراتژیک مدون دارید؟",
		options: [
			"بله، برنامه کامل و قابل ارزیابی داریم",
			"برنامه کلی داریم ولی مکتوب و مدون نیست",
			"فعلاً در حال تدوین هستیم",
			"خیر، برنامه مدونی وجود ندارد"
		]
	},
	{
		id: "q3",
		title: "سبک کار بخش حقوقی و مطالبات چطور است؟",
		options: [
			"کاملاً تیمی و تعاملی",
			"پرونده‌ها جدا تحویل می‌شود و فقط گزارش پیشرفت لازم است",
			"ترکیبی از کار تیمی و فردی",
			"بسته به نوع پرونده فرق می‌کند"
		]
	},
	{
		id: "q4",
		title: "فرآیندها و چارچوب حقوقی فعلی چیست؟",
		options: [
			"قبلاً مسئول حقوقی بوده و چارچوب مشخص وجود دارد",
			"چارچوب نسبی هست ولی نیاز به تکمیل دارد",
			"باید از صفر فرآیندها را طراحی کنم",
			"هنوز ساختار حقوقی شکل نگرفته است"
		]
	},
	{
		id: "q5",
		title: "نحوه پرداخت این سمت چگونه است؟",
		options: [
			"فقط حقوق ثابت",
			"فقط درصدی از مطالبات وصول‌شده",
			"ترکیبی از حقوق ثابت و درصد",
			"حقوق ثابت به‌علاوه پاداش عملکرد (درآمد تصاعدی)"
		]
	},
	{
		id: "q6",
		title: "امکانات سازمانی برای این سمت در نظر گرفته شده؟",
		options: [
			"خودرو سازمانی",
			"منزل سازمانی",
			"سهام یا مزایای مشابه",
			"فعلاً هیچ‌کدام در نظر گرفته نشده"
		]
	},
	{
		id: "q7",
		title: "وضعیت مأموریت‌های خارج از استان چگونه است؟",
		options: [
			"مأموریت زیاد و منظم داریم",
			"مأموریت محدود و موردی است",
			"تقریباً مأموریت خارج از استان نداریم",
			"فعلاً مشخص نیست"
		]
	}
];
function Home() {
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [done, setDone] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const missing = QUESTIONS.filter((q) => !answers[q.id]).length;
	const summary = (0, import_react.useMemo)(() => {
		const lines = [
			"پاسخ فرم مسئول حقوقی کیاساکار",
			"از طرف: جناب خیری",
			"────────────────",
			""
		];
		QUESTIONS.forEach((q, i) => {
			lines.push(`${i + 1}. ${q.title}`);
			lines.push(`→ ${answers[q.id] ?? "پاسخ داده نشده"}`);
			lines.push("");
		});
		return lines.join("\n");
	}, [answers]);
	function submit() {
		setDone(true);
		setCopied(false);
	}
	async function copy() {
		try {
			await navigator.clipboard.writeText(summary);
			setCopied(true);
		} catch {
			setCopied(false);
		}
	}
	function whatsapp() {
		const url = `https://wa.me/?text=${encodeURIComponent(summary)}`;
		window.open(url, "_blank", "noopener,noreferrer");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-bg text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-2xl px-4 py-8 sm:py-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppNav, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-accent",
							children: "از طرف محمود · دستیار هماهنگی"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-2xl font-semibold leading-snug sm:text-3xl",
							children: "جناب خیری، سلام"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-base leading-relaxed text-muted",
							children: "محمود از من خواسته چند نکتهٔ عملی سمت مسئول حقوقی و پرونده‌های مطالبات را همین‌جا جمع کنم تا قبل از جلسه، تصویر روشنی از همکاری داشته باشد. اگر لطف کنید گزینه‌ها را علامت بزنید، پاسخ‌ها یکجا برایش ارسال می‌شود."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: "نوشتن لازم نیست؛ نزدیک‌ترین گزینه را انتخاب کنید. اگر موردی دقیق نبود، همان را که بیشتر به واقعیت نزدیک است بزنید."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-6 space-y-4",
					onSubmit: (e) => {
						e.preventDefault();
						submit();
					},
					children: [
						QUESTIONS.map((q, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "rounded-2xl border border-line bg-surface p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
								className: "flex items-start gap-3 px-1 text-base font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm text-accent-ink",
									children: index + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: q.title })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 space-y-2",
								role: "radiogroup",
								children: q.options.map((option) => {
									const checked = answers[q.id] === option;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "radio",
										"aria-checked": checked,
										onClick: () => setAnswers((prev) => ({
											...prev,
											[q.id]: option
										})),
										className: `flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-3 text-start text-sm leading-relaxed ${checked ? "border-accent bg-soft" : "border-line bg-surface hover:border-accent"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-4 shrink-0 rounded-full border ${checked ? "border-accent bg-accent shadow-[inset_0_0_0_3px_#fffcf7]" : "border-line bg-surface"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: option })]
									}, option);
								})
							})]
						}, q.id)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							className: "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-base font-semibold text-accent-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), "آماده‌سازی پاسخ"]
						}),
						missing > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-sm text-muted",
							children: [missing, " مورد هنوز بدون تیک است؛ می‌توانید همین‌طور هم ارسال کنید."]
						})
					]
				}),
				done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6 rounded-2xl border border-line bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-semibold",
							children: "پاسخ آماده ارسال است"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-3 whitespace-pre-wrap rounded-xl bg-bg p-4 text-sm leading-relaxed text-ink",
							children: summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-2 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: copy,
								className: "flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 font-medium",
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), copied ? "کپی شد" : "کپی متن"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: whatsapp,
								className: "flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 font-medium text-accent-ink",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), "ارسال در واتساپ"]
							})]
						})
					]
				})
			]
		})
	});
}
//#endregion
export { Home as component };
