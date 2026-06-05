const lessons = [
  {
    title: "שיעור עזרה",
    price: 40,
    description:
      "עזרה בשיעורי בית, הכנה למבחנים וחיזוק נקודות חולשה בחומר הנלמד",
    footnote: "מתמטיקה · מדעים · כיתות א׳–ח׳",
    icon: "📚",
    highlight: false,
  },
  {
    title: "שיעור למידה",
    price: 50,
    description:
      "פיתוח דרך חשיבה אנלוגית, הבנה מעמיקה ובניית בסיס חזק במתמטיקה ובמדעים",
    footnote: "מתמטיקה · מדעים · כיתות א׳–ח׳",
    icon: "🎯",
    highlight: true,
  },
  {
    title: "שיעור העשרה",
    price: 30,
    description:
      "העשרה לתלמידים מתקדמים, נושאי מתמטיקה, מדעים (אפשרות להרחיב לביולוגיה ואנטומיה חינם)",
    footnote: "מתמטיקה · מדעים · ביולוגיה ואנטומיה · כיתות א׳–ח׳",
    icon: "✨",
    highlight: false,
  },
];

export default function Lessons() {
  return (
    <section id="lessons" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            מחירון
          </span>
          <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
            סוגי שיעורים
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            שיעורים פרטיים במתמטיקה ובמדעים לכיתות א׳ עד ח׳ — מחיר לשעה
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {lessons.map((lesson) => (
            <article
              key={lesson.title}
              className={`lesson-card relative flex flex-col rounded-2xl border bg-card p-6 sm:p-8 ${
                lesson.highlight
                  ? "border-accent shadow-lg shadow-accent/10 ring-2 ring-accent/30"
                  : "border-border"
              }`}
            >
              {lesson.highlight && (
                <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
                  פופולרי
                </span>
              )}

              <span className="text-4xl" role="img" aria-hidden="true">
                {lesson.icon}
              </span>

              <h3 className="mt-4 text-xl font-bold text-primary sm:text-2xl">
                {lesson.title}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                {lesson.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1 border-t border-border pt-6">
                <span className="text-4xl font-extrabold text-primary">
                  {lesson.price}
                </span>
                <span className="text-lg text-muted">₪ לשעה</span>
              </div>

              <p className="mt-2 text-sm font-medium text-accent">
                {lesson.footnote}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
