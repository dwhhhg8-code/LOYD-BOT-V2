'use strict'

const sections = [
  {
    title: '📥 التحميل',
    rows: [
      ['aio / download', 'تحميل من أي منصة'],
      ['ytmp3 / ytmp4', 'تحميل صوت/فيديو يوتيوب'],
      ['yts / ytsearch', 'بحث في يوتيوب'],
      ['tiktok / tt', 'تحميل تيك توك'],
      ['ig / igdl', 'تحميل إنستغرام'],
      ['fb / fbdl', 'تحميل فيسبوك'],
      ['pin', 'بحث بينتيريست']
    ]
  },
  {
    title: '👥 المجموعات',
    rows: [
      ['antilink', 'تفعيل/تعطيل مكافحة الروابط'],
      ['warn / unwarn', 'تحذير / إزالة تحذير'],
      ['kick', 'طرد عضو'],
      ['promote / demote', 'ترقية / تنزيل أدمن'],
      ['tagall / hidetag', 'منشن الجميع'],
      ['welcome / goodbye', 'تفعيل الترحيب / الوداع']
    ]
  },
  {
    title: '🛒 المتجر',
    rows: [
      ['addproduk', 'إضافة منتج'],
      ['delproduk', 'حذف منتج'],
      ['listproduk', 'عرض المنتجات'],
      ['beliproduk', 'شراء منتج'],
      ['confirm', 'تأكيد طلب']
    ]
  },
  {
    title: '⚙️ النظام',
    rows: [
      ['public / self', 'الوضع العام / وضع المالك'],
      ['autoread / autotyping', 'القراءة / الكتابة التلقائية'],
      ['setppbot / delppbot', 'تغيير / حذف صورة البوت'],
      ['listowner / listres', 'قائمة المالكين / الموزعين'],
      ['backup', 'نسخة احتياطية من قاعدة البيانات']
    ]
  },
  {
    title: '🤖 الذكاء الاصطناعي',
    rows: [
      ['ai / gpt / بوت', 'محادثة الذكاء الاصطناعي'],
      ['link', 'تحليل الروابط']
    ]
  }
]

let handler = async (m, { conn, usedPrefix, command }) => {
  const p = usedPrefix || '.'
  const onlyDownload = command === 'downmenu'
  const list = onlyDownload ? sections.slice(0, 1) : sections

  let text = `╭─「 *${global.botname}* 」\n`
  text += `│ 👤 المالك: ${global.ownername}\n`
  text += `│ 📦 الإصدار: ${global.version}\n`
  text += `╰────────────────\n\n`

  for (const section of list) {
    text += `*${section.title}*\n`
    for (const [cmd, desc] of section.rows) {
      text += `  ${p}${cmd.split(' / ')[0]} — ${desc}\n`
    }
    text += '\n'
  }

  text += `> ${global.filename || global.botname}`

  return conn.sendMessage(m.chat, {
    text,
    contextInfo: {
      externalAdReply: {
        title: global.botname,
        body: `إصدار ${global.version}`,
        thumbnailUrl: global.thumb,
        sourceUrl: global.sch || '',
        mediaType: 1,
        renderLargerThumbnail: true
      }
    }
  }, { quoted: m })
}

handler.command = ['allmenu', 'downmenu']
handler.help = handler.command
handler.tags = ['main']

module.exports = handler
