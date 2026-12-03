# 𝐋𝐎𝐘𝐃 — WhatsApp Bot

<div align="center">
  <img src="https://files.catbox.moe/lgrhj3.jpg" alt="LOYD BOT" width="500"/>

  [![GitHub](https://img.shields.io/badge/GitHub-Loydsumer-blue?style=for-the-badge&logo=github)](https://github.com/Loydsumer)
  [![WhatsApp](https://img.shields.io/badge/WhatsApp-Owner-green?style=for-the-badge&logo=whatsapp)](https://wa.me/4917672339436)
  [![WhatsApp](https://img.shields.io/badge/WhatsApp-Channel-orange?style=for-the-badge&logo=whatsapp)](https://whatsapp.com/channel/0029Vb6kG3s0AgW2lYD8ad1L)

  **بوت واتساب خفيف وسريع مبني على [flash-baileys](https://github.com/dwhhhg8-code/---)**

  [التثبيت](#-التثبيت) • [الإعداد](#-الإعداد) • [المميزات](#-المميزات) • [الاستضافة](#-الاستضافة) • [الدعم](#-الدعم)
</div>

---

## 🌹 المميزات

- ✅ بوت خفيف وسريع
- ✅ يعتمد على مكتبة `flash-baileys` (fork متوافق مع Baileys)
- ✅ تسجيل الدخول بكود الإقران (Pairing Code) أو QR
- ✅ نظام متجر متكامل
- ✅ نظام مجموعات متقدم (تحذيرات، مكافحة روابط، ترحيب)
- ✅ أوامر تحميل من منصات متعددة
- ✅ قائمة أوامر تفاعلية (`.menu` / `.allmenu` / `.downmenu`)
- ✅ سهل التعديل والتخصيص

---

## 📦 المتطلبات

| المتطلب | الإصدار |
|---------|---------|
| Node.js | **v22 أو أحدث** |
| npm | v10 أو v11 (يدعم تثبيت Git) |
| ffmpeg | مثبت على النظام |
| flash-baileys | `github:dwhhhg8-code/---` |

> ⚠️ npm 12 يعطّل تثبيت الحزم من Git افتراضياً. إذا ظهر الخطأ `EALLOWGIT` استخدم:
> `npm install --allow-git=all`

---

## 🚀 التثبيت

### Termux (Android)

```bash
termux-setup-storage
pkg update -y && pkg upgrade -y
pkg install git nodejs ffmpeg -y
git clone https://github.com/dwhhhg8-code/LOYD-BOT-V2.git
cd LOYD-BOT-V2
npm install
npm start
```

### Linux / VPS

```bash
apt update -y && apt upgrade -y
apt install git nodejs ffmpeg -y
git clone https://github.com/dwhhhg8-code/LOYD-BOT-V2.git
cd LOYD-BOT-V2
npm install
npm start
```

---

## ⚙️ الإعداد

يمكن ضبط الإعدادات من متغيرات البيئة (مستحسن للاستضافة) أو من أعلى ملف `loyd.js`:

| المتغير | الوصف |
|---------|-------|
| `CODE_NUMBER` | رقم الواتساب مع كود الدولة بدون `+` لتسجيل الدخول بكود الإقران |
| `QR_NUMBER` | رقم أو أي قيمة مثل `true` لتسجيل الدخول بـ QR |
| `SESSION_NAME` | اسم مجلد الجلسة (افتراضي: `loydsession`) |
| `QRIS`, `DANA`, `GOPAY`, `OVO` | بيانات الدفع (اختياري) |
| `PTERO_DOMAIN`, `PTERO_APIKEY` | إعدادات لوحة Pterodactyl (اختياري) |
| `BOT_NAME` | اسم البوت الظاهر في القوائم والرسائل |
| `OWNER_NAME` | اسم المالك |
| `OWNER_NUMBER` | رقم المالك مع كود الدولة بدون `+` |
| `BOT_THUMB` | رابط صورة/شعار البوت |
| `PACK_NAME`, `AUTHOR`, `WATERMARK` | حقوق الملصقات والعلامة المائية |
| `CHANNEL_NAME`, `CHANNEL_ID`, `CHANNEL_LINK` | اسم القناة ومعرّفها ورابطها |
| `FOOTER` | النص أسفل الرسائل |
| `ERROR_VIDEO` | فيديو رسائل رفض الصلاحيات (اختياري) |

مثال:

```bash
CODE_NUMBER=966501234567 npm start
```

لتعديل اسم البوت والمالك افتح `loyd.js` وعدّل:

```js
global.botname   = "𝐋𝐎𝐘𝐃"
global.ownername = "مطور البوت"
global.botNumber = "4917672339436"
global.suittag   = "4917672339436"
global.thumb     = "https://files.catbox.moe/lgrhj3.jpg"
```

أو غيّر الهوية بالكامل (الاسم، الحقوق، الصور، القناة) بدون تعديل الكود:

```bash
BOT_NAME="𝐒𝐏𝐈𝐃𝐄𝐑" \
OWNER_NAME="اسمك" \
OWNER_NUMBER="4917672339436" \
BOT_THUMB="https://example.com/spider.jpg" \
PACK_NAME="𝐒 𝐏 𝐈 𝐃 𝐄 𝐑" \
WATERMARK="𝐒𝐏𝐈𝐃𝐄𝐑" \
CHANNEL_NAME="𝐒𝐏𝐈𝐃𝐄𝐑" \
CHANNEL_ID="120363xxxxxxxxxx@newsletter" \
CHANNEL_LINK="https://whatsapp.com/channel/xxxxxxxx" \
npm start
```

---

## 🌐 الاستضافة

### Katabump / Pterodactyl

1. أنشئ سيرفر Node.js (إصدار 22+)
2. ارفع ملفات البوت
3. ضع `node loyd.js` كأمر التشغيل
4. أضف متغير `CODE_NUMBER` أو `QR_NUMBER`
5. شغّل وانسخ كود الإقران من السجلّات

### Replit

```bash
git clone https://github.com/dwhhhg8-code/LOYD-BOT-V2.git
cd LOYD-BOT-V2
npm install
npm start
```

---

## 📋 الأوامر

### 📥 التحميل
| الأمر | الوصف |
|-------|-------|
| `.download` / `.aio` | تحميل من أي منصة |
| `.ytmp4` | فيديو يوتيوب |
| `.ytmp3` | صوت يوتيوب |
| `.yts` / `.ytsearch` | بحث يوتيوب |
| `.tiktok` / `.tt` | تحميل تيك توك |
| `.ig` / `.igdl` | تحميل إنستغرام |
| `.fb` / `.fbdl` | تحميل فيسبوك |
| `.pin` | بحث بينتيريست |

### 👥 المجموعات
| الأمر | الوصف |
|-------|-------|
| `.antilink` | تفعيل/تعطيل مكافحة الروابط |
| `.warn` / `.unwarn` | تحذير / إزالة تحذير |
| `.kick` | طرد عضو |
| `.promote` / `.demote` | ترقية / تنزيل أدمن |
| `.tagall` / `.hidetag` | منشن الجميع |
| `.welcome` / `.goodbye` | تفعيل الترحيب / الوداع |

### 🛒 المتجر
| الأمر | الوصف |
|-------|-------|
| `.addproduk` | إضافة منتج |
| `.delproduk` | حذف منتج |
| `.listproduk` | عرض المنتجات |
| `.beliproduk` | شراء منتج |
| `.confirm` | تأكيد طلب |

### ⚙️ النظام
| الأمر | الوصف |
|-------|-------|
| `.menu` | القائمة الرئيسية |
| `.allmenu` | جميع الأوامر |
| `.downmenu` | أوامر التحميل |
| `.sc` | معلومات البوت |
| `.public` | تفعيل الوضع العام |
| `.self` | تفعيل وضع المالك |

---

## 🛠 استكشاف الأخطاء

- **`EALLOWGIT` أثناء التثبيت:** استخدم `npm install --allow-git=all` أو npm 10/11.
- **لا يظهر كود الإقران:** تأكد أن `CODE_NUMBER` صحيح ويحتوي كود الدولة بدون `+`.
- **إعادة تسجيل الدخول:** احذف مجلد الجلسة (`loydsession` افتراضياً) ثم شغّل البوت.
- **خطأ في ffmpeg:** تأكد من تثبيت `ffmpeg` على النظام.

---

## 👤 الدعم

- **المالك:** [تواصل معي](https://wa.me/4917672339436)
- **القناة:** [انضم هنا](https://whatsapp.com/channel/0029Vb6kG3s0AgW2lYD8ad1L)

---

<div align="center">

**صُنع بـ ❤️ بواسطة [Loydsumer](https://github.com/Loydsumer)**

**© 2026 𝐋𝐎𝐘𝐃 — جميع الحقوق محفوظة**

</div>
