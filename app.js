/* Hisaab: a khata (credit book) for shops. Stored only on this phone. Amounts are kept in paise to avoid rounding errors. */
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastT;function toast(m,act,fn){
  const t=$('toast');t.textContent=m;
  if(act){const b=document.createElement('button');b.textContent=act;b.onclick=()=>{t.style.display='none';fn()};t.append(' ',b)}
  t.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>t.style.display='none',act?6000:2400);
}

/* ---------- words: English, हिंदी, ਪੰਜਾਬੀ ---------- */
const W={
brand:['Hisaab','हिसाब','ਹਿਸਾਬ'],
setupTitle:['Set up your khata','अपना खाता शुरू करें','ਆਪਣਾ ਖਾਤਾ ਸ਼ੁਰੂ ਕਰੋ'],
language:['Language','भाषा','ਭਾਸ਼ਾ'],
shopName:['Shop name','दुकान का नाम','ਦੁਕਾਨ ਦਾ ਨਾਮ'],
upi:['Your UPI ID (for payment links)','आपकी UPI ID (पेमेंट लिंक के लिए)','ਤੁਹਾਡੀ UPI ID (ਪੇਮੈਂਟ ਲਿੰਕ ਲਈ)'],
upiHint:['Like 98xxxxxx10@ybl. You can add it later.','जैसे 98xxxxxx10@ybl. बाद में भी जोड़ सकते हैं।','ਜਿਵੇਂ 98xxxxxx10@ybl. ਬਾਅਦ ਵਿੱਚ ਵੀ ਜੋੜ ਸਕਦੇ ਹੋ।'],
start:['Start my khata','खाता शुरू करें','ਖਾਤਾ ਸ਼ੁਰੂ ਕਰੋ'],
privacy:['Everything stays on this phone. Nothing is uploaded.','सब कुछ इसी फ़ोन में रहता है। कुछ भी अपलोड नहीं होता।','ਸਭ ਕੁਝ ਇਸੇ ਫ਼ੋਨ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ। ਕੁਝ ਵੀ ਅੱਪਲੋਡ ਨਹੀਂ ਹੁੰਦਾ।'],
toCollect:['To collect','लेने हैं','ਲੈਣੇ ਹਨ'],
advanceHeld:['Advance with you','आपके पास एडवांस','ਤੁਹਾਡੇ ਕੋਲ ਐਡਵਾਂਸ'],
fromN:['from {n} customers','{n} ग्राहकों से','{n} ਗਾਹਕਾਂ ਤੋਂ'],
fromOne:['from 1 customer','1 ग्राहक से','1 ਗਾਹਕ ਤੋਂ'],
search:['Search customer','ग्राहक खोजें','ਗਾਹਕ ਲੱਭੋ'],
sortDue:['Most due','सबसे ज़्यादा बाकी','ਸਭ ਤੋਂ ਵੱਧ ਬਾਕੀ'],
sortRecent:['Recent','हाल के','ਹਾਲੀਆ'],
sortName:['A–Z','नाम से','ਨਾਮ ਨਾਲ'],
addCustomer:['+ Add customer','+ ग्राहक जोड़ें','+ ਗਾਹਕ ਜੋੜੋ'],
newCustomer:['New customer','नया ग्राहक','ਨਵਾਂ ਗਾਹਕ'],
noCustomers:['No customers yet. Add your first one.','अभी कोई ग्राहक नहीं। पहला ग्राहक जोड़ें।','ਹਾਲੇ ਕੋਈ ਗਾਹਕ ਨਹੀਂ। ਪਹਿਲਾ ਗਾਹਕ ਜੋੜੋ।'],
noMatch:['No customer with that name.','इस नाम का कोई ग्राहक नहीं।','ਇਸ ਨਾਮ ਦਾ ਕੋਈ ਗਾਹਕ ਨਹੀਂ।'],
name:['Name','नाम','ਨਾਮ'],
phone:['Mobile number (for WhatsApp)','मोबाइल नंबर (WhatsApp के लिए)','ਮੋਬਾਈਲ ਨੰਬਰ (WhatsApp ਲਈ)'],
save:['Save','सेव करें','ਸੇਵ ਕਰੋ'],
cancel:['Cancel','रद्द करें','ਰੱਦ ਕਰੋ'],
adv:['Advance','एडवांस','ਐਡਵਾਂਸ'],
settled:['Settled','हिसाब बराबर','ਹਿਸਾਬ ਬਰਾਬਰ'],
gave:['Gave on credit','उधार दिया','ਉਧਾਰ ਦਿੱਤਾ'],
got:['Got payment','पैसे मिले','ਪੈਸੇ ਮਿਲੇ'],
gaveCol:['Gave','दिया','ਦਿੱਤਾ'],
gotCol:['Got','मिला','ਮਿਲਿਆ'],
entryCol:['Entry','एंट्री','ਐਂਟਰੀ'],
balCol:['Balance','बाकी','ਬਾਕੀ'],
amount:['Amount','रकम','ਰਕਮ'],
note:['Note (optional), e.g. 2 kg sugar','नोट (ज़रूरी नहीं), जैसे 2 किलो चीनी','ਨੋਟ (ਜ਼ਰੂਰੀ ਨਹੀਂ), ਜਿਵੇਂ 2 ਕਿੱਲੋ ਖੰਡ'],
date:['Date','तारीख़','ਤਾਰੀਖ਼'],
remind:['WhatsApp reminder','WhatsApp रिमाइंडर','WhatsApp ਰਿਮਾਈਂਡਰ'],
statement:['Statement','स्टेटमेंट','ਸਟੇਟਮੈਂਟ'],
call:['Call','कॉल करें','ਕਾਲ ਕਰੋ'],
editCust:['Edit details','जानकारी बदलें','ਜਾਣਕਾਰੀ ਬਦਲੋ'],
del:['Delete','हटाएँ','ਹਟਾਓ'],
noEntries:['No entries yet. Use the buttons below.','अभी कोई एंट्री नहीं। नीचे के बटन इस्तेमाल करें।','ਹਾਲੇ ਕੋਈ ਐਂਟਰੀ ਨਹੀਂ। ਹੇਠਾਂ ਦੇ ਬਟਨ ਵਰਤੋ।'],
enterAmount:['Enter an amount','रकम लिखें','ਰਕਮ ਲਿਖੋ'],
saved:['Saved','सेव हो गया','ਸੇਵ ਹੋ ਗਿਆ'],
deleted:['Deleted','हटा दिया','ਹਟਾ ਦਿੱਤਾ'],
delEntryQ:['Delete this entry?','यह एंट्री हटाएँ?','ਇਹ ਐਂਟਰੀ ਹਟਾਓ?'],
delCustQ:['Delete {name} and all their entries? This can\'t be undone.','{name} और उनकी सारी एंट्री हटाएँ? यह वापस नहीं होगा।','{name} ਅਤੇ ਉਹਨਾਂ ਦੀਆਂ ਸਾਰੀਆਂ ਐਂਟਰੀਆਂ ਹਟਾਓ? ਇਹ ਵਾਪਸ ਨਹੀਂ ਹੋਵੇਗਾ।'],
delCust:['Delete customer','ग्राहक हटाएँ','ਗਾਹਕ ਹਟਾਓ'],
noPhone:['Add a mobile number for this customer first.','पहले इस ग्राहक का मोबाइल नंबर जोड़ें।','ਪਹਿਲਾਂ ਇਸ ਗਾਹਕ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਜੋੜੋ।'],
nothingDue:['Nothing is due from {name}.','{name} से कुछ भी बाकी नहीं।','{name} ਤੋਂ ਕੁਝ ਵੀ ਬਾਕੀ ਨਹੀਂ।'],
msg:['Namaste {name} ji, ₹{amt} is pending at {shop}.\n{pay}Thank you!','नमस्ते {name} जी, {shop} में आपके ₹{amt} बाकी हैं।\n{pay}धन्यवाद!','ਸਤ ਸ੍ਰੀ ਅਕਾਲ {name} ਜੀ, {shop} ਵਿੱਚ ਤੁਹਾਡੇ ₹{amt} ਬਾਕੀ ਹਨ।\n{pay}ਧੰਨਵਾਦ!'],
msgPay:['Pay by UPI here: {link}\n','यहाँ से UPI से भुगतान करें: {link}\n','ਇੱਥੋਂ UPI ਨਾਲ ਭੁਗਤਾਨ ਕਰੋ: {link}\n'],
settings:['Settings','सेटिंग्स','ਸੈਟਿੰਗਾਂ'],
shopInfo:['Shop details','दुकान की जानकारी','ਦੁਕਾਨ ਦੀ ਜਾਣਕਾਰੀ'],
badUpi:['That UPI ID doesn\'t look right. It should look like name@bank.','यह UPI ID सही नहीं लगती। ऐसी होनी चाहिए: name@bank','ਇਹ UPI ID ਸਹੀ ਨਹੀਂ ਲੱਗਦੀ। ਇਸ ਤਰ੍ਹਾਂ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ: name@bank'],
backup:['Backup','बैकअप','ਬੈਕਅੱਪ'],
backupHint:['Your khata is only on this phone. Save a backup file often and send it to yourself on WhatsApp or Google Drive.','आपका खाता सिर्फ़ इसी फ़ोन में है। बैकअप फ़ाइल बार-बार सेव करें और खुद को WhatsApp या Google Drive पर भेजें।','ਤੁਹਾਡਾ ਖਾਤਾ ਸਿਰਫ਼ ਇਸੇ ਫ਼ੋਨ ਵਿੱਚ ਹੈ। ਬੈਕਅੱਪ ਫ਼ਾਈਲ ਵਾਰ-ਵਾਰ ਸੇਵ ਕਰੋ ਅਤੇ ਆਪਣੇ ਆਪ ਨੂੰ WhatsApp ਜਾਂ Google Drive ਤੇ ਭੇਜੋ।'],
saveBackup:['Save backup','बैकअप सेव करें','ਬੈਕਅੱਪ ਸੇਵ ਕਰੋ'],
restore:['Restore backup','बैकअप वापस लाएँ','ਬੈਕਅੱਪ ਵਾਪਸ ਲਿਆਓ'],
restoreQ:['Replace everything on this phone with this backup ({n} customers)?','इस फ़ोन का सारा डेटा इस बैकअप ({n} ग्राहक) से बदलें?','ਇਸ ਫ਼ੋਨ ਦਾ ਸਾਰਾ ਡਾਟਾ ਇਸ ਬੈਕਅੱਪ ({n} ਗਾਹਕ) ਨਾਲ ਬਦਲੋ?'],
badBackup:['That file is not a Hisaab backup.','यह हिसाब की बैकअप फ़ाइल नहीं है।','ਇਹ ਹਿਸਾਬ ਦੀ ਬੈਕਅੱਪ ਫ਼ਾਈਲ ਨਹੀਂ ਹੈ।'],
restored:['Backup restored','बैकअप वापस आ गया','ਬੈਕਅੱਪ ਵਾਪਸ ਆ ਗਿਆ'],
backupDays:['No backup for {d} days.','{d} दिन से बैकअप नहीं लिया।','{d} ਦਿਨਾਂ ਤੋਂ ਬੈਕਅੱਪ ਨਹੀਂ ਲਿਆ।'],
backupNever:['You haven\'t saved a backup yet.','अभी तक बैकअप नहीं लिया।','ਹਾਲੇ ਤੱਕ ਬੈਕਅੱਪ ਨਹੀਂ ਲਿਆ।'],
pin:['PIN lock','PIN लॉक','PIN ਲਾਕ'],
pinHint:['Ask for a 4-digit PIN when the khata opens.','खाता खोलने पर 4 अंकों का PIN माँगें।','ਖਾਤਾ ਖੋਲ੍ਹਣ ਤੇ 4 ਅੰਕਾਂ ਦਾ PIN ਮੰਗੋ।'],
setPin:['Set PIN','PIN लगाएँ','PIN ਲਗਾਓ'],
removePin:['Remove PIN','PIN हटाएँ','PIN ਹਟਾਓ'],
enterPin:['Enter your PIN','अपना PIN डालें','ਆਪਣਾ PIN ਪਾਓ'],
newPin:['Choose a 4-digit PIN','4 अंकों का PIN चुनें','4 ਅੰਕਾਂ ਦਾ PIN ਚੁਣੋ'],
pinAgain:['Enter the same PIN again','वही PIN दोबारा डालें','ਉਹੀ PIN ਦੁਬਾਰਾ ਪਾਓ'],
wrongPin:['Wrong PIN','गलत PIN','ਗਲਤ PIN'],
pinMismatch:['The PINs didn\'t match. Try again.','PIN मेल नहीं खाए। फिर से कोशिश करें।','PIN ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'],
pinSet:['PIN set','PIN लग गया','PIN ਲੱਗ ਗਿਆ'],
pinForgot:['Forgot the PIN? Clear this site\'s data in your browser settings, then restore your backup.','PIN भूल गए? ब्राउज़र सेटिंग्स में इस साइट का डेटा मिटाएँ, फिर बैकअप वापस लाएँ।','PIN ਭੁੱਲ ਗਏ? ਬ੍ਰਾਊਜ਼ਰ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਇਸ ਸਾਈਟ ਦਾ ਡਾਟਾ ਮਿਟਾਓ, ਫਿਰ ਬੈਕਅੱਪ ਵਾਪਸ ਲਿਆਓ।'],
done:['Done','ठीक है','ਠੀਕ ਹੈ'],
stmtFor:['Statement for {name}','{name} का स्टेटमेंट','{name} ਦੀ ਸਟੇਟਮੈਂਟ'],
sendWa:['Send on WhatsApp','WhatsApp पर भेजें','WhatsApp ਤੇ ਭੇਜੋ'],
print:['Print or save as PDF','प्रिंट या PDF सेव करें','ਪ੍ਰਿੰਟ ਜਾਂ PDF ਸੇਵ ਕਰੋ'],
today:['Today','आज','ਅੱਜ'],
yesterday:['Yesterday','कल','ਕੱਲ੍ਹ'],
nEntries:['{n} entries','{n} एंट्री','{n} ਐਂਟਰੀਆਂ'],
oneEntry:['1 entry','1 एंट्री','1 ਐਂਟਰੀ'],
noUpiYet:['Add your UPI ID in Settings to include a payment link.','पेमेंट लिंक के लिए सेटिंग्स में अपनी UPI ID जोड़ें।','ਪੇਮੈਂਟ ਲਿੰਕ ਲਈ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਆਪਣੀ UPI ID ਜੋੜੋ।'],
needName:['Enter a name','नाम लिखें','ਨਾਮ ਲਿਖੋ'],
dupName:['There\'s already a customer with this name.','इस नाम का ग्राहक पहले से है।','ਇਸ ਨਾਮ ਦਾ ਗਾਹਕ ਪਹਿਲਾਂ ਤੋਂ ਹੈ।'],
badPhone:['Enter a 10-digit mobile number.','10 अंकों का मोबाइल नंबर लिखें।','10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।'],
editEntry:['Edit entry','एंट्री बदलें','ਐਂਟਰੀ ਬਦਲੋ'],
wipe:['Delete everything','सब कुछ हटाएँ','ਸਭ ਕੁਝ ਹਟਾਓ'],
wipeQ:['Delete all customers and entries on this phone? Save a backup first if you might need them.','इस फ़ोन से सारे ग्राहक और एंट्री हटाएँ? ज़रूरत हो तो पहले बैकअप सेव करें।','ਇਸ ਫ਼ੋਨ ਤੋਂ ਸਾਰੇ ਗਾਹਕ ਅਤੇ ਐਂਟਰੀਆਂ ਹਟਾਓ? ਲੋੜ ਹੋਵੇ ਤਾਂ ਪਹਿਲਾਂ ਬੈਕਅੱਪ ਸੇਵ ਕਰੋ।'],
total:['Total','कुल','ਕੁੱਲ'],
stmtText:['{shop}: statement for {name}\n{lines}\nBalance: {bal}','{shop}: {name} का हिसाब\n{lines}\nबाकी: {bal}','{shop}: {name} ਦਾ ਹਿਸਾਬ\n{lines}\nਬਾਕੀ: {bal}'],
last10:['(last 10 entries)','(आखिरी 10 एंट्री)','(ਆਖਰੀ 10 ਐਂਟਰੀਆਂ)'],
customers:['Customers','ग्राहक','ਗਾਹਕ'],
suppliers:['Suppliers','सप्लायर','ਸਪਲਾਇਰ'],
addSupplier:['+ Add supplier','+ सप्लायर जोड़ें','+ ਸਪਲਾਇਰ ਜੋੜੋ'],
newSupplier:['New supplier','नया सप्लायर','ਨਵਾਂ ਸਪਲਾਇਰ'],
noSuppliers:['No suppliers yet. Add the wholesalers you buy from on credit.','अभी कोई सप्लायर नहीं। जिन होलसेलरों से उधार माल लेते हैं, उन्हें जोड़ें।','ਹਾਲੇ ਕੋਈ ਸਪਲਾਇਰ ਨਹੀਂ। ਜਿਨ੍ਹਾਂ ਹੋਲਸੇਲਰਾਂ ਤੋਂ ਉਧਾਰ ਮਾਲ ਲੈਂਦੇ ਹੋ, ਉਹਨਾਂ ਨੂੰ ਜੋੜੋ।'],
youOwe:['You owe','आपको देने हैं','ਤੁਸੀਂ ਦੇਣੇ ਹਨ'],
advPaid:['Advance paid','एडवांस दिया','ਐਡਵਾਂਸ ਦਿੱਤਾ'],
toN:['to {n} suppliers','{n} सप्लायरों को','{n} ਸਪਲਾਇਰਾਂ ਨੂੰ'],
toOne:['to 1 supplier','1 सप्लायर को','1 ਸਪਲਾਇਰ ਨੂੰ'],
gotGoods:['Got goods on credit','उधार माल लिया','ਉਧਾਰ ਮਾਲ ਲਿਆ'],
paidThem:['Paid them','पैसे दिए','ਪੈਸੇ ਦਿੱਤੇ'],
payBy:['Will pay on','भुगतान की तारीख़','ਭੁਗਤਾਨ ਦੀ ਤਾਰੀਖ਼'],
setPayBy:['Set a pay-by date','भुगतान की तारीख़ रखें','ਭੁਗਤਾਨ ਦੀ ਤਾਰੀਖ਼ ਰੱਖੋ'],
change:['Change','बदलें','ਬਦਲੋ'],
clear:['Clear','हटाएँ','ਹਟਾਓ'],
dueToday:['Due today or overdue','आज या पहले से बाकी','ਅੱਜ ਜਾਂ ਪਹਿਲਾਂ ਤੋਂ ਬਾਕੀ'],
overdue:['overdue','देर हो गई','ਦੇਰ ਹੋ ਗਈ'],
calcHint:['You can add up: 120+45×2','जोड़ भी सकते हैं: 120+45×2','ਜੋੜ ਵੀ ਸਕਦੇ ਹੋ: 120+45×2'],
pickContact:['Pick from phone contacts','फ़ोन कॉन्टैक्ट से चुनें','ਫ਼ੋਨ ਕਾਂਟੈਕਟ ਤੋਂ ਚੁਣੋ'],
reminderTitle:['Reminder for {name}','{name} के लिए रिमाइंडर','{name} ਲਈ ਰਿਮਾਈਂਡਰ'],
reminderHint:['Check the message and change it if you like.','मैसेज देख लें, चाहें तो बदल दें।','ਮੈਸੇਜ ਵੇਖ ਲਓ, ਚਾਹੋ ਤਾਂ ਬਦਲ ਦਿਓ।'],
sendSms:['Send SMS','SMS भेजें','SMS ਭੇਜੋ'],
undo:['Undo','वापस करें','ਵਾਪਸ ਕਰੋ'],
reports:['Reports','रिपोर्ट','ਰਿਪੋਰਟ'],
pToday:['Today','आज','ਅੱਜ'],
pWeek:['7 days','7 दिन','7 ਦਿਨ'],
pMonth:['This month','इस महीने','ਇਸ ਮਹੀਨੇ'],
pAll:['All time','शुरू से','ਸ਼ੁਰੂ ਤੋਂ'],
rGiven:['Credit given','उधार दिया','ਉਧਾਰ ਦਿੱਤਾ'],
rCollected:['Payments received','पैसे मिले','ਪੈਸੇ ਮਿਲੇ'],
rBought:['Bought on credit','उधार माल लिया','ਉਧਾਰ ਮਾਲ ਲਿਆ'],
rPaid:['Paid to suppliers','सप्लायरों को दिए','ਸਪਲਾਇਰਾਂ ਨੂੰ ਦਿੱਤੇ'],
rLast14:['Last 14 days','पिछले 14 दिन','ਪਿਛਲੇ 14 ਦਿਨ'],
rTop:['Biggest dues','सबसे बड़े बकाया','ਸਭ ਤੋਂ ਵੱਡੇ ਬਕਾਏ'],
rNothing:['Nothing in this period.','इस समय में कुछ नहीं।','ਇਸ ਸਮੇਂ ਵਿੱਚ ਕੁਝ ਨਹੀਂ।'],
exportX:['Export for Excel','Excel के लिए एक्सपोर्ट','Excel ਲਈ ਐਕਸਪੋਰਟ'],
shopQr:['Shop QR for your counter','काउंटर के लिए दुकान का QR','ਕਾਊਂਟਰ ਲਈ ਦੁਕਾਨ ਦਾ QR'],
scanToPay:['Scan to pay with any UPI app','किसी भी UPI ऐप से स्कैन करके भुगतान करें','ਕਿਸੇ ਵੀ UPI ਐਪ ਨਾਲ ਸਕੈਨ ਕਰਕੇ ਭੁਗਤਾਨ ਕਰੋ'],
needUpi:['Add your UPI ID in Settings first.','पहले सेटिंग्स में अपनी UPI ID जोड़ें।','ਪਹਿਲਾਂ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਆਪਣੀ UPI ID ਜੋੜੋ।'],
printQr:['Print QR','QR प्रिंट करें','QR ਪ੍ਰਿੰਟ ਕਰੋ'],
tools:['Tools','टूल','ਟੂਲ'],
mergeName:['Name','नाम','ਨਾਮ'],
addPhoto:['📷 Add bill photo','📷 बिल की फ़ोटो जोड़ें','📷 ਬਿੱਲ ਦੀ ਫ਼ੋਟੋ ਜੋੜੋ'],
maxPhotos:['Up to 3 photos per entry','एक एंट्री में 3 फ़ोटो तक','ਇੱਕ ਐਂਟਰੀ ਵਿੱਚ 3 ਫ਼ੋਟੋਆਂ ਤੱਕ'],
photoBad:['That photo could not be opened. Try another one.','यह फ़ोटो नहीं खुली। दूसरी आज़माएँ।','ਇਹ ਫ਼ੋਟੋ ਨਹੀਂ ਖੁੱਲ੍ਹੀ। ਹੋਰ ਅਜ਼ਮਾਓ।'],
sharePhoto:['Share','शेयर करें','ਸ਼ੇਅਰ ਕਰੋ'],
close:['Close','बंद करें','ਬੰਦ ਕਰੋ'],
removePhoto:['Remove photo','फ़ोटो हटाएँ','ਫ਼ੋਟੋ ਹਟਾਓ'],
billPhoto:['Bill photo','बिल की फ़ोटो','ਬਿੱਲ ਦੀ ਫ਼ੋਟੋ'],
backupSaved:['Backup saved ({size})','बैकअप सेव हो गया ({size})','ਬੈਕਅੱਪ ਸੇਵ ਹੋ ਗਿਆ ({size})'],
supMsg:['Namaste {name} ji, this is {shop}. Our account with you:\n{lines}\nBalance: {bal}','नमस्ते {name} जी, {shop} से। आपके साथ हमारा हिसाब:\n{lines}\nबाकी: {bal}','ਸਤ ਸ੍ਰੀ ਅਕਾਲ {name} ਜੀ, {shop} ਤੋਂ। ਤੁਹਾਡੇ ਨਾਲ ਸਾਡਾ ਹਿਸਾਬ:\n{lines}\nਬਾਕੀ: {bal}']
};
const LANGS=[['en','English'],['hi','हिंदी'],['pa','ਪੰਜਾਬੀ']];

/* ---------- data ---------- */
const DEF={v:1,lang:'en',shop:null,custs:[],ents:[],lastBackup:0,pin:null};
let D;try{D=Object.assign({},DEF,JSON.parse(localStorage.getItem('hisaab')||'{}'))}catch(e){D=structuredClone(DEF)}
function save(){try{localStorage.setItem('hisaab',JSON.stringify(D))}catch(e){toast('Phone storage is full. Save a backup now.')}}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
const L=()=>Math.max(0,LANGS.findIndex(l=>l[0]===D.lang));
function T(k,vars){let s=(W[k]||[k])[L()]||W[k][0];if(vars)for(const [a,b] of Object.entries(vars))s=s.split('{'+a+'}').join(b);return s}
const money=p=>{const v=Math.abs(p)/100,f=p%100!==0;return v.toLocaleString('en-IN',{minimumFractionDigits:f?2:0,maximumFractionDigits:2})};
const rupees=p=>'₹'+money(p);
const plain=money;
const toPaise=v=>{const n=Math.round(parseFloat(String(v).replace(/[,\s₹]/g,''))*100);return isFinite(n)?n:0};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
// dates in the phone's own time zone (toISOString would use UTC and show yesterday after midnight)
const localISO=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const todayISO=()=>localISO(new Date());
const LOC=()=>['en-IN','hi-IN','pa-IN'][L()];
function fmtDate(iso){
  if(iso===todayISO())return T('today');
  const y=new Date();y.setDate(y.getDate()-1);
  if(iso===y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0'))return T('yesterday');
  return new Date(iso+'T12:00').toLocaleDateString(LOC(),{day:'numeric',month:'short',year:iso.slice(0,4)===todayISO().slice(0,4)?undefined:'numeric'});
}
function balance(cid){let b=0;for(const e of D.ents)if(e.cid===cid)b+=e.t==='gave'?e.amt:-e.amt;return b}
function lastAt(cid){let a=0;for(const e of D.ents)if(e.cid===cid&&e.at>a)a=e.at;return a}
function entsOf(cid){return D.ents.filter(e=>e.cid===cid).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.at-b.at)}
const COLORS=['#1e3a8a','#8e1b1b','#0f766e','#7c3aed','#b45309','#be185d','#15803d','#334155'];
const avColor=name=>{let h=0;for(const ch of name)h=(h*31+ch.charCodeAt(0))>>>0;return COLORS[h%COLORS.length]};
const initial=n=>[...n.trim()][0]?.toUpperCase()||'?';
function balLabel(b){return b>0?['due',T('toCollect')]:b<0?['got',T('adv')]:['zero',T('settled')]}
function cleanPhone(p){let d=String(p||'').replace(/\D/g,'');if(d.length===12&&d.startsWith('91'))d=d.slice(2);if(d.length===11&&d.startsWith('0'))d=d.slice(1);return d}
const okUpi=u=>/^[a-zA-Z0-9._-]{2,256}@[a-zA-Z][a-zA-Z0-9.-]{1,63}$/.test(u);

/* ---------- bill photos: shrunk to ~150 KB JPEGs, kept in IndexedDB, referenced by id from the entry ---------- */
const PDB=new Promise((res,rej)=>{const r=indexedDB.open('hisaab-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function pTx(mode,fn){const db=await PDB;return new Promise((res,rej)=>{const tx=db.transaction('p',mode);let out;const q=fn(tx.objectStore('p'));if(q)q.onsuccess=()=>{out=q.result};tx.oncomplete=()=>res(out);tx.onerror=()=>rej(tx.error)})}
const photoGet=id=>pTx('readonly',st=>st.get(id));
const photoPut=(id,blob)=>pTx('readwrite',st=>st.put(blob,id));
const photoKeys=()=>pTx('readonly',st=>st.getAllKeys());
const photoDel=id=>pTx('readwrite',st=>st.delete(id));
async function shrinkPhoto(file){
  let img;
  try{img=await createImageBitmap(file,{imageOrientation:'from-image'})}
  catch(e){img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file)})}
  const w=img.width,h=img.height,k=Math.min(1,1400/Math.max(w,h)),cv=document.createElement('canvas');
  cv.width=Math.round(w*k);cv.height=Math.round(h*k);
  const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0,cv.width,cv.height);
  return new Promise(res=>cv.toBlob(res,'image/jpeg',.72));
}
// photos no entry points to any more (deleted entries, cancelled forms) are cleared out after a while
async function gcPhotos(){try{const used=new Set(D.ents.flatMap(e=>e.ph||[]));for(const k of await photoKeys())if(!used.has(k))await photoDel(k)}catch(e){}}
const blobToData=b=>new Promise(res=>{const r=new FileReader();r.onload=()=>res(r.result);r.readAsDataURL(b)});
const dataToBlob=d=>fetch(d).then(r=>r.blob());
const fmtSize=n=>n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
async function viewPhoto(id,title){
  const b=await photoGet(id);if(!b)return;const url=URL.createObjectURL(b);
  const v=document.createElement('div');v.className='viewer';v.setAttribute('role','dialog');v.setAttribute('aria-label',T('billPhoto'));
  v.innerHTML='<img alt="'+esc(T('billPhoto'))+'"><div class="vbar"><button class="btn ghost" data-a="share">'+T('sharePhoto')+'</button><button class="btn" data-a="close">'+T('close')+'</button></div>';
  v.querySelector('img').src=url;document.body.appendChild(v);
  const close=()=>{v.remove();URL.revokeObjectURL(url)};
  v.onclick=async e=>{
    const a=e.target.dataset&&e.target.dataset.a;
    if(a==='close'||e.target===v)close();
    if(a==='share'){const f=new File([b],'bill-'+(title||'photo').replace(/[^\w-]+/g,'_')+'.jpg',{type:'image/jpeg'});
      if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:title||''})}catch(err){}}
      else{const l=document.createElement('a');l.href=url;l.download=f.name;l.click()}}
  };
  v.querySelector('[data-a=close]').focus();
}

/* ---------- helpers for customers and suppliers ---------- */
const kindOf=c=>c&&c.kind==='s'?'s':'c';
// balance = gave − got. For a customer, positive means they owe you. For a supplier, negative means you owe them.
function balLabelK(b,k){
  if(k==='s')return b<0?['due',T('youOwe')]:b>0?['got',T('advPaid')]:['zero',T('settled')];
  return balLabel(b);
}
const owed=(b,k)=>k==='s'?-b:b;   // the number that matters for this kind
function safeCalc(str){
  // a tiny calculator for the amount box: numbers, + − × ÷ and brackets only
  const s=String(str).replace(/[,\s₹]/g,'').replace(/[×x]/gi,'*').replace(/÷/g,'/').replace(/−/g,'-');
  if(!s)return NaN;if(!/^[\d.+\-*/()]+$/.test(s))return NaN;
  let i=0;
  const num=()=>{const m=/^\d*\.?\d+/.exec(s.slice(i));if(!m)throw 0;i+=m[0].length;return parseFloat(m[0])};
  const atom=()=>{if(s[i]==='('){i++;const v=expr();if(s[i++]!==')')throw 0;return v}if(s[i]==='-'){i++;return -atom()}return num()};
  const term=()=>{let v=atom();while(s[i]==='*'||s[i]==='/'){const o=s[i++],r=atom();v=o==='*'?v*r:v/r}return v};
  const expr=()=>{let v=term();while(s[i]==='+'||s[i]==='-'){const o=s[i++],r=term();v=o==='+'?v+r:v-r}return v};
  try{const v=expr();return i===s.length&&isFinite(v)?v:NaN}catch(e){return NaN}
}
let tab=D.tab==='s'?'s':'c';

/* ---------- views ---------- */
let cur=null,sortBy='due',query='';
function applyLang(){
  document.documentElement.lang=D.lang;document.title=T('brand')+' – khata';
  $('brand').textContent=T('brand');$('shopName').textContent=D.shop?D.shop.name:'';
  $('setBtn').setAttribute('aria-label',T('settings'));$('repBtn').setAttribute('aria-label',T('reports'));$('backBtn').setAttribute('aria-label','Back');
}
function route(){
  applyLang();
  const m=location.hash.match(/^#c=(.+)$/);
  if(!D.shop)return setupView();
  if(location.hash==='#reports')return reportsView();
  if(m&&D.custs.some(c=>c.id===m[1]))return custView(m[1]);
  homeView();
}
window.addEventListener('popstate',route);
function go(hash){if(location.hash!==hash)history.pushState(null,'',hash||location.pathname);route()}
function chrome(back){$('backBtn').hidden=!back;$('setBtn').hidden=false;$('repBtn').hidden=false}

function setupView(){
  cur=null;$('backBtn').hidden=true;$('setBtn').hidden=true;$('repBtn').hidden=true;
  $('app').innerHTML='<h1>'+T('setupTitle')+'</h1><p class="hint">'+T('privacy')+'</p>'+
    '<label>'+T('language')+'</label><div class="seg" id="langSeg">'+LANGS.map(([k,n])=>'<button data-l="'+k+'" class="'+(D.lang===k?'on':'')+'">'+n+'</button>').join('')+'</div>'+
    '<label for="sName">'+T('shopName')+'</label><input id="sName" maxlength="50" autocomplete="organization">'+
    '<label for="sUpi">'+T('upi')+'</label><input id="sUpi" maxlength="80" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="email"><p class="hint">'+T('upiHint')+'</p>'+
    '<button class="btn full" id="sGo">'+T('start')+'</button>';
  $('langSeg').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const n=$('sName').value,u=$('sUpi').value;D.lang=b.dataset.l;save();setupView();$('sName').value=n;$('sUpi').value=u};
  $('sGo').onclick=()=>{
    const name=$('sName').value.trim(),upi=$('sUpi').value.trim();
    if(!name){toast(T('needName'));$('sName').focus();return}
    if(upi&&!okUpi(upi)){toast(T('badUpi'));$('sUpi').focus();return}
    D.shop={name:name.slice(0,50),upi};save();route();
  };
}

function homeView(){
  cur=null;chrome(false);
  const mine=D.custs.filter(c=>kindOf(c)===tab),nC=D.custs.filter(c=>kindOf(c)==='c').length,nS=D.custs.length-nC;
  let big=0,adv=0,nd=0;
  const rows=mine.map(c=>{const b=owed(balance(c.id),tab);if(b>0){big+=b;nd++}else adv-=b;return{c,b:balance(c.id),o:b,at:lastAt(c.id)||c.created}});
  const today=todayISO();
  const due=tab==='c'?rows.filter(r=>r.o>0&&r.c.promise&&r.c.promise<=today).sort((a,b)=>a.c.promise<b.c.promise?-1:1):[];
  const bannerDays=D.lastBackup?Math.floor((Date.now()-D.lastBackup)/864e5):null;
  const needBackup=D.ents.length>=5&&(bannerDays===null||bannerDays>=7);
  $('app').innerHTML=(needBackup?'<div class="banner">💾 '+(bannerDays===null?T('backupNever'):T('backupDays',{d:bannerDays}))+' <button class="btn" id="bkNow">'+T('saveBackup')+'</button></div>':'')+
    '<div class="seg kinds" id="kindSeg"><button data-k="c" class="'+(tab==='c'?'on':'')+'">'+T('customers')+(nC?' <span class="n">'+nC+'</span>':'')+'</button><button data-k="s" class="'+(tab==='s'?'on':'')+'">'+T('suppliers')+(nS?' <span class="n">'+nS+'</span>':'')+'</button></div>'+
    '<div class="totals"><div class="tot due"><small>'+(tab==='c'?T('toCollect'):T('youOwe'))+'</small><b>'+rupees(big)+'</b><small>'+(tab==='c'?(nd===1?T('fromOne'):T('fromN',{n:nd})):(nd===1?T('toOne'):T('toN',{n:nd})))+'</small></div><div class="tot adv"><small>'+(tab==='c'?T('advanceHeld'):T('advPaid'))+'</small><b>'+rupees(adv)+'</b></div></div>'+
    (due.length?'<div class="duebox"><h2>📅 '+T('dueToday')+' <span class="n">'+due.length+'</span></h2>'+due.map(({c,o})=>'<button class="duerow" data-c="'+c.id+'"><span>'+esc(c.name)+'</span><small class="'+(c.promise<today?'late':'')+'">'+(c.promise<today?T('overdue')+' · ':'')+fmtDate(c.promise)+'</small><b class="due">'+rupees(o)+'</b></button>').join('')+'</div>':'')+
    (mine.length?'<div class="tools"><input id="q" type="search" placeholder="'+esc(T('search'))+'" aria-label="'+esc(T('search'))+'" value="'+esc(query)+'"><select id="sort" aria-label="Sort"><option value="due">'+T('sortDue')+'</option><option value="recent">'+T('sortRecent')+'</option><option value="name">'+T('sortName')+'</option></select></div>':'')+
    '<div id="clist"></div><button class="btn fab" id="addC">'+(tab==='c'?T('addCustomer'):T('addSupplier'))+'</button>';
  const draw=()=>{
    const q=query.trim().toLowerCase();
    let list=rows.filter(r=>!q||r.c.name.toLowerCase().includes(q)||(r.c.phone||'').includes(q));
    list.sort(sortBy==='name'?(a,b)=>a.c.name.localeCompare(b.c.name):sortBy==='recent'?(a,b)=>b.at-a.at:(a,b)=>b.o-a.o||b.at-a.at);
    $('clist').innerHTML=!mine.length?'<p class="empty">'+(tab==='c'?T('noCustomers'):T('noSuppliers'))+'</p>':!list.length?'<p class="empty">'+T('noMatch')+'</p>':
      list.map(({c,b,at})=>{const [cls,lbl]=balLabelK(b,tab);return '<button class="cust" data-c="'+c.id+'"><span class="av" style="background:'+avColor(c.name)+'">'+esc(initial(c.name))+'</span><span class="nm"><b>'+esc(c.name)+'</b><small>'+fmtDate(localISO(new Date(at)))+(c.promise&&tab==='c'&&owed(b,'c')>0?' · 📅 '+fmtDate(c.promise):'')+'</small></span><span class="amt '+cls+'"><b>'+(b?rupees(b):'₹0')+'</b><small>'+lbl+'</small></span></button>'}).join('');
  };
  draw();
  if($('q')){$('q').oninput=()=>{query=$('q').value;draw()};$('sort').value=sortBy;$('sort').onchange=()=>{sortBy=$('sort').value;draw()}}
  $('kindSeg').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;tab=b.dataset.k;D.tab=tab;save();query='';homeView()};
  $('app').querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>go('#c='+b.dataset.c)));
  $('clist').onclick=e=>{const b=e.target.closest('[data-c]');if(b)go('#c='+b.dataset.c)};
  $('addC').onclick=()=>custForm(null,tab);
  if($('bkNow'))$('bkNow').onclick=saveBackup;
}

function custForm(c,kind){
  const k=c?kindOf(c):kind||'c';
  const canPick='contacts' in navigator&&navigator.contacts&&'select' in navigator.contacts;
  sheet('<h2>'+(c?T('editCust'):k==='s'?T('newSupplier'):T('newCustomer'))+'</h2>'+
    (canPick&&!c?'<button class="btn ghost full" id="pickC">📇 '+T('pickContact')+'</button>':'')+
    '<label for="cName">'+T('name')+'</label><input id="cName" maxlength="40" autocomplete="off" value="'+esc(c?c.name:'')+'">'+
    '<label for="cPhone">'+T('phone')+'</label><input id="cPhone" type="tel" inputmode="tel" maxlength="16" autocomplete="off" value="'+esc(c?c.phone||'':'')+'">'+
    '<div class="row" style="margin-top:16px">'+(c?'<button class="btn danger" id="cDel">'+T('del')+'</button>':'')+'<span style="flex:1"></span><button class="btn ghost" id="cCancel">'+T('cancel')+'</button><button class="btn" id="cSave">'+T('save')+'</button></div>',()=>{
      $('cCancel').onclick=closeSheet;
      if($('pickC'))$('pickC').onclick=async()=>{
        try{const [p]=await navigator.contacts.select(['name','tel'],{multiple:false});if(!p)return;
          if(p.name&&p.name[0])$('cName').value=p.name[0].slice(0,40);if(p.tel&&p.tel[0])$('cPhone').value=cleanPhone(p.tel[0])}catch(e){}
      };
      $('cSave').onclick=()=>{
        const name=$('cName').value.trim().slice(0,40),phone=cleanPhone($('cPhone').value);
        if(!name)return toast(T('needName'));
        if($('cPhone').value.trim()&&phone.length!==10)return toast(T('badPhone'));
        if(D.custs.some(x=>kindOf(x)===k&&x.name.toLowerCase()===name.toLowerCase()&&(!c||x.id!==c.id)))return toast(T('dupName'));
        if(c){c.name=name;c.phone=phone;save();closeSheet();route()}
        else{const n={id:uid(),name,phone,kind:k,created:Date.now()};D.custs.push(n);save();closeSheet();go('#c='+n.id)}
      };
      if(c)$('cDel').onclick=()=>{
        if(!confirm(T('delCustQ',{name:c.name})))return;
        const gone=D.ents.filter(e=>e.cid===c.id);
        D.custs=D.custs.filter(x=>x.id!==c.id);D.ents=D.ents.filter(e=>e.cid!==c.id);save();closeSheet();go('');
        toast(T('deleted'),T('undo'),()=>{D.custs.push(c);D.ents.push(...gone);save();route()});
      };
    });
}

function custView(id){
  const c=D.custs.find(x=>x.id===id),k=kindOf(c);cur=c;chrome(true);
  const b=balance(id),[cls,lbl]=balLabelK(b,k),ents=entsOf(id),today=todayISO();
  let run=0;
  const rows=ents.map(e=>{run+=e.t==='gave'?e.amt:-e.amt;return{e,run}}).reverse();
  const promise=k==='c'&&owed(b,'c')>0?(c.promise?'<div class="promise'+(c.promise<today?' late':'')+'">📅 '+T('payBy')+': <b>'+fmtDate(c.promise)+'</b>'+(c.promise<today?' · '+T('overdue'):'')+' <button class="link" id="prSet">'+T('change')+'</button><button class="link" id="prClr">'+T('clear')+'</button></div>':'<button class="link" id="prSet">📅 '+T('setPayBy')+'</button>'):'';
  $('app').innerHTML='<div class="bal"><div class="row" style="align-items:flex-start"><span class="av" style="background:'+avColor(c.name)+'">'+esc(initial(c.name))+'</span><div style="flex:1;min-width:0"><h1 style="margin:0">'+esc(c.name)+'</h1><span class="ph">'+(k==='s'?T('suppliers').replace(/s$/,'')+' · ':'')+(c.phone?esc(c.phone.replace(/(\d{5})(\d{5})/,'$1 $2')):'')+'</span></div></div>'+
    '<div class="big '+cls+'">'+(b?rupees(b):'₹0')+'</div><div class="lbl '+cls+'">'+lbl+'</div>'+promise+
    '<div class="acts">'+(k==='c'?'<button class="btn wa" id="remind">'+T('remind')+'</button>':'')+'<button class="btn ghost" id="stmt">'+T('statement')+'</button>'+(c.phone?'<a class="btn ghost" href="tel:+91'+esc(c.phone)+'">'+T('call')+'</a>':'')+'<button class="btn ghost" id="editC">'+T('editCust')+'</button></div></div>'+
    (ents.length?'<table class="ledger"><thead><tr><th>'+T('entryCol')+'</th><th>'+T('gaveCol')+'</th><th>'+T('gotCol')+'</th></tr></thead><tbody>'+
      rows.map(({e,run})=>'<tr data-e="'+e.id+'"><td><span class="note">'+(e.note?esc(e.note):'—')+(e.ph&&e.ph.length?' <span class="cam" title="'+esc(T('billPhoto'))+'">📷</span>':'')+'</span><span class="dt">'+fmtDate(e.date)+'</span></td><td class="'+(k==='c'?'due':'got')+'">'+(e.t==='gave'?rupees(e.amt):'')+'</td><td class="'+(k==='c'?'got':'due')+'">'+(e.t==='got'?rupees(e.amt):'')+'<span class="run" style="display:block">'+T('balCol')+' '+(owed(run,k)<0?'−':'')+rupees(run)+'</span></td></tr>').join('')+'</tbody></table>'
      :'<p class="empty">'+T('noEntries')+'</p>')+
    (k==='c'?'<div class="bottom"><button class="btn gave" id="gaveB">'+T('gave')+'</button><button class="btn gotb" id="gotB">'+T('got')+'</button></div>'
           :'<div class="bottom"><button class="btn gave" id="gotB">'+T('gotGoods')+'</button><button class="btn gotb" id="gaveB">'+T('paidThem')+'</button></div>');
  $('gaveB').onclick=()=>entryForm(c,'gave');$('gotB').onclick=()=>entryForm(c,'got');
  $('editC').onclick=()=>custForm(c);$('stmt').onclick=()=>statement(c);
  if($('remind'))$('remind').onclick=()=>remind(c);
  if($('prSet'))$('prSet').onclick=()=>{
    sheet('<h2>'+T('payBy')+' · '+esc(c.name)+'</h2><input id="prDate" type="date" min="'+today+'" value="'+(c.promise&&c.promise>=today?c.promise:today)+'"><div class="row" style="margin-top:16px"><span style="flex:1"></span><button class="btn ghost" id="prNo">'+T('cancel')+'</button><button class="btn" id="prOk">'+T('save')+'</button></div>',()=>{
      $('prNo').onclick=closeSheet;$('prOk').onclick=()=>{const v=$('prDate').value;if(v){c.promise=v;save()}closeSheet();route()};
    });
  };
  if($('prClr'))$('prClr').onclick=()=>{delete c.promise;save();route()};
  const tb=document.querySelector('.ledger tbody');if(tb)tb.onclick=e=>{const tr=e.target.closest('[data-e]');if(tr)entryForm(c,null,D.ents.find(x=>x.id===tr.dataset.e))};
}
$('backBtn').onclick=()=>{if(history.length>1&&location.hash)history.back();else go('')};
$('repBtn').onclick=()=>go('#reports');

function entryForm(c,t,ent){
  const k=kindOf(c),type=ent?ent.t:t;
  const label=tt=>k==='s'?(tt==='got'?T('gotGoods'):T('paidThem')):(tt==='gave'?T('gave'):T('got'));
  // red = the debt grows, green = it shrinks, for both kinds
  const tone=tt=>(k==='c')===(tt==='gave')?'gave':'gotb';
  sheet('<h2>'+(ent?T('editEntry'):label(type))+' · '+esc(c.name)+'</h2>'+
    (ent?'<div class="seg" id="tSeg"><button data-t="'+(k==='s'?'got':'gave')+'">'+label(k==='s'?'got':'gave')+'</button><button data-t="'+(k==='s'?'gave':'got')+'">'+label(k==='s'?'gave':'got')+'</button></div>':'')+
    '<label for="eAmt">'+T('amount')+'</label><div class="amtwrap"><span>₹</span><input id="eAmt" class="amtin" type="text" inputmode="decimal" autocomplete="off" value="'+(ent?plain(ent.amt).replace(/,/g,''):'')+'"></div>'+
    '<div class="ops" role="group" aria-label="Calculator"><button type="button" data-op="+">+</button><button type="button" data-op="−">−</button><button type="button" data-op="×">×</button><button type="button" data-op="÷">÷</button><button type="button" data-op="back" aria-label="Delete last character">⌫</button></div>'+
    '<p class="calc" id="calcOut">'+T('calcHint')+'</p>'+
    '<label for="eNote">'+T('note').split('(')[0].trim()+'</label><input id="eNote" maxlength="80" placeholder="'+esc(T('note'))+'" value="'+esc(ent?ent.note:'')+'">'+
    '<label for="eDate">'+T('date')+'</label><input id="eDate" type="date" max="'+todayISO()+'" value="'+(ent?ent.date:todayISO())+'">'+
    '<div class="photos" id="phList"></div><label class="btn ghost full phadd" id="phAdd">'+T('addPhoto')+'<input type="file" id="phIn" accept="image/*" hidden></label>'+
    '<div class="row" style="margin-top:16px">'+(ent?'<button class="btn danger" id="eDel">'+T('del')+'</button>':'')+'<span style="flex:1"></span><button class="btn ghost" id="eCancel">'+T('cancel')+'</button><button class="btn '+tone(type)+'" id="eSave">'+T('save')+'</button></div>',()=>{
      let tt=type;
      const phs=ent&&ent.ph?[...ent.ph]:[],urls=[];
      const drawPh=async()=>{
        urls.splice(0).forEach(u=>URL.revokeObjectURL(u));
        const html=[];
        for(const id of phs){const b=await photoGet(id);if(!b)continue;const u=URL.createObjectURL(b);urls.push(u);html.push('<span class="ph"><img src="'+u+'" alt="'+esc(T('billPhoto'))+'" data-view="'+id+'"><button type="button" data-rm="'+id+'" aria-label="'+esc(T('removePhoto'))+'">×</button></span>')}
        $('phList').innerHTML=html.join('');$('phAdd').hidden=phs.length>=3;
      };
      drawPh();
      $('phIn').onchange=async()=>{
        const f=$('phIn').files[0];$('phIn').value='';if(!f)return;
        if(phs.length>=3)return toast(T('maxPhotos'));
        try{const b=await shrinkPhoto(f);const id='p'+uid();await photoPut(id,b);phs.push(id);drawPh()}catch(e){toast(T('photoBad'))}
      };
      $('phList').onclick=e=>{
        const rm=e.target.dataset.rm,vw=e.target.dataset.view;
        if(rm){phs.splice(phs.indexOf(rm),1);drawPh()}
        if(vw)viewPhoto(vw,c.name);
      };
      const seg=()=>{if($('tSeg'))$('tSeg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===tt));$('eSave').className='btn '+tone(tt)};seg();
      if($('tSeg'))$('tSeg').onclick=e=>{const b=e.target.closest('[data-t]');if(b){tt=b.dataset.t;seg()}};
      const amt=$('eAmt'),out=$('calcOut');
      const preview=()=>{const v=amt.value.trim();if(/[+\-−×x*÷/]/i.test(v.replace(/^-/,''))){const r=safeCalc(v);out.innerHTML=isFinite(r)&&r>0?'= <b>'+rupees(Math.round(r*100))+'</b>':'…'}else out.textContent=T('calcHint')};
      amt.oninput=preview;
      $('app').ownerDocument.querySelector('.ops').onclick=e=>{
        const b=e.target.closest('[data-op]');if(!b)return;
        if(b.dataset.op==='back')amt.value=amt.value.slice(0,-1);else amt.value+=b.dataset.op;
        preview();amt.focus();
      };
      amt.focus();
      $('eCancel').onclick=closeSheet;
      const submit=()=>{
        const v=safeCalc(amt.value),paise=Math.round(v*100);
        if(!(paise>0)||paise>1e11)return toast(T('enterAmount'));
        const date=$('eDate').value||todayISO(),note=$('eNote').value.trim().slice(0,80);
        const ph=phs.length?[...phs]:undefined;
        if(ent){Object.assign(ent,{t:tt,amt:paise,date,note});if(ph)ent.ph=ph;else delete ent.ph}else D.ents.push({id:uid(),cid:c.id,t:tt,amt:paise,note,date,at:Date.now(),...(ph?{ph}:{})});
        if(c.promise&&owed(balance(c.id),'c')<=0)delete c.promise;   // paid up: the promise is kept
        save();closeSheet();toast(T('saved'));route();
      };
      $('eSave').onclick=submit;
      amt.onkeydown=$('eNote').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit()}};
      if(ent)$('eDel').onclick=()=>{
        if(!confirm(T('delEntryQ')))return;
        D.ents=D.ents.filter(x=>x.id!==ent.id);save();closeSheet();route();
        toast(T('deleted'),T('undo'),()=>{D.ents.push(ent);save();route()});
      };
    });
}

/* WhatsApp or SMS reminder, with a UPI payment page link; the owner can edit the message first */
function payLink(c,amt){
  const p=new URLSearchParams({pa:D.shop.upi,pn:D.shop.name,am:(amt/100).toFixed(2),tn:(D.shop.name+' – '+c.name).slice(0,60),l:D.lang});
  return new URL('pay.html',location.href).href.split('#')[0]+'#'+p.toString();
}
function remind(c){
  const b=balance(c.id);
  if(b<=0)return toast(T('nothingDue',{name:c.name}));
  const pay=D.shop.upi&&okUpi(D.shop.upi)?T('msgPay',{link:payLink(c,b)}):'';
  const text=T('msg',{name:c.name,amt:plain(b),shop:D.shop.name,pay});
  sheet('<h2>'+esc(T('reminderTitle',{name:c.name}))+'</h2><p class="hint">'+T('reminderHint')+(pay?'':' '+T('noUpiYet'))+'</p><textarea id="rmText" rows="6" maxlength="1000">'+esc(text)+'</textarea>'+
    (c.phone?'':'<p class="hint">'+T('noPhone')+'</p>')+
    '<div class="row" style="margin-top:12px"><button class="btn wa" id="rmWa">WhatsApp</button><button class="btn ghost" id="rmSms">'+T('sendSms')+'</button><span style="flex:1"></span><button class="btn ghost" id="rmNo">'+T('cancel')+'</button></div>',()=>{
      $('rmNo').onclick=closeSheet;
      const need=()=>{if(!c.phone){closeSheet();toast(T('noPhone'));custForm(c);return false}return true};
      $('rmWa').onclick=()=>{if(!need())return;window.open('https://wa.me/91'+c.phone+'?text='+encodeURIComponent($('rmText').value),'_blank','noopener');closeSheet()};
      $('rmSms').onclick=()=>{if(!need())return;location.href='sms:+91'+c.phone+'?body='+encodeURIComponent($('rmText').value);closeSheet()};
    });
}
function statement(c){
  const k=kindOf(c),ents=entsOf(c.id),b=balance(c.id);let run=0;
  const tbl='<table class="ledger"><thead><tr><th>'+T('date')+'</th><th>'+T('gaveCol')+'</th><th>'+T('gotCol')+'</th><th>'+T('balCol')+'</th></tr></thead><tbody>'+
    ents.map(e=>{run+=e.t==='gave'?e.amt:-e.amt;return '<tr><td>'+fmtDate(e.date)+(e.note?'<span class="dt">'+esc(e.note)+'</span>':'')+'</td><td>'+(e.t==='gave'?rupees(e.amt):'')+'</td><td>'+(e.t==='got'?rupees(e.amt):'')+'</td><td>'+(owed(run,k)<0?'−':'')+rupees(run)+'</td></tr>'}).join('')+'</tbody></table>';
  const [cls,lbl]=balLabelK(b,k);
  sheet('<div id="stmtBox"><h2>'+esc(T('stmtFor',{name:c.name}))+'</h2><p class="hint">'+esc(D.shop.name)+' · '+new Date().toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})+'</p>'+tbl+'<p style="font-size:20px;font-weight:800" class="'+cls+'">'+lbl+': '+(b?rupees(b):'₹0')+'</p></div>'+
    '<div class="row" style="margin-top:14px"><button class="btn wa" id="sWa">'+T('sendWa')+'</button><button class="btn ghost" id="sPrint">'+T('print')+'</button><span style="flex:1"></span><button class="btn ghost" id="sOk">'+T('done')+'</button></div>',()=>{
      $('sOk').onclick=closeSheet;
      $('sPrint').onclick=()=>printBox($('stmtBox').innerHTML);
      $('sWa').onclick=()=>{
        const last=ents.slice(-10);
        const lines=(ents.length>10?T('last10')+'\n':'')+last.map(e=>fmtDate(e.date)+': '+(e.t==='gave'?T('gaveCol'):T('gotCol'))+' '+rupees(e.amt)+(e.note?' ('+e.note+')':'')).join('\n');
        const bal=lbl+' '+(b?rupees(b):'₹0');
        const text=k==='s'?T('supMsg',{name:c.name,shop:D.shop.name,lines,bal}):T('stmtText',{shop:D.shop.name,name:c.name,lines,bal});
        window.open('https://wa.me/'+(c.phone?'91'+c.phone:'')+'?text='+encodeURIComponent(text),'_blank','noopener');
      };
    });
}
function printBox(html){
  const w=document.createElement('div');w.className='print-only';w.innerHTML=html;document.body.appendChild(w);
  document.body.classList.add('printing');window.print();setTimeout(()=>{w.remove();document.body.classList.remove('printing')},500);
}

/* ---------- reports ---------- */
let period='month';
function reportsView(){
  cur=null;chrome(true);$('repBtn').hidden=true;
  const today=todayISO(),d=new Date();
  const start=period==='today'?today:period==='week'?localISO(new Date(d.getFullYear(),d.getMonth(),d.getDate()-6)):period==='month'?today.slice(0,8)+'01':'0000';
  const kindById=new Map(D.custs.map(c=>[c.id,kindOf(c)]));
  const sum=(k,t)=>D.ents.filter(e=>e.date>=start&&kindById.get(e.cid)===k&&e.t===t).reduce((a,e)=>a+e.amt,0);
  const given=sum('c','gave'),coll=sum('c','got'),bought=sum('s','got'),paid=sum('s','gave');
  // last 14 days, customers: credit given vs payments received
  const days=[...Array(14)].map((_,i)=>localISO(new Date(d.getFullYear(),d.getMonth(),d.getDate()-13+i)));
  const per=days.map(day=>{let g=0,r=0;for(const e of D.ents)if(e.date===day&&kindById.get(e.cid)==='c'){if(e.t==='gave')g+=e.amt;else r+=e.amt}return{day,g,r}});
  const mx=Math.max(1,...per.map(p=>Math.max(p.g,p.r)));
  const top=D.custs.filter(c=>kindOf(c)==='c').map(c=>({c,b:balance(c.id)})).filter(x=>x.b>0).sort((a,b)=>b.b-a.b).slice(0,5);
  const card=(t,v,cls)=>'<div class="tot '+cls+'"><small>'+t+'</small><b>'+rupees(v)+'</b></div>';
  $('app').innerHTML='<h1>'+T('reports')+'</h1><div class="seg" id="perSeg">'+[['today','pToday'],['week','pWeek'],['month','pMonth'],['all','pAll']].map(([k,w])=>'<button data-p="'+k+'" class="'+(period===k?'on':'')+'">'+T(w)+'</button>').join('')+'</div>'+
    '<h2 class="rh">'+T('customers')+'</h2><div class="totals">'+card(T('rGiven'),given,'due')+card(T('rCollected'),coll,'adv')+'</div>'+
    '<h2 class="rh">'+T('suppliers')+'</h2><div class="totals">'+card(T('rBought'),bought,'due')+card(T('rPaid'),paid,'adv')+'</div>'+
    '<div class="panel"><h2>'+T('rLast14')+'</h2><div class="chart14" role="img" aria-label="'+esc(T('rLast14'))+'">'+per.map(p=>'<div class="col" title="'+fmtDate(p.day)+': '+T('gaveCol')+' '+rupees(p.g)+', '+T('gotCol')+' '+rupees(p.r)+'"><i class="g" style="height:'+(p.g/mx*100)+'%"></i><i class="r" style="height:'+(p.r/mx*100)+'%"></i><span>'+new Date(p.day+'T12:00').getDate()+'</span></div>').join('')+'</div>'+
    '<p class="legend"><i class="g"></i>'+T('rGiven')+' <i class="r"></i>'+T('rCollected')+'</p></div>'+
    '<div class="panel"><h2>'+T('rTop')+'</h2>'+(top.length?top.map(({c,b})=>'<button class="duerow" data-c="'+c.id+'"><span>'+esc(c.name)+'</span><small></small><b class="due">'+rupees(b)+'</b></button>').join(''):'<p class="hint">'+T('rNothing')+'</p>')+'</div>'+
    '<button class="btn ghost full" id="xls">⬇ '+T('exportX')+'</button>';
  $('perSeg').onclick=e=>{const b=e.target.closest('[data-p]');if(b){period=b.dataset.p;reportsView()}};
  $('app').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>go('#c='+b.dataset.c));
  $('xls').onclick=exportCsv;
}
function exportCsv(){
  const byId=new Map(D.custs.map(c=>[c.id,c]));
  const rows=[['Date','Name','Customer or supplier','Phone','Entry','Amount (Rs)','Note']];
  [...D.ents].sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.at-b.at).forEach(e=>{const c=byId.get(e.cid)||{};const k=kindOf(c);
    rows.push([e.date,c.name||'',k==='s'?'Supplier':'Customer',c.phone||'',k==='s'?(e.t==='got'?'Got goods on credit':'Paid them'):(e.t==='gave'?'Gave on credit':'Got payment'),(e.amt/100).toFixed(2),e.note||''])});
  const csv='﻿'+rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='hisaab-'+todayISO()+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
}
function shopQr(){
  if(!D.shop.upi||!okUpi(D.shop.upi))return toast(T('needUpi'));
  const upi='upi://pay?'+new URLSearchParams({pa:D.shop.upi,pn:D.shop.name,cu:'INR'}).toString().replace(/\+/g,'%20');
  let svg='';try{const q=qrcode(0,'M');q.addData(upi);q.make();svg=q.createSvgTag({cellSize:8,margin:2,scalable:true})}catch(e){}
  const box='<div class="poster"><p class="pshop">'+esc(D.shop.name)+'</p><div class="pqr">'+svg+'</div><p class="pscan">'+T('scanToPay')+'</p><p class="pupi">'+esc(D.shop.upi)+'</p><p class="papps">GPay · PhonePe · Paytm · BHIM</p></div>';
  sheet(box+'<div class="row" style="margin-top:12px"><span style="flex:1"></span><button class="btn ghost" id="qrNo">'+T('done')+'</button><button class="btn" id="qrPr">'+T('printQr')+'</button></div>',()=>{
    $('qrNo').onclick=closeSheet;$('qrPr').onclick=()=>printBox(box);
  });
}

/* ---------- settings, backup, PIN ---------- */
$('setBtn').onclick=()=>{
  sheet('<h2>'+T('settings')+'</h2><label>'+T('language')+'</label><div class="seg" id="lSeg">'+LANGS.map(([k,n])=>'<button data-l="'+k+'" class="'+(D.lang===k?'on':'')+'">'+n+'</button>').join('')+'</div>'+
    '<h2 style="margin-top:20px">'+T('shopInfo')+'</h2><label for="stName">'+T('shopName')+'</label><input id="stName" maxlength="50" value="'+esc(D.shop.name)+'"><label for="stUpi">'+T('upi')+'</label><input id="stUpi" maxlength="80" autocapitalize="off" spellcheck="false" inputmode="email" value="'+esc(D.shop.upi||'')+'"><p class="hint">'+T('upiHint')+'</p>'+
    '<h2 style="margin-top:20px">'+T('backup')+'</h2><p class="hint">'+T('backupHint')+'</p><div class="row"><button class="btn" id="bk">'+T('saveBackup')+'</button><button class="btn ghost" id="rs">'+T('restore')+'</button><input type="file" id="rsFile" accept=".json,application/json" hidden></div>'+
    '<h2 style="margin-top:20px">'+T('tools')+'</h2><div class="row"><button class="btn ghost" id="qrB">🔳 '+T('shopQr')+'</button><button class="btn ghost" id="xlB">⬇ '+T('exportX')+'</button></div>'+
    '<h2 style="margin-top:20px">'+T('pin')+'</h2><p class="hint">'+T('pinHint')+'</p><button class="btn ghost" id="pinB">'+(D.pin?T('removePin'):T('setPin'))+'</button>'+
    '<div class="row" style="margin-top:22px"><button class="btn danger" id="wipe">'+T('wipe')+'</button><span style="flex:1"></span><button class="btn" id="stOk">'+T('save')+'</button></div>',()=>{
      $('lSeg').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;D.lang=b.dataset.l;save();closeSheet();route();$('setBtn').click()};
      $('stOk').onclick=()=>{
        const n=$('stName').value.trim(),u=$('stUpi').value.trim();
        if(!n)return toast(T('needName'));if(u&&!okUpi(u))return toast(T('badUpi'));
        D.shop={name:n.slice(0,50),upi:u};save();closeSheet();route();toast(T('saved'));
      };
      $('bk').onclick=saveBackup;
      $('qrB').onclick=()=>{closeSheet();shopQr()};$('xlB').onclick=exportCsv;
      $('rs').onclick=()=>$('rsFile').click();
      $('rsFile').onchange=async()=>{
        const f=$('rsFile').files[0];if(!f)return;
        try{const d=JSON.parse(await f.text());if(!Array.isArray(d.custs)||!Array.isArray(d.ents))throw 0;
          if(!confirm(T('restoreQ',{n:d.custs.length})))return;
          const photos=d.photos||{};delete d.photos;
          for(const [id,data] of Object.entries(photos)){try{await photoPut(id,await dataToBlob(data))}catch(e){}}
          D=Object.assign({},DEF,d);save();closeSheet();go('');toast(T('restored'));gcPhotos();
        }catch(e){toast(T('badBackup'))}
      };
      $('pinB').onclick=()=>{if(D.pin){D.pin=null;save();closeSheet();toast(T('saved'))}else{closeSheet();setPinFlow()}};
      $('wipe').onclick=()=>{if(confirm(T('wipeQ'))&&confirm(T('wipe')+'?')){const lang=D.lang;D=structuredClone(DEF);D.lang=lang;save();closeSheet();go('')}};
    });
};
async function saveBackup(){
  // the backup is the only other copy, so bill photos go in it too
  const photos={};
  for(const id of new Set(D.ents.flatMap(e=>e.ph||[]))){const b=await photoGet(id).catch(()=>null);if(b)photos[id]=await blobToData(b)}
  const name='hisaab-backup-'+todayISO()+'.json',blob=new Blob([JSON.stringify(Object.keys(photos).length?{...D,photos}:D)],{type:'application/json'});
  setTimeout(()=>toast(T('backupSaved',{size:fmtSize(blob.size)})),400);
  const file=new File([blob],name,{type:'application/json'});
  // on phones, the share sheet lets the owner send it straight to WhatsApp or Drive
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:name});D.lastBackup=Date.now();save();route();return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
  D.lastBackup=Date.now();save();route();
}
async function hashPin(pin,salt){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pin));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function pinScreen(title,cb,extra){
  const l=$('lock');l.hidden=false;
  l.innerHTML='<span class="brand">'+T('brand')+'</span><p>'+title+'</p><input id="pinIn" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="'+esc(title)+'">'+(extra||'');
  const i=$('pinIn');i.focus();i.oninput=()=>{i.value=i.value.replace(/\D/g,'');if(i.value.length===4)cb(i.value)};
}
function setPinFlow(){
  pinScreen(T('newPin'),p1=>pinScreen(T('pinAgain'),async p2=>{
    if(p1!==p2){toast(T('pinMismatch'));return setPinFlow()}
    const salt=uid();D.pin={salt,hash:await hashPin(p1,salt)};save();$('lock').hidden=true;toast(T('pinSet'));
  },'<button class="btn ghost" onclick="document.getElementById(\'lock\').hidden=true">'+T('cancel')+'</button>'));
}
function lockNow(){
  if(!D.pin)return;
  pinScreen(T('enterPin'),async p=>{
    if(await hashPin(p,D.pin.salt)===D.pin.hash){$('lock').hidden=true;$('lock').innerHTML=''}
    else{toast(T('wrongPin'));$('pinIn').value=''}
  },'<p class="hint" style="color:#f3dfae;max-width:320px;text-align:center">'+T('pinForgot')+'</p>');
}
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else if(D.pin&&hiddenAt&&Date.now()-hiddenAt>120000)lockNow()});

/* ---------- bottom sheet ---------- */
let lastFocus=null;
function sheet(html,init){lastFocus=document.activeElement;$('sheet').innerHTML=html;$('modal').hidden=false;init&&init()}
function closeSheet(){$('modal').hidden=true;$('sheet').innerHTML='';lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true})}
$('modal').onclick=e=>{if(e.target===$('modal'))closeSheet()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').hidden)closeSheet()});

route();lockNow();setTimeout(gcPhotos,20000);
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
