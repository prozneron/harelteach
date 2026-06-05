
export default function About() {
  return (
    <section id="about" className="bg-primary py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            אודות המורה
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            מי אני?
          </h2>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-10">
            <p className="text-lg leading-relaxed text-white/90 sm:text-xl sm:leading-loose">
              ילד מחונן בן 14, מתחיל את המסלול לתואר ראשון במדעי המחשב וAI באוניברסיטת בר אילן. בעל ניסיון של שלושה שנים בהוראה פרטית.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { label: "תחומים", value: "מתמטיקה ומדעים" },
              { label: "גילאים", value: "כיתות א׳–ח׳" },
              { label: "זמינות", value: "ימים: ב,ג,ד,ו" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-5"
              >
                <p className="text-sm text-white/60">{item.label}</p>
                <p className="mt-1 font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
