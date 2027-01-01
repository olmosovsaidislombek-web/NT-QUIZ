# NT QUIZ Telegram bot — sozlash qo‘llanmasi

## Hozirgi arxitektura
- Telegram webhook: Supabase Edge Function `telegram-bot`
- Telegram Mini App autentifikatsiyasi: `telegram-auth`
- Test natijalarini xavfsiz saqlash: `quiz-result`
- Ma’lumotlar bazasi: Supabase PostgreSQL
- Mini App: https://olmosovsaidislombek-web.github.io/NT-QUIZ/

## Bir martalik sozlash

1. Supabase Dashboard → loyiha `kuzdabpjjqortwwovmgq` → Edge Functions → Secrets bo‘limini oching.
2. `TELEGRAM_BOT_TOKEN` nomli secret mavjudligini tekshiring. Mavjud bo‘lmasa, BotFather bergan tokenni shu yerga kiriting. Tokenni GitHub yoki brauzer kodiga qo‘ymang.
3. Telegram’da `@saidislombekolmosov` kanaliga botni administrator qilib qo‘shing. Bot a’zolikni tekshira olishi uchun kanal a’zolarini ko‘rish huquqi bo‘lishi kerak.
4. Quyidagi manzilni brauzerda bir marta oching. U webhook, bot menyu tugmasi va Telegram buyruqlarini sozlaydi:
   https://kuzdabpjjqortwwovmgq.supabase.co/functions/v1/telegram-bot?setup=1
5. Botga `/start` yuboring va kanal obunasini tekshiring.

## Bot buyruqlari
- `/start` — ishga tushirish
- `/menu` — asosiy menyu
- `/profile` — profil
- `/stats` — test statistikasi
- `/leaderboard` — TOP-10 reyting
- `/pro` — PRO obuna so‘rovi
- `/help` — yordam
- `/id` — Telegram ID

## PRO obuna
- Yillik narx: 49 900 so‘m.
- `Yangiyil25` promokodi: 25% chegirma, yakuniy narx 37 425 so‘m.
- Bot obuna so‘rovini bazaga yozadi va administratorga xabar yuboradi.
- To‘lov provayderi hali ulanmagan: admin to‘lovni tekshirgach so‘rovni tasdiqlaydi. Bot tasdiqlanganda sayt profiliga bog‘langan Telegram foydalanuvchiga PRO obuna yozadi.

## Test natijalari
Telegram Mini App ichida test yakunlanganda natija `quiz-result` funksiyasiga yuboriladi. Funksiya Telegram `initData` imzosini serverda tekshiradi; foydalanuvchi ID'si mijoz yuborgan qiymatdan olinmaydi.

## Xavfsizlik
- Bot tokeni faqat Supabase Edge Function Secrets ichida saqlansin.
- Supabase secret/service-role kalitlarini GitHub, HTML yoki JavaScript fayllariga joylamang.
- `quiz_results`, `bot_pro_requests`, `promo_codes` jadvallarida RLS yoqilgan va brauzer rollariga bevosita ruxsat berilmagan.
