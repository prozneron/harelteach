import Image from "next/image";
import { asset } from "@/lib/asset";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-pattern relative min-h-[420px] sm:min-h-[500px] lg:min-h-[560px]">
        <div className="absolute inset-0">
          <Image
            src={asset("/hero-room.jpg")}
            alt="חדר שיעורים"
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
        </div>

        <div className="absolute inset-0 bg-[var(--hero-overlay)]" />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm">
            <span>מתמטיקה ומדעים · כיתות א׳–ח׳</span>
          </div>

          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            הראל מזור
          </h1>

          <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-white/90 sm:text-xl md:text-2xl">
            מורה פרטי למתמטיקה ומדעים
          </p>

          <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">
            מלמד מנוסה במתמטיקה ובמדעים — ליווי אישי, סבלנות והצלחה
          </p>
        </div>
      </div>
    </section>
  );
}
