# صفحة توكتوك القليوبية

الموقع الرسمي لتطبيق توكتوك القليوبية (راكب / كابتن).
الرابط: https://farag22.github.io/tuktuk-qalyubia/

## تعديل العروض

كل العروض في ملف واحد: `offers.json`.

```json
{
  "enabled": true,
  "title": "عروض السنة الجديدة",
  "subtitle": "عروض للركاب والكباتن الجدد.",
  "offers": [
    {
      "badge": "٢٠٪",
      "title": "راكب جديد",
      "text": "خصم ٢٠٪ على أول ٣ رحلات",
      "until": "لحد ١٥ يناير"
    }
  ]
}
```

- `enabled: false` يخفي كل العروض من الصفحة.
- كل عرض فيه: `badge` (الشارة الذهبية)، `title`، `text`، و`until` (اختياري — شريط التاريخ).
- بعد الحفظ (Commit) التغيير بيظهر على الصفحة بعد دقيقة تقريبًا.

## الملفات

| الملف | الوظيفة |
|---|---|
| `index.html` | الصفحة كلها (HTML + CSS + JS) |
| `offers.json` | العروض — الملف الوحيد اللي بيتعدل عادة |
| `tuktuk-hero.jpg` / `tuktuk-card.jpg` / `moto-card.jpg` / `tuktuk-street.jpg` | صور Pexels (رخصة Pexels) |

## أزرار التحميل

بتشاور على GitHub Releases في ريبو `farag22/review`. لما يطلع إصدار جديد، غيّر رقم الإصدار في `index.html`
(الرابط بيبقى بالشكل: `https://github.com/farag22/review/releases/download/apk-1.4-14/sahil-drive-rider-1.4.apk`).

## التسجيل

الفورم بيكتب في نفس قاعدة بيانات التطبيق (Supabase) بنفس مسار التطبيق:
`auth.signUp` بإيميل الموبايل `<الرقم>@phone.sahil-drive.app` وميتاداتا `full_name` و `phone` و `role`،
والـ trigger بيعمل باقي الصفوف (profiles / wallets / payment_methods / drivers).
