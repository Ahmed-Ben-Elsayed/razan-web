# Razan Web

## تشغيل المشروع محليًا

```bash
npm ci
npm run dev
```

## تشغيله باستخدام Docker

ملف `.env.docker` مُجهز على هذه البيئة بقيم التطبيق والرابط الموجودين محليًا وكلمة مرور مولدة لـ PostgreSQL. راجعه وعدّل القيم إذا كنت ستستخدم دومينًا مختلفًا. عند إعداد نسخة جديدة، انسخ `.env.docker.example` إلى `.env.docker` وضع القيم الحقيقية.

شغّل الخدمات:

```bash
docker compose --env-file .env.docker up --build -d
```

افتح `http://localhost:3000`، أو المنفذ الذي وضعته في `APP_PORT`.

PostgreSQL يعمل في حاوية مستقلة وتُحفظ بياناته في volume باسم `postgres_data`. الصور تُرفع إلى Vercel Blob، لذلك يجب توفير `BLOB_READ_WRITE_TOKEN`. `NEXT_PUBLIC_SITE_URL` يُستخدم أثناء بناء الصورة، لذا أعد البناء إذا غيّرت الدومين.

لعرض السجلات:

```bash
docker compose --env-file .env.docker logs -f app
```

لإيقاف الحاويات مع إبقاء بيانات قاعدة البيانات:

```bash
docker compose --env-file .env.docker down
```

لا تستخدم `docker compose down -v` إلا إذا كنت تريد حذف بيانات قاعدة البيانات المحفوظة.
