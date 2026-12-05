import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { AppNav } from "@/components/app-nav";

export const Route = createFileRoute("/")({ component: Home });

const QUESTIONS = [
  {
    id: "q1",
    title: "وضعیت دفتر و نمایندگی‌های شرکت چگونه است؟",
    options: [
      "فقط دفتر مرکزی در همدان داریم",
      "دفتر در اصفهان هم داریم و در چند استان نمایندگی فعال است",
      "نمایندگی در اکثر استان‌ها داریم",
      "فعلاً فقط به‌صورت آنلاین فعالیت می‌کنیم",
    ],
  },
  {
    id: "q2",
    title: "نقشه راه و برنامه استراتژیک مدون دارید؟",
    options: [
      "بله، برنامه کامل و قابل ارزیابی داریم",
      "برنامه کلی داریم ولی مکتوب و مدون نیست",
      "فعلاً در حال تدوین هستیم",
      "خیر، برنامه مدونی وجود ندارد",
    ],
  },
  {
    id: "q3",
    title: "سبک کار بخش حقوقی و مطالبات چطور است؟",
    options: [
      "کاملاً تیمی و تعاملی",
      "پرونده‌ها جدا تحویل می‌شود و فقط گزارش پیشرفت لازم است",
      "ترکیبی از کار تیمی و فردی",
      "بسته به نوع پرونده فرق می‌کند",
    ],
  },
  {
    id: "q4",
    title: "فرآیندها و چارچوب حقوقی فعلی چیست؟",
    options: [
      "قبلاً مسئول حقوقی بوده و چارچوب مشخص وجود دارد",
      "چارچوب نسبی هست ولی نیاز به تکمیل دارد",
      "باید از صفر فرآیندها را طراحی کنم",
      "هنوز ساختار حقوقی شکل نگرفته است",
    ],
  },
  {
    id: "q5",
    title: "نحوه پرداخت این سمت چگونه است؟",
    options: [
      "فقط حقوق ثابت",
      "فقط درصدی از مطالبات وصول‌شده",
      "ترکیبی از حقوق ثابت و درصد",
      "حقوق ثابت به‌علاوه پاداش عملکرد (درآمد تصاعدی)",
    ],
  },
  {
    id: "q6",
    title: "امکانات سازمانی برای این سمت در نظر گرفته شده؟",
    options: [
      "خودرو سازمانی",
      "منزل سازمانی",
      "سهام یا مزایای مشابه",
      "فعلاً هیچ‌کدام در نظر گرفته نشده",
    ],
  },
  {
    id: "q7",
    title: "وضعیت مأموریت‌های خارج از استان چگونه است؟",
    options: [
      "مأموریت زیاد و منظم داریم",
      "مأموریت محدود و موردی است",
      "تقریباً مأموریت خارج از استان نداریم",
      "فعلاً مشخص نیست",
    ],
  },
] as const;

function Home() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const missing = QUESTIONS.filter((q) => !answers[q.id]).length;

  const summary = useMemo(() => {
    const lines = [
      "پاسخ فرم مسئول حقوقی کیاساکار",
      "از طرف: جناب خیری",
      "────────────────",
      "",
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

  return (
    <main className="min-h-screen bg-bg text-ink">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <AppNav />
        <header className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
          <p className="text-sm font-medium text-accent">از طرف محمود · دستیار هماهنگی</p>
          <h1 className="mt-2 text-2xl font-semibold leading-snug sm:text-3xl">
            جناب خیری، سلام
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            محمود از من خواسته چند نکتهٔ عملی سمت مسئول حقوقی و پرونده‌های مطالبات را همین‌جا جمع کنم تا قبل از جلسه، تصویر روشنی از همکاری داشته باشد. اگر لطف کنید گزینه‌ها را علامت بزنید، پاسخ‌ها یکجا برایش ارسال می‌شود.
          </p>
          <p className="mt-3 text-sm text-muted">
            نوشتن لازم نیست؛ نزدیک‌ترین گزینه را انتخاب کنید. اگر موردی دقیق نبود، همان را که بیشتر به واقعیت نزدیک است بزنید.
          </p>
        </header>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          {QUESTIONS.map((q, index) => (
            <fieldset
              key={q.id}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <legend className="flex items-start gap-3 px-1 text-base font-semibold">
                <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm text-accent-ink">
                  {index + 1}
                </span>
                <span>{q.title}</span>
              </legend>
              <div className="mt-4 space-y-2" role="radiogroup">
                {q.options.map((option) => {
                  const checked = answers[q.id] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={checked}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: option }))
                      }
                      className={`flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-3 text-start text-sm leading-relaxed ${
                        checked
                          ? "border-accent bg-soft"
                          : "border-line bg-surface hover:border-accent"
                      }`}
                    >
                      <span
                        className={`size-4 shrink-0 rounded-full border ${
                          checked
                            ? "border-accent bg-accent shadow-[inset_0_0_0_3px_#fffcf7]"
                            : "border-line bg-surface"
                        }`}
                      />
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <button
            type="submit"
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-base font-semibold text-accent-ink"
          >
            <Send className="size-4" />
            آماده‌سازی پاسخ
          </button>
          {missing > 0 && (
            <p className="text-center text-sm text-muted">
              {missing} مورد هنوز بدون تیک است؛ می‌توانید همین‌طور هم ارسال کنید.
            </p>
          )}
        </form>

        {done && (
          <section className="mt-6 rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-lg font-semibold">پاسخ آماده ارسال است</h2>
            <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-bg p-4 text-sm leading-relaxed text-ink">
              {summary}
            </pre>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={copy}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 font-medium"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? "کپی شد" : "کپی متن"}
              </button>
              <button
                type="button"
                onClick={whatsapp}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 font-medium text-accent-ink"
              >
                <Send className="size-4" />
                ارسال در واتساپ
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
