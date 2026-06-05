import Logo from "@/components/Logo";

const PHONE_DISPLAY = "055 921 6034";
const PHONE_LINK = "tel:+972559216034";
const WHATSAPP_URL = "https://wa.me/972559216034";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Logo size={40} />
            <p className="mt-3 text-sm text-muted">
              מורה פרטי למתמטיקה ומדעים · כיתות א׳–ח׳
              <br />
              שיעורי העשרה כוללים גם ביולוגיה ואנטומיה (אופציונלי)
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-primary">יצירת קשר</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a
                  href={PHONE_LINK}
                  className="transition-colors hover:text-primary"
                >
                  טלפון: {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#25D366]"
                >
                  וואטסאפ: {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-primary">שיעורים</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>שיעור עזרה — 40 ₪ (מתמטיקה ומדעים)</li>
              <li>שיעור למידה — 50 ₪ (מתמטיקה ומדעים)</li>
              <li>שיעור העשרה — 30 ₪ (+ ביולוגיה)</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted">
          <p>כל הזכויות שמורות © {year} הראל מזור</p>
        </div>
      </div>
    </footer>
  );
}
