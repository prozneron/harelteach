# הראל מזור — מורה פרטי למתמטיקה ומדעים

אתר תדמית בעברית (RTL) לשיעורי מתמטיקה ומדעים פרטיים. בנוי ב-Next.js, React ו-Tailwind CSS.

## פיתוח מקומי

```bash
npm install
npm run dev
```

פתח [http://localhost:3000](http://localhost:3000).

## בנייה

```bash
npm run build
```

הקבצים הסטטיים נוצרים בתיקייה `out/`.

## פריסה ל-GitHub Pages

1. דחוף את הפרויקט ל-GitHub.
2. ב-**Settings → Pages**, בחר **GitHub Actions** כמקור.
3. דחיפה לענף `main` מפעילה אוטומטית את ה-workflow ומפרסמת את האתר.

האתר יהיה זמין בכתובת: `https://<username>.github.io/harelteach/`

### דומיין מותאם אישית

אם אתה משתמש בדומיין משלך (ללא שם הריפו בנתיב), הגדר משתנה סביבה ריק:

```bash
NEXT_PUBLIC_BASE_PATH= npm run build
```

## החלפת תמונת הכותרת

החלף את הקובץ `public/hero-room.jpg` בתמונה משלך.
