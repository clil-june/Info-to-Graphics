<div dir="rtl">

# Info to Graphics 2: קישור, הורדה והתקנה

הכלי מקבל מקורות (קובץ, טקסט, תמונה או קישור) ושאלה, ויוצר מהם אינפוגרפיקה אחת מוכנה לייצוא.

- **קישור לכלי:** https://claude.ai/artifact/6KnKdpfNRPvkoabqAiZZH4
- **הורדת הכלי (ZIP):** https://github.com/clil-june/Info-to-Graphics/archive/refs/heads/feature/isometric-v2.zip

## איזו דרך לבחור?

| | א. שימוש בקישור | ב. התקנת עותק אישי |
|---|---|---|
| **מתאים ל** | ניסיון מהיר | שימוש קבוע, כולל קריאת קישורים |
| **מה צריך** | דפדפן וחשבון Claude | אפליקציית Claude למחשב וחשבון עם גישה ל-Claude Code |
| **יצירת אינפוגרפיקה** | כן | כן |
| **מקור מסוג קובץ, תמונה או טקסט** | כן | כן |
| **מקור מסוג קישור לאתר** | לא. מדביקים את טקסט העמוד | כן, באפליקציית Claude למחשב |

## דרך א: שימוש בקישור, בלי התקנה

1. פותחים את [הקישור לכלי](https://claude.ai/artifact/6KnKdpfNRPvkoabqAiZZH4) בדפדפן במחשב.
2. לוחצים על **Sign in** למעלה ונכנסים לחשבון Claude. אפשר לראות את הכלי גם בלי להתחבר, אבל היצירה עצמה נעשית דרך החשבון שלכם.
3. בלחיצה הראשונה על **Generate**, Claude מבקש אישור להשתמש בחשבון. מאשרים, וזה החיבור היחיד שצריך. אין מפתח API ואין הגדרות נוספות.

## דרך ב: התקנת עותק אישי

1. **מורידים** את [קובץ ה-ZIP](https://github.com/clil-june/Info-to-Graphics/archive/refs/heads/feature/isometric-v2.zip) ומחלצים אותו (ב-Windows: קליק ימני ואז Extract All).
2. **מתקינים** את אפליקציית Claude למחשב מ-https://claude.com/download ונכנסים לחשבון.
3. **פותחים את התיקייה:** עוברים באפליקציה ללשונית **Code** ובוחרים את התיקייה שחולצה, זו שבתוכה הקובץ `index.html`.
4. **מתקינים את הכלי בחשבון:** מדביקים ל-Claude את ההודעה הבאה ושולחים:

</div>

```text
Install this tool in my own Claude account.
Publish index.html as a NEW private artifact titled "Info to Graphics 2".
Do not update any existing artifact, and do not change any file in this folder.
Publish the six files in references/flat-isometric/prompt/ with it, at the same paths.
Declare exactly these capabilities:
{"sample":{"images":true},"downloads":{},"mcp":{"servers":[{"server":"host:claude_browser","tools":["preview_start","get_page_text"]}]}}
When it is done, check that the capabilities were saved and give me the link.
```

<div dir="rtl">

5. **מאשרים** את הפרסום אם Claude מבקש, ופותחים את הקישור שהתקבל בתוך אפליקציית Claude. העותק פרטי ושייך רק לכם.
6. **מחברים:** בשימוש הראשון ב-**Generate** ובקריאת קישור, Claude מבקש אישור. מאשרים.

## איך משתמשים

1. **Add Source:** גוררים קובץ, לוחצים על סמל האטב, או מדביקים טקסט ולוחצים Enter. אפשר PDF, ‏Word (‎.docx), טקסט, CSV, ‏JSON ותמונות.
2. **Ask Anything:** כותבים מה רוצים לדעת, למשל "Where do blue whales feed?".
3. **Style 1 / Style 2:** לוחצים כדי להחליף סגנון ציור. Style 1 הוא פוסטר שטוח, Style 2 הוא איור איזומטרי צבעוני.
4. **Generate:** מחכים לסיום הציור. **Stop** עוצר.
5. **ייצוא:** פותחים את הגלריה בצד ימין, לוחצים **Select**, מסמנים תוצאה, בוחרים PDF,‏ PNG או JPEG ולוחצים **Export**.

## אם משהו לא עובד

- **"Reading links needs the Claude desktop app"**: הכלי לא נפתח מעותק אישי בתוך אפליקציית Claude למחשב. מדביקים את טקסט העמוד במקום הקישור, או מתקינים לפי דרך ב.
- **Generate לא עובד אחרי פתיחת `index.html` מהמחשב**: זה צפוי. היצירה פועלת רק כשהכלי רץ בתוך Claude, לפי דרך א או ב.
- **הודעה על מגבלת שימוש**: כל יצירה נספרת במכסה של חשבון Claude שלכם. מחכים שהמכסה תתחדש.
- **הפרויקטים נעלמו**: הם נשמרים בדפדפן שבו עבדתם, ולא עוברים למחשב או לדפדפן אחר. כדאי לייצא תוצאות חשובות.

</div>
