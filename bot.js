
const TelegramBot = require("node-telegram-bot-api");
const schedule = require("node-schedule");

const token = "8764500434:AAGNLzN5fLOis6TowZcTSdRTEh-NUL8BzBY";
const bot = new TelegramBot(token, { polling: true });

const admin = "harshjatt302";

let users = [];
let autopostText = "";

// START
bot.onText(/\/start/, (msg) => {
  if(!users.includes(msg.chat.id)){
    users.push(msg.chat.id);
  }

  bot.sendMessage(msg.chat.id,"Choose Option 👇",{
    reply_markup:{
      keyboard:[
        ["💎 Premium"],
        ["🥵 Demo"],
        ["✅ Proof"]
      ],
      resize_keyboard:true
    }
  });
});

bot.on("message",(msg)=>{

  if(msg.text === "🥵 Demo"){
    bot.sendMessage(msg.chat.id,
`🔥 Demo Preview

Watch sample videos here:
https://t.me/+d-Le2s-cxOthZDY1`);
  }

  if(msg.text === "✅ Proof"){
    bot.sendMessage(msg.chat.id,
`✅ Payment Proofs

Check successful payment proofs here:
https://t.me/grouppaymentproofs`);
  }

  if(msg.text === "💎 Premium"){
    bot.sendPhoto(msg.chat.id,"./qr.jpg");

    bot.sendMessage(msg.chat.id,
`💎 Premium Access

Unlock exclusive premium videos and get access to our private channel.

💰 Price: ₹99

Please complete the payment using the QR code above.

After successful payment, send your screenshot here:

@Paymentverifyharshbot`);
  }

});

// Subscribers
bot.onText(/\/subscribers/, (msg)=>{
  if(msg.from.username !== admin) return;
  bot.sendMessage(msg.chat.id,`👥 Total Subscribers: ${users.length}`);
});

// Broadcast
bot.onText(/\/broadcast (.+)/,(msg,match)=>{
  if(msg.from.username !== admin) return;

  let text = match[1];

  users.forEach(id=>{
    bot.sendMessage(id,text);
  });
});

// Set autopost message
bot.onText(/\/setpost (.+)/,(msg,match)=>{
  if(msg.from.username !== admin) return;

  autopostText = match[1];
  bot.sendMessage(msg.chat.id,"✅ Auto post message saved");
});

// Schedule autopost
bot.onText(/\/autopost (.+)/,(msg,match)=>{
  if(msg.from.username !== admin) return;

  let time = match[1].split(":");

  schedule.scheduleJob(
  {hour: parseInt(time[0]), minute: parseInt(time[1])},
  function(){
    users.forEach(id=>{
      bot.sendMessage(id,autopostText);
    });
  });

  bot.sendMessage(msg.chat.id,"⏰ Auto post scheduled");
});
