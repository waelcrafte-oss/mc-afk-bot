  GNU nano 8.7.1              index.js               Modified
const mineflayer = require('mineflayer')
const express = require('express')
const app = express()

// سيرفر ويب وهمي عشان الاستضافة تفضل صاحية
app.get('/', (req, res) => res.send('Bot is running 24/7!'))
app.listen(process.env.PORT || 3000, () => console.log('Web se>

// إعدادات بوت ماينكرافت
const bot = mineflayer.createBot({
  host: 'Waelcraftllll.aternos.me',
  port: 59317,
  username: 'wael_craft',
  version: '1.26.20.4'       // اكتب إصدار سيرفرك بالضبط
})

bot.on('spawn', () => {
  console.log('البوت دخل السيرفر بنجاح!')
})

// منع الطرد بسبب الخمول (ينط كل دقيقة)
setInterval(() => {
  bot.setControlState('jump', true)
  setTimeout(() => bot.setControlState('jump', false), 500)
}, 60000)

bot.on('end', () => {
  console.log('الربط انقطع، جاري إعادة المحاولة...')
})


