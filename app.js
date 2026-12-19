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
advanceHeld:['Advance from customers (you owe them)','ग्राहकों का एडवांस (आपको लौटाना है)','ਗਾਹਕਾਂ ਦਾ ਐਡਵਾਂਸ (ਤੁਸੀਂ ਮੋੜਨਾ ਹੈ)'],
fromN:['from {n} customers','{n} ग्राहकों से','{n} ਗਾਹਕਾਂ ਤੋਂ'],
fromOne:['from 1 customer','1 ग्राहक से','1 ਗਾਹਕ ਤੋਂ'],
search:['Search customer','ग्राहक खोजें','ਗਾਹਕ ਲੱਭੋ'],
sortDue:['Most due','सबसे ज़्यादा बाकी','ਸਭ ਤੋਂ ਵੱਧ ਬਾਕੀ'],
sortRecent:['Recent','हाल के','ਹਾਲੀਆ'],
helpTitle:['How Hisaab works','हिसाब कैसे काम करता है','ਹਿਸਾਬ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ'],
helpBtn:['How it works','कैसे काम करता है','ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ'],
help1:['Add each customer once, with their name and phone number.','हर ग्राहक को एक बार जोड़ें, नाम और फ़ोन नंबर के साथ।','ਹਰ ਗਾਹਕ ਨੂੰ ਇੱਕ ਵਾਰ ਜੋੜੋ, ਨਾਮ ਅਤੇ ਫ਼ੋਨ ਨੰਬਰ ਨਾਲ।'],
help2:['They take goods without paying? Tap this and type the amount. What they owe goes up.','सामान लिया, पैसे नहीं दिए? यह दबाएँ और रकम लिखें। उनका उधार बढ़ जाएगा।','ਸਾਮਾਨ ਲਿਆ, ਪੈਸੇ ਨਹੀਂ ਦਿੱਤੇ? ਇਹ ਦਬਾਓ ਅਤੇ ਰਕਮ ਲਿਖੋ। ਉਹਨਾਂ ਦਾ ਉਧਾਰ ਵਧ ਜਾਵੇਗਾ।'],
help3:['They pay you? Tap this. What they owe goes down.','उन्होंने पैसे दिए? यह दबाएँ। उनका उधार घट जाएगा।','ਉਹਨਾਂ ਨੇ ਪੈਸੇ ਦਿੱਤੇ? ਇਹ ਦਬਾਓ। ਉਹਨਾਂ ਦਾ ਉਧਾਰ ਘਟ ਜਾਵੇਗਾ।'],
helpRed:['They owe you this much.','इतने पैसे उनसे लेने हैं।','ਇੰਨੇ ਪੈਸੇ ਉਹਨਾਂ ਤੋਂ ਲੈਣੇ ਹਨ।'],
helpGreen:['They paid extra in advance. You owe them.','उन्होंने एडवांस में ज़्यादा दिया। आपको लौटाना है।','ਉਹਨਾਂ ਨੇ ਐਡਵਾਂਸ ਵਿੱਚ ਵੱਧ ਦਿੱਤਾ। ਤੁਸੀਂ ਮੋੜਨਾ ਹੈ।'],
helpZero:['All settled. Nobody owes anything.','हिसाब बराबर। किसी का कुछ बाकी नहीं।','ਹਿਸਾਬ ਬਰਾਬਰ। ਕਿਸੇ ਦਾ ਕੁਝ ਬਾਕੀ ਨਹੀਂ।'],
helpSup:['Suppliers tab: the same, for what you owe your wholesalers.','सप्लायर टैब: यही तरीका, आपको थोक वालों को जो देना है उसके लिए।','ਸਪਲਾਇਰ ਟੈਬ: ਇਹੀ ਤਰੀਕਾ, ਤੁਸੀਂ ਥੋਕ ਵਾਲਿਆਂ ਨੂੰ ਜੋ ਦੇਣਾ ਹੈ ਉਸ ਲਈ।'],
helpRemind:['On a customer’s page, “WhatsApp reminder” sends them the amount and a link to pay you by UPI.','ग्राहक के पेज पर “WhatsApp रिमाइंडर” उन्हें रकम और UPI से पैसे भेजने का लिंक भेजता है।','ਗਾਹਕ ਦੇ ਪੇਜ ਤੇ “WhatsApp ਰਿਮਾਈਂਡਰ” ਉਹਨਾਂ ਨੂੰ ਰਕਮ ਅਤੇ UPI ਨਾਲ ਪੈਸੇ ਭੇਜਣ ਦਾ ਲਿੰਕ ਭੇਜਦਾ ਹੈ।'],
helpSafe:['Your khata stays only on this phone. Save a backup from Settings every week.','आपका खाता सिर्फ़ इसी फ़ोन में है। हर हफ़्ते सेटिंग्स से बैकअप सेव करें।','ਤੁਹਾਡਾ ਖਾਤਾ ਸਿਰਫ਼ ਇਸੇ ਫ਼ੋਨ ਵਿੱਚ ਹੈ। ਹਰ ਹਫ਼ਤੇ ਸੈਟਿੰਗਾਂ ਤੋਂ ਬੈਕਅੱਪ ਸੇਵ ਕਰੋ।'],
helpMeans:['What the colours mean','रंगों का मतलब','ਰੰਗਾਂ ਦਾ ਮਤਲਬ'],
gotIt:['Got it','समझ गया','ਸਮਝ ਗਿਆ'],
moreHelp:['More help','और जानकारी','ਹੋਰ ਜਾਣਕਾਰੀ'],
willOwe:['After this, {name} will owe you {amt}','इसके बाद {name} से {amt} लेने होंगे','ਇਸ ਤੋਂ ਬਾਅਦ {name} ਤੋਂ {amt} ਲੈਣੇ ਹੋਣਗੇ'],
willAdv:['After this, you will owe {name} {amt} (advance)','इसके बाद आपको {name} को {amt} लौटाने होंगे (एडवांस)','ਇਸ ਤੋਂ ਬਾਅਦ ਤੁਸੀਂ {name} ਨੂੰ {amt} ਮੋੜਨੇ ਹੋਣਗੇ (ਐਡਵਾਂਸ)'],
willSettle:['After this, all settled with {name}','इसके बाद {name} का हिसाब बराबर','ਇਸ ਤੋਂ ਬਾਅਦ {name} ਦਾ ਹਿਸਾਬ ਬਰਾਬਰ'],
willOweS:['After this, you will owe {name} {amt}','इसके बाद आपको {name} को {amt} देने होंगे','ਇਸ ਤੋਂ ਬਾਅਦ ਤੁਸੀਂ {name} ਨੂੰ {amt} ਦੇਣੇ ਹੋਣਗੇ'],
willAdvS:['After this, {name} will owe you {amt} (you paid extra)','इसके बाद {name} से {amt} लेने होंगे (आपने ज़्यादा दिया)','ਇਸ ਤੋਂ ਬਾਅਦ {name} ਤੋਂ {amt} ਲੈਣੇ ਹੋਣਗੇ (ਤੁਸੀਂ ਵੱਧ ਦਿੱਤਾ)'],
quickAmt:['Quick add','जल्दी जोड़ें','ਜਲਦੀ ਜੋੜੋ'],
setupWhat:['Write down who owes you money, send WhatsApp reminders with a UPI pay link, and see your daily cash. Free, and works without internet.','किससे कितने पैसे लेने हैं लिखें, UPI लिंक के साथ WhatsApp रिमाइंडर भेजें, और रोज़ का गल्ला देखें। मुफ़्त, और बिना इंटरनेट के भी चलता है।','ਕਿਸ ਤੋਂ ਕਿੰਨੇ ਪੈਸੇ ਲੈਣੇ ਹਨ ਲਿਖੋ, UPI ਲਿੰਕ ਨਾਲ WhatsApp ਰਿਮਾਈਂਡਰ ਭੇਜੋ, ਅਤੇ ਰੋਜ਼ ਦਾ ਗੱਲਾ ਦੇਖੋ। ਮੁਫ਼ਤ, ਅਤੇ ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ ਵੀ ਚੱਲਦਾ ਹੈ।'],
fAll:['All','सभी','ਸਾਰੇ'],fSlow:['Slow payers','देर से देने वाले','ਦੇਰ ਨਾਲ ਦੇਣ ਵਾਲੇ'],
pendDays:['Pending {n} days','{n} दिन से बाकी','{n} ਦਿਨਾਂ ਤੋਂ ਬਾਕੀ'],
pendSince:['Oldest unpaid credit: {n} days ago','सबसे पुराना उधार: {n} दिन पहले','ਸਭ ਤੋਂ ਪੁਰਾਣਾ ਉਧਾਰ: {n} ਦਿਨ ਪਹਿਲਾਂ'],
fullAmt:['Full {amt}','पूरे {amt}','ਪੂਰੇ {amt}'],
shareDay:['Share today\'s summary','आज का हिसाब भेजें','ਅੱਜ ਦਾ ਹਿਸਾਬ ਭੇਜੋ'],
sumTitle:['{shop}: hisaab for {date}','{shop}: {date} का हिसाब','{shop}: {date} ਦਾ ਹਿਸਾਬ'],
sumGiven:['Credit given today: {amt}','आज उधार दिया: {amt}','ਅੱਜ ਉਧਾਰ ਦਿੱਤਾ: {amt}'],
sumGot:['Payments received today: {amt}','आज पैसे मिले: {amt}','ਅੱਜ ਪੈਸੇ ਮਿਲੇ: {amt}'],
sumTotal:['Total to collect: {amt} from {n} customers','कुल लेने हैं: {amt}, {n} ग्राहकों से','ਕੁੱਲ ਲੈਣੇ ਹਨ: {amt}, {n} ਗਾਹਕਾਂ ਤੋਂ'],
sumTop:['Biggest dues:','सबसे ज़्यादा बाकी:','ਸਭ ਤੋਂ ਵੱਧ ਬਾਕੀ:'],
rAge:['How old is the money owed','उधार कितना पुराना है','ਉਧਾਰ ਕਿੰਨਾ ਪੁਰਾਣਾ ਹੈ'],
rAgeHint:['Money customers owe, by how long it has been unpaid. Old dues are harder to collect, so remind them first.','ग्राहकों का उधार, कितने समय से बाकी है उसके हिसाब से। पुराना उधार वसूलना मुश्किल होता है, पहले उन्हें याद दिलाएँ।','ਗਾਹਕਾਂ ਦਾ ਉਧਾਰ, ਕਿੰਨੇ ਸਮੇਂ ਤੋਂ ਬਾਕੀ ਹੈ ਉਸ ਹਿਸਾਬ ਨਾਲ। ਪੁਰਾਣਾ ਉਧਾਰ ਵਸੂਲਣਾ ਔਖਾ ਹੁੰਦਾ ਹੈ, ਪਹਿਲਾਂ ਉਹਨਾਂ ਨੂੰ ਯਾਦ ਕਰਾਓ।'],
age1:['Under 30 days','30 दिन से कम','30 ਦਿਨਾਂ ਤੋਂ ਘੱਟ'],age2:['30 to 60 days','30 से 60 दिन','30 ਤੋਂ 60 ਦਿਨ'],age3:['Over 60 days','60 दिन से ज़्यादा','60 ਦਿਨਾਂ ਤੋਂ ਵੱਧ'],fOwes:['Owes money','उधार बाकी','ਉਧਾਰ ਬਾਕੀ'],fOver:['Overdue','समय निकल गया','ਸਮਾਂ ਲੰਘ ਗਿਆ'],fClear:['Settled','हिसाब बराबर','ਹਿਸਾਬ ਬਰਾਬਰ'],fAdv:['Advance','एडवांस','ਐਡਵਾਂਸ'],
todayLine:['Today: gave {g} on credit · got {r}','आज: {g} उधार दिया · {r} मिले','ਅੱਜ: {g} ਉਧਾਰ ਦਿੱਤਾ · {r} ਮਿਲੇ'],
todayLineS:['Today: bought {g} on credit · paid {r}','आज: {g} उधार लिया · {r} चुकाए','ਅੱਜ: {g} ਉਧਾਰ ਲਿਆ · {r} ਚੁਕਾਏ'],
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
badAmount:['Check the amount: it must be more than ₹0','रकम देखें: ₹0 से ज़्यादा होनी चाहिए','ਰਕਮ ਦੇਖੋ: ₹0 ਤੋਂ ਵੱਧ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ'],
noMinusGot:['No minus needed. “Got payment” already takes it off what they owe.','माइनस की ज़रूरत नहीं। “पैसे मिले” अपने-आप उधार से घटा देता है।','ਮਾਈਨਸ ਦੀ ਲੋੜ ਨਹੀਂ। “ਪੈਸੇ ਮਿਲੇ” ਆਪਣੇ-ਆਪ ਉਧਾਰ ਵਿੱਚੋਂ ਘਟਾ ਦਿੰਦਾ ਹੈ।'],
noMinusGave:['No minus needed. Just type the amount.','माइनस की ज़रूरत नहीं। बस रकम लिखें।','ਮਾਈਨਸ ਦੀ ਲੋੜ ਨਹੀਂ। ਬਸ ਰਕਮ ਲਿਖੋ।'],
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
calcMore:['Type the next number','अगला नंबर लिखें','ਅਗਲਾ ਨੰਬਰ ਲਿਖੋ'],
calcBad:['This sum doesn\'t work. Check it or press C to start again.','यह जोड़ सही नहीं है। ठीक करें या C दबाकर फिर से शुरू करें।','ਇਹ ਜੋੜ ਸਹੀ ਨਹੀਂ ਹੈ। ਠੀਕ ਕਰੋ ਜਾਂ C ਦਬਾ ਕੇ ਫਿਰ ਸ਼ੁਰੂ ਕਰੋ।'],
clearAmt:['Clear amount','रकम मिटाएँ','ਰਕਮ ਮਿਟਾਓ'],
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
hideAmt:['Hide amounts','रकम छुपाएँ','ਰਕਮ ਲੁਕਾਓ'],
limit:['Credit limit (optional)','उधार की सीमा (ज़रूरी नहीं)','ਉਧਾਰ ਦੀ ਹੱਦ (ਜ਼ਰੂਰੀ ਨਹੀਂ)'],
limitShort:['Limit','सीमा','ਹੱਦ'],
overLimitQ:['This takes {name} to {amt}, over their limit of {lim}. Save anyway?','इससे {name} का बकाया {amt} हो जाएगा, जो {lim} की सीमा से ज़्यादा है। फिर भी सेव करें?','ਇਸ ਨਾਲ {name} ਦਾ ਬਕਾਇਆ {amt} ਹੋ ਜਾਵੇਗਾ, ਜੋ {lim} ਦੀ ਹੱਦ ਤੋਂ ਵੱਧ ਹੈ। ਫਿਰ ਵੀ ਸੇਵ ਕਰੋ?'],
overLimit:['Over limit','सीमा से ज़्यादा','ਹੱਦ ਤੋਂ ਵੱਧ'],
remindAll:['Remind all','सबको याद दिलाएँ','ਸਭ ਨੂੰ ਯਾਦ ਕਰਾਓ'],
nOfM:['{n} of {m}','{m} में से {n}','{m} ਵਿੱਚੋਂ {n}'],
sendNext:['Send on WhatsApp','WhatsApp पर भेजें','WhatsApp ਤੇ ਭੇਜੋ'],
skip:['Skip','छोड़ें','ਛੱਡੋ'],
stop:['Stop','रोकें','ਰੋਕੋ'],
allSent:['All reminders done','सारे रिमाइंडर हो गए','ਸਾਰੇ ਰਿਮਾਈਂਡਰ ਹੋ ਗਏ'],
noPhonesDue:['None of the overdue customers has a mobile number saved.','किसी भी बकाया ग्राहक का मोबाइल नंबर सेव नहीं है।','ਕਿਸੇ ਵੀ ਬਕਾਇਆ ਗਾਹਕ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਸੇਵ ਨਹੀਂ ਹੈ।'],
repeat:['🔁 Repeat charge','🔁 रोज़/हर महीने का खर्च','🔁 ਰੋਜ਼/ਹਰ ਮਹੀਨੇ ਦਾ ਖਰਚਾ'],
repeatTitle:['Charge automatically','अपने आप जोड़ें','ਆਪਣੇ ਆਪ ਜੋੜੋ'],
repeatHint:['For milk, newspaper, tiffin or tuition: the amount is added on its own.','दूध, अख़बार, टिफ़िन या ट्यूशन के लिए: रकम अपने आप जुड़ जाएगी।','ਦੁੱਧ, ਅਖ਼ਬਾਰ, ਟਿਫ਼ਿਨ ਜਾਂ ਟਿਊਸ਼ਨ ਲਈ: ਰਕਮ ਆਪਣੇ ਆਪ ਜੁੜ ਜਾਵੇਗੀ।'],
everyDay:['Every day','रोज़','ਰੋਜ਼'],
everyMonth:['Every month','हर महीने','ਹਰ ਮਹੀਨੇ'],
onDay:['on day {d}','{d} तारीख़ को','{d} ਤਾਰੀਖ਼ ਨੂੰ'],
startFrom:['Starting from','कब से','ਕਦੋਂ ਤੋਂ'],
skipToday:['Skip today','आज छोड़ें','ਅੱਜ ਛੱਡੋ'],
skipped:['Today skipped','आज छोड़ दिया','ਅੱਜ ਛੱਡ ਦਿੱਤਾ'],
unskip:['Undo skip','वापस जोड़ें','ਵਾਪਸ ਜੋੜੋ'],
stopRepeat:['Stop repeating?','रोकना है?','ਰੋਕਣਾ ਹੈ?'],
repeatSince:['since {d}','{d} से','{d} ਤੋਂ'],
items:['Item list','सामान की लिस्ट','ਸਮਾਨ ਦੀ ਲਿਸਟ'],
itemsHint:['Things you sell often, with their price. They show as quick buttons when adding an entry or a bill.','जो चीज़ें अक्सर बेचते हैं, उनके दाम के साथ। एंट्री या बिल बनाते समय ये बटन बनकर दिखेंगी।','ਜੋ ਚੀਜ਼ਾਂ ਅਕਸਰ ਵੇਚਦੇ ਹੋ, ਉਹਨਾਂ ਦੇ ਭਾਅ ਨਾਲ। ਐਂਟਰੀ ਜਾਂ ਬਿੱਲ ਬਣਾਉਂਦੇ ਸਮੇਂ ਇਹ ਬਟਨ ਬਣ ਕੇ ਦਿਸਣਗੀਆਂ।'],
itemName:['Item','सामान','ਸਮਾਨ'],
price:['Price','दाम','ਭਾਅ'],
addItem:['Add item','सामान जोड़ें','ਸਮਾਨ ਜੋੜੋ'],
noItems:['No items yet.','अभी कोई सामान नहीं।','ਅਜੇ ਕੋਈ ਸਮਾਨ ਨਹੀਂ।'],
makeBill:['🧾 Make bill','🧾 बिल बनाएँ','🧾 ਬਿੱਲ ਬਣਾਓ'],
bill:['Bill','बिल','ਬਿੱਲ'],
qty:['Qty','मात्रा','ਮਾਤਰਾ'],
rate:['Rate','रेट','ਰੇਟ'],
addLine:['+ Add line','+ लाइन जोड़ें','+ ਲਾਈਨ ਜੋੜੋ'],
gst:['GST','GST','GST'],
noGst:['No GST','GST नहीं','GST ਨਹੀਂ'],
subtotal:['Subtotal','कुल','ਕੁੱਲ'],
gstin:['GSTIN (optional, printed on bills)','GSTIN (ज़रूरी नहीं, बिल पर छपेगा)','GSTIN (ਜ਼ਰੂਰੀ ਨਹੀਂ, ਬਿੱਲ ਤੇ ਛਪੇਗਾ)'],
billPaid:['Paid now (cash or UPI)','अभी पैसे मिल गए','ਹੁਣੇ ਪੈਸੇ ਮਿਲ ਗਏ'],
billOnCredit:['Add to khata (udhaar)','खाते में जोड़ें (उधार)','ਖਾਤੇ ਵਿੱਚ ਜੋੜੋ (ਉਧਾਰ)'],
saveBill:['Save bill','बिल सेव करें','ਬਿੱਲ ਸੇਵ ਕਰੋ'],
shareBill:['Share bill','बिल भेजें','ਬਿੱਲ ਭੇਜੋ'],
billSaved:['Bill {n} saved','बिल {n} सेव हो गया','ਬਿੱਲ {n} ਸੇਵ ਹੋ ਗਿਆ'],
needLine:['Add at least one item with a rate','कम से कम एक सामान और रेट डालें','ਘੱਟੋ-ਘੱਟ ਇੱਕ ਸਮਾਨ ਅਤੇ ਰੇਟ ਪਾਓ'],
billMsg:['Bill {n} from {shop}: {amt}. Thank you!','{shop} का बिल {n}: {amt}। धन्यवाद!','{shop} ਦਾ ਬਿੱਲ {n}: {amt}। ਧੰਨਵਾਦ!'],
thanks:['Thank you, visit again','धन्यवाद, फिर आइए','ਧੰਨਵਾਦ, ਫਿਰ ਆਇਓ'],
voice:['🎤 Speak','🎤 बोलें','🎤 ਬੋਲੋ'],
voiceHint:['Say it like: "Ramesh 500 diye doodh" or "Ramesh se 300 mile"','ऐसे बोलें: "रमेश 500 दिए दूध" या "रमेश से 300 मिले"','ਇੰਝ ਬੋਲੋ: "ਰਮੇਸ਼ 500 ਦਿੱਤੇ ਦੁੱਧ" ਜਾਂ "ਰਮੇਸ਼ ਤੋਂ 300 ਮਿਲੇ"'],
listening:['Listening…','सुन रहे हैं…','ਸੁਣ ਰਹੇ ਹਾਂ…'],
heard:['Heard: "{t}"','सुना: "{t}"','ਸੁਣਿਆ: "{t}"'],
noVoice:['Voice typing does not work in this browser. Try Chrome.','इस ब्राउज़र में आवाज़ से लिखना नहीं चलता। Chrome आज़माएँ।','ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਆਵਾਜ਼ ਨਾਲ ਲਿਖਣਾ ਨਹੀਂ ਚਲਦਾ। Chrome ਵਰਤੋ।'],
voiceNoAmt:['No amount heard. Try again and say the number clearly.','रकम सुनाई नहीं दी। दोबारा साफ़ बोलें।','ਰਕਮ ਸੁਣਾਈ ਨਹੀਂ ਦਿੱਤੀ। ਦੁਬਾਰਾ ਸਾਫ਼ ਬੋਲੋ।'],
voiceNoName:['Which customer? Name not found: "{t}"','कौन सा ग्राहक? नाम नहीं मिला: "{t}"','ਕਿਹੜਾ ਗਾਹਕ? ਨਾਮ ਨਹੀਂ ਲੱਭਿਆ: "{t}"'],
more:['More ⋯','और ⋯','ਹੋਰ ⋯'],
shareLink:['🔗 Send hisaab link','🔗 हिसाब का लिंक भेजें','🔗 ਹਿਸਾਬ ਦਾ ਲਿੰਕ ਭੇਜੋ'],
linkHint:['Your customer can open this link to see their entries and pay. It is a copy of today\'s hisaab: it does not change later, and nothing is stored on any server.','ग्राहक यह लिंक खोलकर अपनी एंट्री देख सकता है और भुगतान कर सकता है। यह आज के हिसाब की कॉपी है: बाद में नहीं बदलती, और कहीं सर्वर पर कुछ नहीं जाता।','ਗਾਹਕ ਇਹ ਲਿੰਕ ਖੋਲ੍ਹ ਕੇ ਆਪਣੀਆਂ ਐਂਟਰੀਆਂ ਵੇਖ ਸਕਦਾ ਹੈ ਅਤੇ ਭੁਗਤਾਨ ਕਰ ਸਕਦਾ ਹੈ। ਇਹ ਅੱਜ ਦੇ ਹਿਸਾਬ ਦੀ ਕਾਪੀ ਹੈ: ਬਾਅਦ ਵਿੱਚ ਨਹੀਂ ਬਦਲਦੀ, ਅਤੇ ਕਿਸੇ ਸਰਵਰ ਤੇ ਕੁਝ ਨਹੀਂ ਜਾਂਦਾ।'],
linkMsg:['{name}, here is your hisaab at {shop}: {link}','{name} जी, {shop} में आपका हिसाब: {link}','{name} ਜੀ, {shop} ਵਿੱਚ ਤੁਹਾਡਾ ਹਿਸਾਬ: {link}'],
copyLink:['Copy link','लिंक कॉपी करें','ਲਿੰਕ ਕਾਪੀ ਕਰੋ'],
copied:['Copied','कॉपी हो गया','ਕਾਪੀ ਹੋ ਗਿਆ'],
cash:['Galla (cash book)','गल्ला (रोकड़ बही)','ਗੱਲਾ (ਰੋਕੜ ਵਹੀ)'],
cashIn:['Cash sale','नकद बिक्री','ਨਕਦ ਵਿਕਰੀ'],
cashOut:['Expense','खर्च','ਖਰਚਾ'],
opening:['Opening cash','शुरू का कैश','ਸ਼ੁਰੂ ਦਾ ਕੈਸ਼'],
inHand:['Cash in hand','गल्ले में कैश','ਗੱਲੇ ਵਿੱਚ ਕੈਸ਼'],
salesToday:['Sales','बिक्री','ਵਿਕਰੀ'],
expToday:['Expenses','खर्च','ਖਰਚੇ'],
khataIn:['Khata payments received','खाते से मिले पैसे','ਖਾਤੇ ਤੋਂ ਮਿਲੇ ਪੈਸੇ'],
khataInHint:['Count it in the galla only if it came in cash: use "Cash sale" with a note.','गल्ले में तभी जोड़ें जब नकद मिला हो: नोट के साथ "नकद बिक्री" डालें।','ਗੱਲੇ ਵਿੱਚ ਤਾਂ ਹੀ ਜੋੜੋ ਜੇ ਨਕਦ ਮਿਲਿਆ ਹੋਵੇ: ਨੋਟ ਨਾਲ "ਨਕਦ ਵਿਕਰੀ" ਪਾਓ।'],
thisMonth:['This month','इस महीने','ਇਸ ਮਹੀਨੇ'],
profit:['Sales minus expenses','बिक्री में से खर्च घटाकर','ਵਿਕਰੀ ਵਿੱਚੋਂ ਖਰਚਾ ਘਟਾ ਕੇ'],
noCash:['Nothing in the galla for this day. Add a cash sale or an expense.','इस दिन गल्ले में कुछ नहीं। नकद बिक्री या खर्च जोड़ें।','ਇਸ ਦਿਨ ਗੱਲੇ ਵਿੱਚ ਕੁਝ ਨਹੀਂ। ਨਕਦ ਵਿਕਰੀ ਜਾਂ ਖਰਚਾ ਜੋੜੋ।'],
catGoods:['Stock purchase','माल ख़रीद','ਮਾਲ ਖ਼ਰੀਦ'],catRent:['Rent','किराया','ਕਿਰਾਇਆ'],catSalary:['Salary','तनख़्वाह','ਤਨਖ਼ਾਹ'],catBill:['Electricity / bills','बिजली / बिल','ਬਿਜਲੀ / ਬਿੱਲ'],catHome:['Taken home','घर ले गए','ਘਰ ਲੈ ਗਏ'],catOther:['Other','अन्य','ਹੋਰ'],
category:['Type','किस बात का','ਕਿਸ ਚੀਜ਼ ਦਾ'],
setOpening:['Set opening cash','शुरू का कैश डालें','ਸ਼ੁਰੂ ਦਾ ਕੈਸ਼ ਪਾਓ'],
openingHint:['Count the cash in the galla once. After that the app carries it forward every day.','एक बार गल्ले का कैश गिनकर डालें। उसके बाद ऐप रोज़ आगे ले जाएगा।','ਇੱਕ ਵਾਰ ਗੱਲੇ ਦਾ ਕੈਸ਼ ਗਿਣ ਕੇ ਪਾਓ। ਉਸ ਤੋਂ ਬਾਅਦ ਐਪ ਰੋਜ਼ ਅੱਗੇ ਲੈ ਜਾਵੇਗੀ।'],
drive:['Google Drive','Google Drive','Google Drive'],
driveHint:['Keeps a copy of the khata in your Google Drive and joins it with your other phone. Sign in with the same Google account on both phones. Bill photos stay on the phone they were taken on.','खाते की कॉपी आपके Google Drive में रखता है और दूसरे फ़ोन से जोड़ता है। दोनों फ़ोन पर एक ही Google खाते से साइन इन करें। बिल की फ़ोटो उसी फ़ोन पर रहती हैं जिस पर ली गईं।','ਖਾਤੇ ਦੀ ਕਾਪੀ ਤੁਹਾਡੇ Google Drive ਵਿੱਚ ਰੱਖਦਾ ਹੈ ਅਤੇ ਦੂਜੇ ਫ਼ੋਨ ਨਾਲ ਜੋੜਦਾ ਹੈ। ਦੋਵਾਂ ਫ਼ੋਨਾਂ ਤੇ ਇੱਕੋ Google ਖਾਤੇ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ। ਬਿੱਲ ਦੀਆਂ ਫ਼ੋਟੋਆਂ ਉਸੇ ਫ਼ੋਨ ਤੇ ਰਹਿੰਦੀਆਂ ਹਨ ਜਿਸ ਤੇ ਲਈਆਂ ਗਈਆਂ।'],
driveOn:['Connect Google Drive','Google Drive जोड़ें','Google Drive ਜੋੜੋ'],
driveOff:['Disconnect','हटाएँ','ਹਟਾਓ'],
driveNow:['Sync now','अभी सिंक करें','ਹੁਣੇ ਸਿੰਕ ਕਰੋ'],
driveSetup:['Drive sync is not set up for this site yet.','इस साइट के लिए Drive सिंक अभी चालू नहीं है।','ਇਸ ਸਾਈਟ ਲਈ Drive ਸਿੰਕ ਅਜੇ ਚਾਲੂ ਨਹੀਂ ਹੈ।'],
synced:['☁ Synced {t}','☁ सिंक हुआ {t}','☁ ਸਿੰਕ ਹੋਇਆ {t}'],
syncing:['☁ Syncing…','☁ सिंक हो रहा है…','☁ ਸਿੰਕ ਹੋ ਰਿਹਾ ਹੈ…'],
syncTap:['☁ Tap to sync','☁ सिंक के लिए दबाएँ','☁ ਸਿੰਕ ਲਈ ਦਬਾਓ'],
syncFail:['Could not reach Google Drive. Your entries are safe on this phone; try again when online.','Google Drive से जुड़ नहीं पाए। एंट्री इस फ़ोन पर सुरक्षित हैं; इंटरनेट आने पर दोबारा करें।','Google Drive ਨਾਲ ਜੁੜ ਨਹੀਂ ਸਕੇ। ਐਂਟਰੀਆਂ ਇਸ ਫ਼ੋਨ ਤੇ ਸੁਰੱਖਿਅਤ ਹਨ; ਇੰਟਰਨੈੱਟ ਆਉਣ ਤੇ ਦੁਬਾਰਾ ਕਰੋ।'],
justNow:['just now','अभी','ਹੁਣੇ'],
minsAgo:['{n} min ago','{n} मिनट पहले','{n} ਮਿੰਟ ਪਹਿਲਾਂ'],
tabKhata:['Khata','खाता','ਖਾਤਾ'],
tabGalla:['Galla','गल्ला','ਗੱਲਾ'],
hideShort:['Hide ₹','₹ छुपाएँ','₹ ਲੁਕਾਓ'],
showShort:['Show ₹','₹ दिखाएँ','₹ ਦਿਖਾਓ'],
owesYou:['{name} owes you','{name} से लेने हैं','{name} ਤੋਂ ਲੈਣੇ ਹਨ'],
paidExtra:['{name} paid you in advance','{name} ने एडवांस दिया है','{name} ਨੇ ਐਡਵਾਂਸ ਦਿੱਤਾ ਹੈ'],
youOweN:['You owe {name}','{name} को देने हैं','{name} ਨੂੰ ਦੇਣੇ ਹਨ'],
youPaidExtra:['You paid {name} in advance','{name} को एडवांस दिया है','{name} ਨੂੰ ਐਡਵਾਂਸ ਦਿੱਤਾ ਹੈ'],
allSettled:['All settled with {name}','{name} से हिसाब बराबर','{name} ਨਾਲ ਹਿਸਾਬ ਬਰਾਬਰ'],
gaveSub:['they owe more','उधार बढ़ेगा','ਉਧਾਰ ਵਧੇਗਾ'],
gotSub:['they owe less','उधार घटेगा','ਉਧਾਰ ਘਟੇਗਾ'],
gotGoodsSub:['you owe more','आपका उधार बढ़ेगा','ਤੁਹਾਡਾ ਉਧਾਰ ਵਧੇਗਾ'],
paidThemSub:['you owe less','आपका उधार घटेगा','ਤੁਹਾਡਾ ਉਧਾਰ ਘਟੇਗਾ'],
youGaveCol:['You gave','आपने दिया','ਤੁਸੀਂ ਦਿੱਤਾ'],
youGotCol:['You got','आपको मिला','ਤੁਹਾਨੂੰ ਮਿਲਿਆ'],
afterThis:['Balance after: {amt}','इसके बाद बाकी: {amt}','ਇਸ ਤੋਂ ਬਾਅਦ ਬਾਕੀ: {amt}'],
tapToEdit:['Tap an entry to change or delete it.','किसी एंट्री को बदलने या हटाने के लिए उसे दबाएँ।','ਕਿਸੇ ਐਂਟਰੀ ਨੂੰ ਬਦਲਣ ਜਾਂ ਹਟਾਉਣ ਲਈ ਉਸਨੂੰ ਦਬਾਓ।'],
guideTitle:['How it works','कैसे चलता है','ਕਿਵੇਂ ਚਲਦਾ ਹੈ'],
guide1:['Add a customer with the "{btn}" button below.','नीचे "{btn}" बटन से ग्राहक जोड़ें।','ਹੇਠਾਂ "{btn}" ਬਟਨ ਨਾਲ ਗਾਹਕ ਜੋੜੋ।'],
guide2:['When you give goods on udhaar, open the customer and tap the red "{btn}" button.','जब उधार पर सामान दें, ग्राहक खोलें और लाल "{btn}" बटन दबाएँ।','ਜਦੋਂ ਉਧਾਰ ਤੇ ਸਮਾਨ ਦਿਓ, ਗਾਹਕ ਖੋਲ੍ਹੋ ਅਤੇ ਲਾਲ "{btn}" ਬਟਨ ਦਬਾਓ।'],
guide3:['When they pay you, tap the green "{btn}" button. The app keeps the total for you.','जब वे पैसे दें, हरा "{btn}" बटन दबाएँ। कुल हिसाब ऐप रखेगा।','ਜਦੋਂ ਉਹ ਪੈਸੇ ਦੇਣ, ਹਰਾ "{btn}" ਬਟਨ ਦਬਾਓ। ਕੁੱਲ ਹਿਸਾਬ ਐਪ ਰੱਖੇਗੀ।'],
guideS:['Suppliers is for wholesalers you buy from on credit.','"सप्लायर" उन थोक वालों के लिए है जिनसे आप उधार माल लेते हैं।','"ਸਪਲਾਇਰ" ਉਹਨਾਂ ਥੋਕ ਵਾਲਿਆਂ ਲਈ ਹੈ ਜਿਨ੍ਹਾਂ ਤੋਂ ਤੁਸੀਂ ਉਧਾਰ ਮਾਲ ਲੈਂਦੇ ਹੋ।'],
speakEntry:['🎤 Speak','🎤 बोलें','🎤 ਬੋਲੋ'],
custOwe:['Customers owe you','ग्राहकों से लेने हैं','ਗਾਹਕਾਂ ਤੋਂ ਲੈਣੇ ਹਨ'],
youOweSup:['You owe suppliers','सप्लायरों को देने हैं','ਸਪਲਾਇਰਾਂ ਨੂੰ ਦੇਣੇ ਹਨ'],
cashHint:['The cash in your drawer: money in from cash sales, money out for expenses.','आपके गल्ले का कैश: नकद बिक्री से आया, खर्च में गया।','ਤੁਹਾਡੇ ਗੱਲੇ ਦਾ ਕੈਸ਼: ਨਕਦ ਵਿਕਰੀ ਤੋਂ ਆਇਆ, ਖਰਚੇ ਵਿੱਚ ਗਿਆ।'],
supMsg:['Namaste {name} ji, this is {shop}. Our account with you:\n{lines}\nBalance: {bal}','नमस्ते {name} जी, {shop} से। आपके साथ हमारा हिसाब:\n{lines}\nबाकी: {bal}','ਸਤ ਸ੍ਰੀ ਅਕਾਲ {name} ਜੀ, {shop} ਤੋਂ। ਤੁਹਾਡੇ ਨਾਲ ਸਾਡਾ ਹਿਸਾਬ:\n{lines}\nਬਾਕੀ: {bal}']
};
const LANGS=[['en','English'],['hi','हिंदी'],['pa','ਪੰਜਾਬੀ']];

/* ---------- data ---------- */
const DEF={v:1,lang:'en',shop:null,custs:[],ents:[],recs:[],cash:[],items:[],dels:{},billNo:0,lastBackup:0,pin:null};
let D;try{D=Object.assign({},DEF,JSON.parse(localStorage.getItem('hisaab')||'{}'))}catch(e){D=structuredClone(DEF)}
const LISTS=['custs','ents','recs','cash','items'];
function fixShape(){LISTS.forEach(k=>{if(!Array.isArray(D[k]))D[k]=[]});if(!D.dels||typeof D.dels!=='object')D.dels={}}
fixShape();
// Every save notes which records changed (u = when) and which were deleted, so two phones can be merged later.
let sigs=null;
function track(mark){
  const now=Date.now(),cur=new Map();
  for(const k of LISTS)for(const r of D[k]){
    const {u,...rest}=r,key=k+':'+r.id,sig=JSON.stringify(rest);cur.set(key,sig);
    if(mark&&sigs&&sigs.get(key)!==sig)r.u=now;
    if(!r.u)r.u=r.at||r.created||now;
    if(D.dels[r.id])delete D.dels[r.id];
  }
  if(mark&&sigs)for(const key of sigs.keys())if(!cur.has(key))D.dels[key.split(':')[1]]=now;
  for(const [id,t] of Object.entries(D.dels))if(now-t>180*864e5)delete D.dels[id];
  sigs=cur;
}
track(false);
function save(){track(true);try{localStorage.setItem('hisaab',JSON.stringify(D))}catch(e){toast('Phone storage is full. Save a backup now.')}if(typeof driveSoon==='function')driveSoon()}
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
// customers only: match payments against the oldest credit first; returns the unpaid pieces with their dates
function unpaidParts(cid){
  const q=[];
  for(const e of entsOf(cid)){
    if(e.t==='gave')q.push({date:e.date,amt:e.amt});
    else{let left=e.amt;while(left>0&&q.length){const x=q[0];const t=Math.min(x.amt,left);x.amt-=t;left-=t;if(!x.amt)q.shift()}}
  }
  return q;
}
const daysSince=iso=>Math.max(0,Math.round((new Date(todayISO()+'T12:00')-new Date(iso+'T12:00'))/864e5));
function pendingDays(cid){const q=unpaidParts(cid);return q.length?daysSince(q[0].date):0}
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

/* ---------- repeat charges (milk, newspaper, tiffin, tuition) ---------- */
const lastDayOf=(y,m)=>new Date(y,m+1,0).getDate();
function recDue(r,iso){
  if(r.freq==='month'){const d=new Date(iso+'T12:00');return d.getDate()===Math.min(r.dom,lastDayOf(d.getFullYear(),d.getMonth()))}
  return true;
}
function runRecs(){
  const today=todayISO();let added=0;
  for(const r of D.recs){
    if(r.stopped||!D.custs.some(c=>c.id===r.cid))continue;
    let d=r.last?new Date(r.last+'T12:00'):new Date(r.start+'T12:00');if(r.last)d.setDate(d.getDate()+1);
    let guard=0;
    while(localISO(d)<=today&&guard++<400){
      const iso=localISO(d);
      if(recDue(r,iso)&&!(r.skips||[]).includes(iso)&&!D.ents.some(e=>e.rid===r.id&&e.date===iso)){
        D.ents.push({id:uid(),cid:r.cid,t:r.t,amt:r.amt,note:r.note,date:iso,at:Date.now(),rid:r.id});added++;
      }
      r.last=iso;d.setDate(d.getDate()+1);
    }
  }
  if(added)save();
  return added;
}
function recCard(c){
  const rs=D.recs.filter(r=>r.cid===c.id&&!r.stopped);
  return rs.map(r=>{
    const today=todayISO(),skippedToday=(r.skips||[]).includes(today);
    return '<div class="rec">🔁 <b>'+esc(r.note||T('repeatTitle'))+'</b> · '+rupees(r.amt)+' '+(r.freq==='month'?T('everyMonth').toLowerCase()+' '+T('onDay',{d:r.dom}):T('everyDay').toLowerCase())+' <small>'+T('repeatSince',{d:fmtDate(r.start)})+'</small>'+
      '<div class="row">'+(r.freq==='day'?'<button class="link" data-rskip="'+r.id+'">'+(skippedToday?T('unskip'):T('skipToday'))+'</button>':'')+'<button class="link" data-redit="'+r.id+'">'+T('change')+'</button><button class="link" data-rstop="'+r.id+'">'+T('stop')+'</button></div></div>';
  }).join('');
}
function recForm(c,r){
  const k=kindOf(c),today=todayISO();
  sheet('<h2>'+T('repeatTitle')+' · '+esc(c.name)+'</h2><p class="hint">'+T('repeatHint')+'</p>'+
    '<label for="rAmt">'+T('amount')+'</label><div class="amtwrap"><span>₹</span><input id="rAmt" class="amtin" type="text" inputmode="decimal" value="'+(r?plain(r.amt).replace(/,/g,''):'')+'"></div>'+
    '<label for="rNote">'+T('note').split('(')[0].trim()+'</label><input id="rNote" maxlength="60" placeholder="1 L milk" value="'+esc(r?r.note:'')+'">'+
    '<label>'+T('repeatTitle')+'</label><div class="seg" id="rFreq"><button data-f="day">'+T('everyDay')+'</button><button data-f="month">'+T('everyMonth')+'</button></div>'+
    '<label for="rStart">'+T('startFrom')+'</label><input id="rStart" type="date" max="'+today+'" min="'+localISO(new Date(Date.now()-62*864e5))+'" value="'+(r?r.start:today)+'">'+
    '<div class="row" style="margin-top:16px"><span style="flex:1"></span><button class="btn ghost" id="rNo">'+T('cancel')+'</button><button class="btn" id="rOk">'+T('save')+'</button></div>',()=>{
      let f=r?r.freq:'day';const seg=()=>$('rFreq').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));seg();
      $('rFreq').onclick=e=>{const b=e.target.closest('[data-f]');if(b){f=b.dataset.f;seg()}};
      $('rNo').onclick=closeSheet;
      $('rOk').onclick=()=>{
        const amt=Math.round(safeCalc($('rAmt').value)*100);if(!(amt>0))return toast(T('enterAmount'));
        const start=$('rStart').value||today,note=$('rNote').value.trim().slice(0,60);
        if(r){
          // a new amount applies from today on: close the old one and start a fresh one
          if(r.amt!==amt||r.freq!==f){r.stopped=true;D.recs.push({id:uid(),cid:c.id,t:r.t,amt,note,freq:f,dom:new Date(today+'T12:00').getDate(),start:today,last:r.last&&r.last>=today?today:null,skips:[]})}
          else{r.note=note}
        }else D.recs.push({id:uid(),cid:c.id,t:k==='s'?'got':'gave',amt,note,freq:f,dom:new Date(start+'T12:00').getDate(),start,last:null,skips:[]});
        save();runRecs();closeSheet();route();toast(T('saved'));
      };
    });
}

/* ---------- item list, bills, voice ---------- */
function itemChips(){
  if(!D.items.length)return '';
  return '<div class="chips" id="chips">'+D.items.map(it=>'<button type="button" data-it="'+it.id+'">'+esc(it.name)+' <small>'+rupees(it.price)+'</small></button>').join('')+'</div>';
}
function itemsSheet(){
  const draw=()=>{$('itList').innerHTML=D.items.length?D.items.map(it=>'<li><span>'+esc(it.name)+'</span><b>'+rupees(it.price)+'</b><button class="link" data-del="'+it.id+'" aria-label="'+esc(T('del'))+' '+esc(it.name)+'">✕</button></li>').join(''):'<li class="hint">'+T('noItems')+'</li>'};
  sheet('<h2>'+T('items')+'</h2><p class="hint">'+T('itemsHint')+'</p><ul class="itlist" id="itList"></ul>'+
    '<div class="itadd"><input id="itName" maxlength="30" placeholder="'+esc(T('itemName'))+'" aria-label="'+esc(T('itemName'))+'"><div class="amtwrap sm"><span>₹</span><input id="itPrice" inputmode="decimal" placeholder="'+esc(T('price'))+'" aria-label="'+esc(T('price'))+'"></div><button class="btn" id="itAdd">'+T('addItem')+'</button></div>'+
    '<div class="row" style="margin-top:14px"><span style="flex:1"></span><button class="btn ghost" id="itDone">'+T('done')+'</button></div>',()=>{
      draw();
      const add=()=>{
        const n=$('itName').value.trim().slice(0,30),p=Math.round(safeCalc($('itPrice').value)*100);
        if(!n)return toast(T('needName'));if(!(p>0))return toast(T('enterAmount'));
        const ex=D.items.find(x=>x.name.toLowerCase()===n.toLowerCase());if(ex)ex.price=p;else D.items.push({id:uid(),name:n,price:p});
        save();$('itName').value=$('itPrice').value='';$('itName').focus();draw();
      };
      $('itAdd').onclick=add;$('itPrice').onkeydown=e=>{if(e.key==='Enter')add()};
      $('itList').onclick=e=>{const id=e.target.dataset.del;if(id){D.items=D.items.filter(x=>x.id!==id);save();draw()}};
      $('itDone').onclick=closeSheet;
    });
}
function billCalc(lines,gst){
  const sub=lines.reduce((a,l)=>a+Math.round(l.qty*l.rate),0),tax=Math.round(sub*gst/100);
  return {sub,tax,total:sub+tax};
}
function billCanvas(b,c){
  const W=720,lh=44,H=360+b.lines.length*lh+(b.gst?lh*2:0)+(D.shop.gstin?30:0);
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#0f5132';x.fillRect(0,0,W,10);
  x.fillStyle='#14211b';x.textBaseline='alphabetic';
  const F=(w,s)=>x.font=w+' '+s+'px system-ui,"Noto Sans",sans-serif';
  F('800',34);x.fillText(D.shop.name,36,66);
  let y=98;F('400',20);x.fillStyle='#5b6b63';
  if(D.shop.gstin){x.fillText('GSTIN '+D.shop.gstin,36,y);y+=30}
  x.fillText(T('bill')+' #'+b.no+'   ·   '+new Date(b.date+'T12:00').toLocaleDateString(LOC(),{day:'numeric',month:'short',year:'numeric'}),36,y);
  y+=32;x.fillStyle='#14211b';F('600',22);x.fillText(c.name,36,y);
  y+=26;x.strokeStyle='#d5ddd8';x.lineWidth=2;x.beginPath();x.moveTo(36,y);x.lineTo(W-36,y);x.stroke();
  y+=34;F('700',18);x.fillStyle='#5b6b63';x.fillText(T('itemName'),36,y);x.textAlign='right';x.fillText(T('qty'),430,y);x.fillText(T('rate'),560,y);x.fillText('₹',W-36,y);x.textAlign='left';
  F('400',22);x.fillStyle='#14211b';
  for(const l of b.lines){y+=lh;let n=l.name;while(x.measureText(n).width>300&&n.length>3)n=n.slice(0,-2);if(n!==l.name)n+='…';x.fillText(n,36,y);x.textAlign='right';x.fillText(String(l.qty),430,y);x.fillText(money(l.rate),560,y);x.fillText(money(Math.round(l.qty*l.rate)),W-36,y);x.textAlign='left'}
  const t=billCalc(b.lines,b.gst);
  y+=24;x.beginPath();x.moveTo(36,y);x.lineTo(W-36,y);x.stroke();
  const row=(a,v,bold)=>{y+=lh;F(bold?'800':'400',bold?28:22);x.fillText(a,330,y);x.textAlign='right';x.fillText(v,W-36,y);x.textAlign='left'};
  if(b.gst){row(T('subtotal'),rupees(t.sub));row('CGST '+(b.gst/2)+'% + SGST '+(b.gst/2)+'%',rupees(t.tax))}
  row(T('total'),rupees(t.total),true);
  y+=46;F('400',18);x.fillStyle='#5b6b63';x.fillText(T('thanks')+' 🙏',36,y);
  return cv;
}
function billForm(c){
  const k=kindOf(c),dl='<datalist id="itDl">'+D.items.map(it=>'<option value="'+esc(it.name)+'">').join('')+'</datalist>';
  const lineRow=(l)=>'<div class="bline"><input class="bn" list="itDl" maxlength="40" placeholder="'+esc(T('itemName'))+'" aria-label="'+esc(T('itemName'))+'" value="'+esc(l?l.name:'')+'"><input class="bq" inputmode="decimal" aria-label="'+esc(T('qty'))+'" value="'+(l?l.qty:1)+'"><input class="br" inputmode="decimal" placeholder="'+esc(T('rate'))+'" aria-label="'+esc(T('rate'))+'" value="'+(l&&l.rate?money(l.rate).replace(/,/g,''):'')+'"><button type="button" class="link brm" aria-label="'+esc(T('del'))+'">✕</button></div>';
  sheet('<h2>'+T('bill')+' #'+(D.billNo+1)+' · '+esc(c.name)+'</h2>'+dl+itemChips()+
    '<div class="bhead"><span>'+T('itemName')+'</span><span>'+T('qty')+'</span><span>'+T('rate')+' ₹</span><span></span></div><div id="bLines">'+lineRow()+'</div>'+
    '<button type="button" class="link" id="bAdd">'+T('addLine')+'</button>'+
    '<label>'+T('gst')+'</label><div class="seg" id="bGst">'+[0,5,12,18,28].map(g=>'<button data-g="'+g+'">'+(g?g+'%':T('noGst'))+'</button>').join('')+'</div>'+
    '<div class="btot" id="bTot"></div>'+
    (k==='c'?'<div class="seg" id="bPay"><button data-p="credit" class="on">'+T('billOnCredit')+'</button><button data-p="paid">'+T('billPaid')+'</button></div>':'')+
    '<div class="row" style="margin-top:14px"><span style="flex:1"></span><button class="btn ghost" id="bNo">'+T('cancel')+'</button><button class="btn" id="bOk">'+T('saveBill')+'</button></div>',()=>{
      let gst=Number(localStorage.getItem('hisaab-gst')||0),pay='credit';
      const lines=()=>[...$('bLines').querySelectorAll('.bline')].map(r=>({name:r.querySelector('.bn').value.trim().slice(0,40),qty:Math.max(0,Number(r.querySelector('.bq').value.replace(',','.'))||0),rate:Math.round(safeCalc(r.querySelector('.br').value)*100)||0})).filter(l=>l.name||l.rate);
      const tot=()=>{const t=billCalc(lines().filter(l=>l.qty&&l.rate),gst);$('bTot').innerHTML=(gst?'<span>'+T('subtotal')+' '+rupees(t.sub)+' + '+T('gst')+' '+rupees(t.tax)+'</span>':'')+'<b>'+T('total')+' '+rupees(t.total)+'</b>'};
      const seg=()=>$('bGst').querySelectorAll('button').forEach(b=>b.classList.toggle('on',Number(b.dataset.g)===gst));seg();tot();
      $('bGst').onclick=e=>{const b=e.target.closest('[data-g]');if(b){gst=Number(b.dataset.g);localStorage.setItem('hisaab-gst',gst);seg();tot()}};
      if($('bPay'))$('bPay').onclick=e=>{const b=e.target.closest('[data-p]');if(b){pay=b.dataset.p;$('bPay').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}};
      const box=$('bLines');
      box.oninput=e=>{
        if(e.target.classList.contains('bn')){const it=D.items.find(x=>x.name.toLowerCase()===e.target.value.trim().toLowerCase());const r=e.target.parentNode.querySelector('.br');if(it&&!r.value)r.value=money(it.price).replace(/,/g,'')}
        tot();
      };
      box.onclick=e=>{if(e.target.classList.contains('brm')){if(box.children.length>1)e.target.parentNode.remove();else e.target.parentNode.querySelectorAll('input').forEach((i,n)=>i.value=n===1?'1':'');tot()}};
      $('bAdd').onclick=()=>{box.insertAdjacentHTML('beforeend',lineRow());box.lastElementChild.querySelector('.bn').focus()};
      if($('chips'))$('chips').onclick=e=>{
        const b=e.target.closest('[data-it]');if(!b)return;const it=D.items.find(x=>x.id===b.dataset.it);
        const same=[...box.querySelectorAll('.bline')].find(r=>r.querySelector('.bn').value.trim().toLowerCase()===it.name.toLowerCase());
        if(same){const q=same.querySelector('.bq');q.value=(Number(q.value)||0)+1}
        else{let r=[...box.querySelectorAll('.bline')].find(r=>!r.querySelector('.bn').value.trim()&&!r.querySelector('.br').value.trim());if(!r){box.insertAdjacentHTML('beforeend',lineRow());r=box.lastElementChild}
          r.querySelector('.bn').value=it.name;r.querySelector('.bq').value=1;r.querySelector('.br').value=money(it.price).replace(/,/g,'')}
        tot();
      };
      $('bNo').onclick=closeSheet;
      $('bOk').onclick=async()=>{
        const ls=lines().filter(l=>l.qty&&l.rate);if(!ls.length)return toast(T('needLine'));
        const t=billCalc(ls,gst);if(!(t.total>0)||t.total>1e11)return toast(T('enterAmount'));
        const no=D.billNo+1,date=todayISO(),b={no,date,lines:ls,gst};
        if(k==='c'&&pay==='credit'&&c.limit){const after=balance(c.id)+t.total;if(after>c.limit&&!confirm(T('overLimitQ',{name:c.name,amt:rupees(after),lim:rupees(c.limit)})))return}
        const blob=await new Promise(r=>billCanvas(b,c).toBlob(r,'image/jpeg',0.86));
        const pid='p'+uid();try{await photoPut(pid,blob)}catch(e){}
        const t1=k==='s'?'got':'gave',note=(T('bill')+' #'+no+': '+ls.map(l=>l.name).filter(Boolean).join(', ')).slice(0,80);
        D.billNo=no;
        D.ents.push({id:uid(),cid:c.id,t:t1,amt:t.total,note,date,at:Date.now(),ph:[pid],bill:b});
        if(k==='c'&&pay==='paid')D.ents.push({id:uid(),cid:c.id,t:'got',amt:t.total,note:T('bill')+' #'+no,date,at:Date.now()+1});
        save();route();
        sheet('<h2>'+T('billSaved',{n:'#'+no})+'</h2><img class="billimg" alt="'+esc(T('bill'))+' #'+no+'" src="'+URL.createObjectURL(blob)+'">'+
          '<div class="row" style="margin-top:12px"><span style="flex:1"></span><button class="btn ghost" id="bDone">'+T('done')+'</button><button class="btn wa" id="bShare">'+T('shareBill')+'</button></div>',()=>{
            $('bDone').onclick=closeSheet;
            $('bShare').onclick=async()=>{
              const text=T('billMsg',{n:'#'+no,shop:D.shop.name,amt:rupees(t.total)});
              const file=new File([blob],'bill-'+no+'.jpg',{type:'image/jpeg'});
              if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],text});return}catch(e){if(e.name==='AbortError')return}}
              window.open((c.phone?'https://wa.me/91'+c.phone:'https://wa.me/')+'?text='+encodeURIComponent(text),'_blank','noopener');
              const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='bill-'+no+'.jpg';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);
            };
          });
      };
    });
}
// voice: "Ramesh 500 diye doodh" -> opens the entry form filled in, to check and save
const DIGITS={'०':0,'१':1,'२':2,'३':3,'४':4,'५':5,'६':6,'७':7,'८':8,'९':9,'੦':0,'੧':1,'੨':2,'੩':3,'੪':4,'੫':5,'੬':6,'੭':7,'੮':8,'੯':9};
const NUMW={ek:1,do:2,teen:3,char:4,chaar:4,paanch:5,panch:5,chhe:6,che:6,saat:7,aath:8,nau:9,das:10,bees:20,pachas:50,pachaas:50,'एक':1,'दो':2,'तीन':3,'चार':4,'पांच':5,'पाँच':5,'छह':6,'सात':7,'आठ':8,'नौ':9,'दस':10,'बीस':20,'पचास':50,'ਇੱਕ':1,'ਦੋ':2,'ਤਿੰਨ':3,'ਚਾਰ':4,'ਪੰਜ':5,'ਦਸ':10,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twenty:20,fifty:50};
const MULW={sau:100,'सौ':100,'ਸੌ':100,hundred:100,hazaar:1000,hazar:1000,'हज़ार':1000,'हजार':1000,'ਹਜ਼ਾਰ':1000,thousand:1000};
const GOTW=/\b(got|received|paid|mile|mila|mili|liye|liya|lie|jama|wapas|aaye|aaya)\b|मिले|मिला|मिली|लिए|लिया|जमा|वापस|आए|ਮਿਲੇ|ਮਿਲਿਆ|ਲਏ|ਲਿਆ|ਜਮ੍ਹਾ|ਵਾਪਸ/i;
function parseVoice(text){
  let s=text.replace(/[०-९੦-੯]/g,d=>DIGITS[d]).replace(/₹|rs\.?|rupay[ea]?|rupees?|रुपये|रुपए|रुपया|ਰੁਪਏ/gi,' ').replace(/(\d),(\d)/g,'$1$2');
  let amt=0,words=s.split(/\s+/).filter(Boolean),used=new Set();
  const m=s.match(/\d+(\.\d+)?/);
  if(m){amt=Number(m[0]);words.forEach((w,i)=>{if(w.includes(m[0]))used.add(i);else if(used.has(i-1)&&MULW[w.toLowerCase()]&&i===[...used].pop()+1){amt*=MULW[w.toLowerCase()];used.add(i)}})}
  else{let cur=0,tot=0;words.forEach((w,i)=>{const l=w.toLowerCase();if(NUMW[l]!=null){cur+=NUMW[l];used.add(i)}else if(MULW[l]){tot+=(cur||1)*MULW[l];cur=0;used.add(i)}});amt=tot+cur}
  const t=GOTW.test(s)?'got':'gave';
  return {amt,t,rest:words.filter((w,i)=>!used.has(i)).join(' ')};
}
const FILLER=new Set('ko ne se ka ki ke diye diya di de dena udhaar udhar gave to from got received mile mila mili liye liya jama wapas for paid को ने से का की के दिए दिया दी उधार मिले मिला मिली लिए लिया जमा वापस ਨੂੰ ਨੇ ਤੋਂ ਦਾ ਦੀ ਦੇ ਦਿੱਤੇ ਦਿੱਤਾ ਉਧਾਰ ਮਿਲੇ ਮਿਲਿਆ ਲਏ ਲਿਆ ਜਮ੍ਹਾ'.split(' '));
// Speech in Hindi/Punjabi script vs names saved in English letters: compare a rough Latin "sound skeleton".
const TRL={'अ':'a','आ':'a','इ':'i','ई':'i','उ':'u','ऊ':'u','ए':'e','ऐ':'ai','ओ':'o','औ':'au','क':'k','ख':'kh','ग':'g','घ':'gh','च':'ch','छ':'chh','ज':'j','झ':'jh','ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h','ा':'a','ि':'i','ी':'i','ु':'u','ू':'u','े':'e','ै':'ai','ो':'o','ौ':'au','ं':'n','ँ':'n','क़':'k','ख़':'kh','ग़':'g','ज़':'z','फ़':'f','ड़':'r','ढ़':'rh','ੳ':'u','ਅ':'a','ੲ':'i','ਸ':'s','ਹ':'h','ਕ':'k','ਖ':'kh','ਗ':'g','ਘ':'gh','ਚ':'ch','ਛ':'chh','ਜ':'j','ਝ':'jh','ਟ':'t','ਠ':'th','ਡ':'d','ਢ':'dh','ਣ':'n','ਤ':'t','ਥ':'th','ਦ':'d','ਧ':'dh','ਨ':'n','ਪ':'p','ਫ':'ph','ਬ':'b','ਭ':'bh','ਮ':'m','ਯ':'y','ਰ':'r','ਲ':'l','ਵ':'v','ੜ':'r','ਸ਼':'sh','ਜ਼':'z','ਫ਼':'f','ਾ':'a','ਿ':'i','ੀ':'i','ੁ':'u','ੂ':'u','ੇ':'e','ੈ':'ai','ੋ':'o','ੌ':'au','ਂ':'n','ੰ':'n','ਆ':'a','ਇ':'i','ਈ':'i','ਉ':'u','ਊ':'u','ਏ':'e','ਐ':'ai','ਓ':'o','ਔ':'au'};
function skel(w){
  let x=String(w).normalize('NFC').toLowerCase().split('').map(ch=>TRL[ch]!=null?TRL[ch]:ch).join('');
  x=x.replace(/[^a-z]/g,'').replace(/ph/g,'f').replace(/w/g,'v').replace(/z/g,'j').replace(/q/g,'k').replace(/c(?!h)/g,'k').replace(/([a-z])h/g,'$1').replace(/[aeiouy]/g,'').replace(/(.)\1+/g,'$1');
  return x;
}
function findCustInText(text){
  const low=text.toLowerCase(),words=text.split(/\s+/).filter(Boolean),wsk=words.map(skel);
  let best=null;
  for(const c of D.custs){
    const n=c.name.toLowerCase(),parts=c.name.split(/\s+/).filter(Boolean),psk=parts.map(skel);
    let h=0,used=null;
    if(low.includes(n)){h=200+n.length;used=n}
    else{
      // all name words in a row, or just the first name, matched by sound
      for(let i=0;i<wsk.length;i++){
        if(psk.length>1&&psk.every((p,k)=>p&&wsk[i+k]===p)){const v=150+psk.join('').length;if(v>h){h=v;used=words.slice(i,i+psk.length).join(' ')}}
        if(psk[0]&&psk[0].length>=2&&wsk[i]===psk[0]){const v=50+psk[0].length;if(v>h){h=v;used=words[i]}}
      }
    }
    if(h&&(!best||h>best.h))best={c,h,n:used};
  }
  return best;
}
const VERR={
  'not-allowed':['The microphone is blocked for this site. Allow it in your browser settings (tap the lock or ⓘ next to the address), then try again. You can also type below.','इस साइट के लिए माइक बंद है। ब्राउज़र सेटिंग में इजाज़त दें (पते के पास ताले या ⓘ पर दबाएँ), फिर दोबारा करें। नीचे लिख भी सकते हैं।','ਇਸ ਸਾਈਟ ਲਈ ਮਾਈਕ ਬੰਦ ਹੈ। ਬ੍ਰਾਊਜ਼ਰ ਸੈਟਿੰਗ ਵਿੱਚ ਇਜਾਜ਼ਤ ਦਿਓ (ਪਤੇ ਕੋਲ ਤਾਲੇ ਜਾਂ ⓘ ਤੇ ਦਬਾਓ), ਫਿਰ ਦੁਬਾਰਾ ਕਰੋ। ਹੇਠਾਂ ਲਿਖ ਵੀ ਸਕਦੇ ਹੋ।'],
  'service-not-allowed':['Voice typing is not allowed here. On iPhone, open the site in Safari (not from the home-screen icon) and turn on Siri & Dictation. Or type below; the keyboard\'s 🎤 key also works.','यहाँ आवाज़ से लिखना चालू नहीं है। iPhone पर साइट Safari में खोलें (होम-स्क्रीन आइकन से नहीं) और Siri व डिक्टेशन चालू करें। या नीचे लिखें; कीबोर्ड का 🎤 बटन भी चलता है।','ਇੱਥੇ ਆਵਾਜ਼ ਨਾਲ ਲਿਖਣਾ ਚਾਲੂ ਨਹੀਂ ਹੈ। iPhone ਤੇ ਸਾਈਟ Safari ਵਿੱਚ ਖੋਲ੍ਹੋ (ਹੋਮ-ਸਕ੍ਰੀਨ ਆਈਕਨ ਤੋਂ ਨਹੀਂ) ਅਤੇ Siri ਤੇ ਡਿਕਟੇਸ਼ਨ ਚਾਲੂ ਕਰੋ। ਜਾਂ ਹੇਠਾਂ ਲਿਖੋ; ਕੀਬੋਰਡ ਦਾ 🎤 ਬਟਨ ਵੀ ਚਲਦਾ ਹੈ।'],
  'network':['Voice typing needs internet. Check your connection, or type below.','आवाज़ से लिखने के लिए इंटरनेट चाहिए। कनेक्शन देखें, या नीचे लिखें।','ਆਵਾਜ਼ ਨਾਲ ਲਿਖਣ ਲਈ ਇੰਟਰਨੈੱਟ ਚਾਹੀਦਾ ਹੈ। ਕਨੈਕਸ਼ਨ ਵੇਖੋ, ਜਾਂ ਹੇਠਾਂ ਲਿਖੋ।'],
  'no-speech':['Nothing was heard. Tap "Try again" and speak right away, close to the phone.','कुछ सुनाई नहीं दिया। "फिर से बोलें" दबाएँ और तुरंत, फ़ोन के पास बोलें।','ਕੁਝ ਸੁਣਾਈ ਨਹੀਂ ਦਿੱਤਾ। "ਫਿਰ ਬੋਲੋ" ਦਬਾਓ ਅਤੇ ਤੁਰੰਤ, ਫ਼ੋਨ ਦੇ ਨੇੜੇ ਬੋਲੋ।'],
  'audio-capture':['No microphone was found, or another app is using it. Close other apps using the mic, or type below.','माइक नहीं मिला, या कोई और ऐप उसे चला रहा है। दूसरे ऐप बंद करें, या नीचे लिखें।','ਮਾਈਕ ਨਹੀਂ ਮਿਲਿਆ, ਜਾਂ ਕੋਈ ਹੋਰ ਐਪ ਉਸਨੂੰ ਵਰਤ ਰਹੀ ਹੈ। ਹੋਰ ਐਪਾਂ ਬੰਦ ਕਰੋ, ਜਾਂ ਹੇਠਾਂ ਲਿਖੋ।'],
  'language-not-supported':['This phone cannot listen in this language. Switch the app language in Settings, or type below.','यह फ़ोन इस भाषा में नहीं सुन सकता। सेटिंग में ऐप की भाषा बदलें, या नीचे लिखें।','ਇਹ ਫ਼ੋਨ ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ਨਹੀਂ ਸੁਣ ਸਕਦਾ। ਸੈਟਿੰਗ ਵਿੱਚ ਐਪ ਦੀ ਭਾਸ਼ਾ ਬਦਲੋ, ਜਾਂ ਹੇਠਾਂ ਲਿਖੋ।'],
  none:['This browser cannot listen. Type the sentence below instead; your keyboard\'s 🎤 key can fill it in by voice.','यह ब्राउज़र सुन नहीं सकता। नीचे वाक्य लिखें; कीबोर्ड का 🎤 बटन बोलकर भी भर सकता है।','ਇਹ ਬ੍ਰਾਊਜ਼ਰ ਸੁਣ ਨਹੀਂ ਸਕਦਾ। ਹੇਠਾਂ ਵਾਕ ਲਿਖੋ; ਕੀਬੋਰਡ ਦਾ 🎤 ਬਟਨ ਬੋਲ ਕੇ ਵੀ ਭਰ ਸਕਦਾ ਹੈ।'],
  other:['Voice typing stopped ({e}). Try again, or type below.','आवाज़ से लिखना रुक गया ({e})। फिर कोशिश करें, या नीचे लिखें।','ਆਵਾਜ਼ ਨਾਲ ਲਿਖਣਾ ਰੁਕ ਗਿਆ ({e})। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ ਹੇਠਾਂ ਲਿਖੋ।']};
const VW={tryAgain:['🎤 Try again','🎤 फिर से बोलें','🎤 ਫਿਰ ਬੋਲੋ'],orType:['Or type it:','या लिखें:','ਜਾਂ ਲਿਖੋ:'],go:['Fill in','भरें','ਭਰੋ'],
  pickWho:['Who is this for?','यह किसके लिए है?','ਇਹ ਕਿਸ ਲਈ ਹੈ?'],speakNow:['Speak now…','अब बोलिए…','ਹੁਣ ਬੋਲੋ…']};
const vt=(o,k,v)=>{let x=(o[k]||o.other)[LANGS.findIndex(l=>l[0]===D.lang)]||(o[k]||o.other)[0];for(const q in v||{})x=x.replace('{'+q+'}',v[q]);return x};
let recNow=null;
function voiceEntry(c0){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  sheet('<h2 id="vTitle">'+(SR?vt(VW,'speakNow'):T('voice'))+'</h2>'+
    '<div class="mic'+(SR?'':' off')+'" id="vMic" aria-hidden="true">🎤</div>'+
    '<p class="vheard" id="vHeard" aria-live="polite"></p>'+
    '<p class="hint" id="vMsg">'+T('voiceHint')+'</p>'+
    '<label for="vText">'+vt(VW,'orType')+'</label><div class="row vtype"><input id="vText" maxlength="120" autocomplete="off" placeholder="'+esc(c0?'500 diye doodh':'Ramesh 500 diye doodh')+'"><button class="btn" id="vGo">'+vt(VW,'go')+'</button></div>'+
    '<div class="row" style="margin-top:12px"><button class="btn ghost" id="vAgain" hidden>'+vt(VW,'tryAgain')+'</button><span style="flex:1"></span><button class="btn ghost" id="vNo">'+T('cancel')+'</button></div>',()=>{
      $('vNo').onclick=()=>{stopRec();closeSheet()};
      const go=()=>{const v=$('vText').value.trim();if(v){stopRec();handleVoice(v,c0)}};
      $('vGo').onclick=go;$('vText').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};
      $('vText').onfocus=()=>stopRec();
      $('vAgain').onclick=()=>listen(SR,c0);
      if(SR)listen(SR,c0);else{$('vMsg').textContent=vt(VERR,'none');$('vMsg').className='verr'}
    });
}
function stopRec(){if(recNow){const r=recNow;recNow=null;try{r.abort()}catch(e){}}}
function listen(SR,c0){
  stopRec();
  let r;try{r=new SR()}catch(e){return voiceFail('none')}
  recNow=r;
  r.lang={en:'en-IN',hi:'hi-IN',pa:'pa-IN'}[D.lang]||'en-IN';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
  let text='',done=false,errored=false;
  const show=()=>{if($('vHeard'))$('vHeard').textContent=text?'“'+text+'”':''};
  const finish=()=>{if(done||recNow!==r)return;done=true;recNow=null;if(text.trim())handleVoice(text.trim(),c0);else if(!errored)voiceFail('no-speech')};
  $('vAgain').hidden=true;$('vMic').classList.remove('off');$('vMsg').className='hint';$('vMsg').textContent=T('voiceHint');$('vTitle').textContent=vt(VW,'speakNow');text='';show();
  r.onresult=e=>{
    let fin='',tmp='';for(let i=0;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else tmp+=t}
    text=(fin+' '+tmp).replace(/\s+/g,' ').trim();show();
    if(fin&&!tmp){try{r.stop()}catch(x){}setTimeout(finish,250)}
  };
  r.onerror=e=>{if(e.error==='aborted'||recNow!==r)return;if(e.error==='no-speech'&&text)return;errored=true;done=true;recNow=null;voiceFail(e.error)};
  r.onend=()=>finish();
  // some phones never end on their own: stop after 9 seconds
  setTimeout(()=>{if(recNow===r){try{r.stop()}catch(x){}setTimeout(finish,600)}},9000);
  try{r.start()}catch(e){recNow=null;voiceFail('other',String(e&&e.name||e))}
}
function voiceFail(code,detail){
  if(!$('vMsg'))return;
  $('vMic').classList.add('off');$('vTitle').textContent=T('voice');
  $('vMsg').textContent=vt(VERR,VERR[code]?code:'other',{e:detail||code});$('vMsg').className='verr';
  $('vAgain').hidden=code==='none'||code==='service-not-allowed';
}
function handleVoice(text,c0){
  let c=c0,rest=text;
  if(!c){
    const f=findCustInText(text);
    if(!f)return pickCustFor(text);
    c=f.c;rest=text.replace(new RegExp(f.n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),' ');
  }
  const p=parseVoice(rest);
  if(!(p.amt>0)){
    if($('vMsg')){$('vHeard').textContent='“'+text+'”';$('vMsg').textContent=T('voiceNoAmt');$('vMsg').className='verr';$('vMic').classList.add('off');$('vAgain').hidden=false;$('vText').value=text;return}
    return toast(T('voiceNoAmt'));
  }
  const t=p.t;   // "diye" = gave money or goods; "mile/liye" = got (for a supplier: got goods)
  const note=p.rest.split(/\s+/).filter(w=>w&&!FILLER.has(w.toLowerCase())&&!/^\d+$/.test(w)).join(' ').slice(0,80);
  closeSheet();if(!c0)go('#c='+c.id);
  setTimeout(()=>{entryForm(c,t,null,{amt:String(p.amt),note});toast(T('heard',{t:text}))},c0?0:80);
}
function pickCustFor(text){
  const list=D.custs.filter(c=>kindOf(c)===tab).concat(D.custs.filter(c=>kindOf(c)!==tab));
  sheet('<h2>'+vt(VW,'pickWho')+'</h2><p class="vheard">“'+esc(text)+'”</p><div class="picklist">'+list.map(c=>'<button class="cust" data-pick="'+c.id+'"><span class="av" style="background:'+avColor(c.name)+'">'+esc(initial(c.name))+'</span><span class="nm"><b>'+esc(c.name)+'</b></span></button>').join('')+'</div>'+
    '<div class="row" style="margin-top:12px"><span style="flex:1"></span><button class="btn ghost" id="pkNo">'+T('cancel')+'</button></div>',()=>{
      $('pkNo').onclick=closeSheet;
      document.querySelector('.picklist').onclick=e=>{const b=e.target.closest('[data-pick]');if(!b)return;const c=D.custs.find(x=>x.id===b.dataset.pick);closeSheet();go('#c='+c.id);setTimeout(()=>{const p=parseVoice(text);if(p.amt>0)entryForm(c,p.t,null,{amt:String(p.amt),note:p.rest.split(/\s+/).filter(w=>w&&!FILLER.has(w.toLowerCase())).join(' ').slice(0,80)});else entryForm(c,'gave')},80)};
    });
}

/* ---------- customer's own read-only hisaab link ---------- */
const b64u=bytes=>{let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
async function custLink(c){
  const es=D.ents.filter(e=>e.cid===c.id).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.at-b.at).slice(-60);
  const snap={v:1,s:D.shop.name,u:D.shop.upi||'',n:c.name,k:kindOf(c),l:D.lang,g:todayISO(),b:balance(c.id),e:es.map(e=>[e.date,e.t,e.amt,(e.note||'').slice(0,40)])};
  const raw=new TextEncoder().encode(JSON.stringify(snap));let d='j'+b64u(raw);
  if(typeof CompressionStream==='function'){try{const z=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());d='z'+b64u(z)}catch(e){}}
  return new URL('view.html#d='+d,location.href).href;
}
async function shareCustLink(c){
  const link=await custLink(c),text=T('linkMsg',{name:c.name,shop:D.shop.name,link});
  sheet('<h2>'+T('shareLink')+'</h2><p class="hint">'+T('linkHint')+'</p><textarea id="lkText" rows="4" readonly>'+esc(text)+'</textarea>'+
    '<div class="row" style="margin-top:12px"><button class="btn ghost" id="lkCopy">'+T('copyLink')+'</button><span style="flex:1"></span>'+(c.phone?'<button class="btn wa" id="lkWa">WhatsApp</button>':'<button class="btn" id="lkShare">'+T('share')+'</button>')+'</div>',()=>{
      $('lkCopy').onclick=async()=>{try{await navigator.clipboard.writeText(link);toast(T('copied'))}catch(e){$('lkText').select()}};
      if($('lkWa'))$('lkWa').onclick=()=>{window.open('https://wa.me/91'+c.phone+'?text='+encodeURIComponent(text),'_blank','noopener');closeSheet()};
      if($('lkShare'))$('lkShare').onclick=async()=>{if(navigator.share){try{await navigator.share({text})}catch(e){}}else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener')};
    });
}
function moreSheet(c){
  sheet('<h2>'+esc(c.name)+'</h2><div class="morelist"><button class="btn ghost full" id="mLink">'+T('shareLink')+'</button><button class="btn ghost full" id="mRep">'+T('repeat')+'</button><button class="btn ghost full" id="mEdit">'+T('editCust')+'</button></div>'+
    '<div class="row" style="margin-top:12px"><span style="flex:1"></span><button class="btn ghost" id="mNo">'+T('cancel')+'</button></div>',()=>{
      $('mLink').onclick=()=>shareCustLink(c);$('mRep').onclick=()=>recForm(c);$('mEdit').onclick=()=>custForm(c);$('mNo').onclick=closeSheet;
    });
}

/* ---------- galla: daily cash book ---------- */
const CATS=['catGoods','catRent','catSalary','catBill','catHome','catOther'];
let cashDay=null;
function cashBefore(day){return D.cash.filter(x=>x.date<day).reduce((a,x)=>a+(x.t==='out'?-x.amt:x.amt),0)}
function cashView(){
  cur=null;chrome(false,'cash');
  const today=todayISO();if(!cashDay||cashDay>today)cashDay=today;
  const day=cashDay,rows=D.cash.filter(x=>x.date===day).sort((a,b)=>a.at-b.at);
  const open=cashBefore(day),sales=rows.filter(x=>x.t==='in'&&!x.open).reduce((a,x)=>a+x.amt,0),exp=rows.filter(x=>x.t==='out').reduce((a,x)=>a+x.amt,0);
  const opening=open+rows.filter(x=>x.open).reduce((a,x)=>a+x.amt,0),hand=opening+sales-exp;
  const kin=new Map(D.custs.map(c=>[c.id,kindOf(c)])),khata=D.ents.filter(e=>e.date===day&&e.t==='got'&&kin.get(e.cid)==='c').reduce((a,e)=>a+e.amt,0);
  const m=day.slice(0,8),mon=D.cash.filter(x=>x.date.startsWith(m)&&!x.open);
  const mIn=mon.filter(x=>x.t==='in').reduce((a,x)=>a+x.amt,0),mOut=mon.filter(x=>x.t==='out'&&x.cat!=='catHome').reduce((a,x)=>a+x.amt,0);
  const dlabel=new Date(day+'T12:00').toLocaleDateString(LOC(),{weekday:'short',day:'numeric',month:'long'});
  const card=(t,v,cls)=>'<div class="tot '+cls+'"><small>'+t+'</small><b>'+rupees(v)+'</b></div>';
  $('app').innerHTML='<h1>'+T('cash')+'</h1><p class="hint">'+T('cashHint')+'</p>'+
    '<div class="daynav"><button class="btn ghost" id="dPrev" aria-label="Previous day">‹</button><b>'+dlabel+'</b><button class="btn ghost" id="dNext" aria-label="Next day"'+(day>=today?' disabled':'')+'>›</button></div>'+
    '<div class="hand"><small>'+T('inHand')+'</small><b class="big">'+(hand<0?'−':'')+rupees(hand)+'</b><span>'+T('opening')+' '+rupees(opening)+' + '+T('salesToday')+' '+rupees(sales)+' − '+T('expToday')+' '+rupees(exp)+'</span></div>'+
    '<div class="cashacts"><button class="btn gotb" id="cIn">+ '+T('cashIn')+'</button><button class="btn gave" id="cOut">− '+T('cashOut')+'</button></div>'+
    (rows.length?'<ul class="cashlist">'+rows.map(x=>'<li data-x="'+x.id+'" tabindex="0" role="button"><span>'+(x.open?T('opening'):x.t==='in'?T('cashIn'):T(x.cat||'catOther'))+(x.note?'<small>'+esc(x.note)+'</small>':'')+'</span><b class="'+(x.t==='in'?'adv':'due')+'">'+(x.t==='in'?'+':'−')+rupees(x.amt)+'</b></li>').join('')+'</ul>':'<p class="hint">'+T('noCash')+'</p>')+
    (D.cash.length?'':'<button class="link" id="openB">'+T('setOpening')+'</button>')+
    (khata?'<p class="hint">'+T('khataIn')+': <b>'+rupees(khata)+'</b>. '+T('khataInHint')+'</p>':'')+
    '<h2 class="rh">'+T('thisMonth')+'</h2><div class="totals">'+card(T('salesToday'),mIn,'adv')+card(T('expToday'),mOut,'due')+'</div>'+
    '<div class="totals one">'+card(T('profit'),mIn-mOut,mIn-mOut<0?'due':'adv')+'</div>'+
    '';
  const shift=n=>{const d=new Date(day+'T12:00');d.setDate(d.getDate()+n);cashDay=localISO(d);cashView()};
  $('dPrev').onclick=()=>shift(-1);$('dNext').onclick=()=>shift(1);
  $('cIn').onclick=()=>cashForm('in');$('cOut').onclick=()=>cashForm('out');
  if($('openB'))$('openB').onclick=()=>cashForm('in',null,true);
  const ul=document.querySelector('.cashlist');if(ul){const h=e=>{const li=e.target.closest('[data-x]');if(li)cashForm(null,D.cash.find(x=>x.id===li.dataset.x))};ul.onclick=h;ul.onkeydown=e=>{if(e.key==='Enter')h(e)}}
}
function cashForm(t,x,isOpen){
  t=x?x.t:t;isOpen=x?!!x.open:!!isOpen;
  const title=isOpen?T('opening'):t==='in'?T('cashIn'):T('cashOut');
  sheet('<h2>'+title+'</h2>'+(isOpen?'<p class="hint">'+T('openingHint')+'</p>':'')+
    '<label for="xAmt">'+T('amount')+'</label><div class="amtwrap"><span>₹</span><input id="xAmt" class="amtin" type="text" inputmode="decimal" autocomplete="off" value="'+(x?money(x.amt).replace(/,/g,''):'')+'"></div>'+
    (t==='out'?'<label>'+T('category')+'</label><div class="chips" id="xCat">'+CATS.map(k=>'<button type="button" data-c="'+k+'">'+T(k)+'</button>').join('')+'</div>':'')+
    (isOpen?'':'<label for="xNote">'+T('note').split('(')[0].trim()+'</label><input id="xNote" maxlength="60" value="'+esc(x?x.note||'':'')+'">')+
    '<div class="row" style="margin-top:16px">'+(x?'<button class="btn danger" id="xDel">'+T('del')+'</button>':'')+'<span style="flex:1"></span><button class="btn ghost" id="xNo">'+T('cancel')+'</button><button class="btn" id="xOk">'+T('save')+'</button></div>',()=>{
      let cat=x?x.cat||'catOther':'catOther';
      const seg=()=>{if($('xCat'))$('xCat').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===cat))};seg();
      if($('xCat'))$('xCat').onclick=e=>{const b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;seg()}};
      $('xAmt').focus();$('xNo').onclick=closeSheet;
      const ok=()=>{
        const amt=Math.round(safeCalc($('xAmt').value)*100);if(!(amt>0)||amt>1e11)return toast(T('enterAmount'));
        const note=$('xNote')?$('xNote').value.trim().slice(0,60):'';
        if(x){x.amt=amt;x.note=note;if(t==='out')x.cat=cat}
        else D.cash.push({id:uid(),date:cashDay||todayISO(),t,amt,note,at:Date.now(),...(t==='out'?{cat}:{}),...(isOpen?{open:true}:{})});
        save();closeSheet();cashView();toast(T('saved'));
      };
      $('xOk').onclick=ok;$('xAmt').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ok()}};
      if(x)$('xDel').onclick=()=>{D.cash=D.cash.filter(y=>y.id!==x.id);save();closeSheet();cashView();toast(T('deleted'),T('undo'),()=>{D.cash.push(x);save();cashView()})};
    });
}

/* ---------- Google Drive backup and two-phone sync ---------- */
// One free OAuth client (Google Cloud console, "Web application", origin https://sanyam1121.github.io) is all this needs.
const GCLIENT='';
const SYNC_NAME='hisaab-sync.json';
let SY;try{SY=JSON.parse(localStorage.getItem('hisaab-sync')||'{}')}catch(e){SY={}}
const sySave=()=>{try{localStorage.setItem('hisaab-sync',JSON.stringify({on:SY.on,fileId:SY.fileId,last:SY.last}))}catch(e){}};
let gTok=null,gExp=0,gClient=null,syncing=false,syncTimer=null;
function loadGis(){return new Promise((ok,no)=>{if(window.google&&google.accounts&&google.accounts.oauth2)return ok();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
async function getToken(interactive){
  if(gTok&&Date.now()<gExp-60000)return gTok;
  if(!interactive)return null;
  await loadGis();
  return new Promise((ok,no)=>{
    gClient=google.accounts.oauth2.initTokenClient({client_id:GCLIENT,scope:'https://www.googleapis.com/auth/drive.file',
      callback:r=>{if(r&&r.access_token){gTok=r.access_token;gExp=Date.now()+(Number(r.expires_in)||3600)*1000;ok(gTok)}else no(r)},
      error_callback:e=>no(e)});
    gClient.requestAccessToken({prompt:SY.on?'':'consent'});
  });
}
async function gfetch(url,opt){
  const r=await fetch(url,Object.assign({},opt,{headers:Object.assign({Authorization:'Bearer '+gTok},(opt||{}).headers||{})}));
  if(r.status===401){gTok=null;throw new Error('auth')}
  if(!r.ok)throw new Error('drive '+r.status);
  return r;
}
async function findFile(){
  if(SY.fileId){try{await gfetch('https://www.googleapis.com/drive/v3/files/'+SY.fileId+'?fields=id,trashed');return SY.fileId}catch(e){if(e.message==='auth')throw e;SY.fileId=null}}
  const q=encodeURIComponent("name='"+SYNC_NAME+"' and trashed=false");
  const j=await (await gfetch('https://www.googleapis.com/drive/v3/files?spaces=drive&fields=files(id,modifiedTime)&orderBy=modifiedTime desc&q='+q)).json();
  return j.files&&j.files[0]?j.files[0].id:null;
}
const LOCAL_ONLY=['lang','pin','lastBackup'];
function mergeData(a,b){
  // a = this phone, b = Drive. Newest version of each record wins; deletions win over older edits.
  const out=Object.assign({},b,a);
  out.dels=Object.assign({},b.dels||{});for(const [id,t] of Object.entries(a.dels||{}))out.dels[id]=Math.max(t,out.dels[id]||0);
  for(const k of LISTS){
    const m=new Map();
    for(const r of [...(b[k]||[]),...(a[k]||[])]){const o=m.get(r.id);if(!o||(r.u||0)>=(o.u||0))m.set(r.id,r)}
    out[k]=[...m.values()].filter(r=>!(out.dels[r.id]>=(r.u||0)));
  }
  out.billNo=Math.max(a.billNo||0,b.billNo||0);
  out.shop=a.shop||b.shop;
  if(a.shop&&b.shop&&(b.shopU||0)>(a.shopU||0)){out.shop=b.shop;out.shopU=b.shopU}
  for(const k of LOCAL_ONLY)out[k]=a[k];
  return out;
}
function syncChip(){
  const el=$('syncChip');if(!el)return;
  if(!SY.on||!GCLIENT){el.hidden=true;return}
  el.hidden=false;
  if(syncing){el.textContent=T('syncing');return}
  if(!gTok||Date.now()>=gExp-60000){el.textContent=T('syncTap');return}
  const mins=Math.floor((Date.now()-(SY.last||0))/60000);
  el.textContent=T('synced',{t:mins<1?T('justNow'):T('minsAgo',{n:mins})});
}
async function driveSync(interactive){
  if(!GCLIENT||syncing)return;
  syncing=true;syncChip();
  try{
    if(!await getToken(interactive)){syncing=false;syncChip();return}
    const id=await findFile();let remote=null;
    if(id){remote=await (await gfetch('https://www.googleapis.com/drive/v3/files/'+id+'?alt=media')).json()}
    const merged=remote&&Array.isArray(remote.custs)?mergeData(D,remote):D;
    const changed=merged!==D&&JSON.stringify(merged)!==JSON.stringify(D);
    if(changed){D=merged;fixShape();sigs=null;track(false);try{localStorage.setItem('hisaab',JSON.stringify(D))}catch(e){}}
    const up={...D};for(const k of LOCAL_ONLY)delete up[k];
    const body=JSON.stringify(up);
    if(id){await gfetch('https://www.googleapis.com/upload/drive/v3/files/'+id+'?uploadType=media',{method:'PATCH',headers:{'Content-Type':'application/json'},body});SY.fileId=id}
    else{
      const bd='hisaab'+uid(),meta=JSON.stringify({name:SYNC_NAME,mimeType:'application/json'});
      const mp='--'+bd+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+meta+'\r\n--'+bd+'\r\nContent-Type: application/json\r\n\r\n'+body+'\r\n--'+bd+'--';
      const j=await (await gfetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+bd},body:mp})).json();SY.fileId=j.id;
    }
    SY.on=true;SY.last=Date.now();sySave();
    if(changed&&$('modal').hidden)route();
  }catch(e){if(interactive)toast(T('syncFail'))}
  syncing=false;syncChip();
}
function driveSoon(){if(SY.on&&gTok){clearTimeout(syncTimer);syncTimer=setTimeout(()=>driveSync(false),6000)}}
setInterval(syncChip,60000);

/* ---------- helpers for customers and suppliers ---------- */
const kindOf=c=>c&&c.kind==='s'?'s':'c';
// balance = gave − got. For a customer, positive means they owe you. For a supplier, negative means you owe them.
function balSentence(b,k,name){
  if(!b)return T('allSettled',{name});
  if(k==='s')return b<0?T('youOweN',{name}):T('youPaidExtra',{name});
  return b>0?T('owesYou',{name}):T('paidExtra',{name});
}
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
let cur=null,sortBy='due',query='',filt='all';
function applyLang(){
  document.documentElement.lang=D.lang;document.title=T('brand')+' – khata';
  $('brand').textContent=T('brand');$('shopName').textContent=D.shop?D.shop.name:'';
  $('tbHomeL').textContent=T('tabKhata');$('tbCashL').textContent=T('tabGalla');$('tbRepL').textContent=T('reports');$('tbSetL').textContent=T('settings');if(typeof applyHide==='function')applyHide();$('backBtn').setAttribute('aria-label','Back');
}
function route(){
  applyLang();
  const m=location.hash.match(/^#c=(.+)$/);
  if(!D.shop)return setupView();
  if(location.hash==='#reports')return reportsView();
  if(location.hash==='#cash')return cashView();
  if(m&&D.custs.some(c=>c.id===m[1]))return custView(m[1]);
  homeView();
}
window.addEventListener('popstate',route);
function go(hash){if(location.hash!==hash)history.pushState(null,'',hash||location.pathname);route()}
function chrome(back,tabName){
  $('backBtn').hidden=!back;$('tabbar').hidden=!!back;$('eyeBtn').hidden=false;
  document.body.classList.toggle('withtabs',!back);
  $('tabbar').querySelectorAll('[data-tab]').forEach(b=>{const on=b.dataset.tab===tabName;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  syncChip();
}
let hideAmt=localStorage.getItem('hisaab-hide')==='1';
function applyHide(){document.body.classList.toggle('hideamt',hideAmt);$('eyeLbl').textContent=hideAmt?T('showShort'):T('hideShort');$('eyeBtn').setAttribute('aria-pressed',String(hideAmt));$('eyeBtn').setAttribute('aria-label',T('hideAmt'))}
$('eyeBtn').onclick=()=>{hideAmt=!hideAmt;localStorage.setItem('hisaab-hide',hideAmt?'1':'0');applyHide()};
applyHide();

function setupView(){
  cur=null;$('backBtn').hidden=true;$('tabbar').hidden=true;$('eyeBtn').hidden=true;document.body.classList.remove('withtabs');
  $('app').innerHTML='<h1>'+T('setupTitle')+'</h1><p class="setupwhat">'+T('setupWhat')+'</p><p class="hint">🔒 '+T('privacy')+'</p>'+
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

// what happened today in this tab: credit given (or taken) and payments received (or made)
function todayStrip(mine){
  const ids=new Set(mine.map(c=>c.id)),d=todayISO();let g=0,r=0;
  for(const e of D.ents)if(e.date===d&&ids.has(e.cid)){if(e.t==='gave')g+=e.amt;else r+=e.amt}
  const line=g||r?'<span>'+T(tab==='c'?'todayLine':'todayLineS',{g:rupees(tab==='c'?g:r),r:rupees(tab==='c'?r:g)})+'</span>':'';
  if(tab!=='c')return line?'<p class="todayln">'+line+'</p>':'';
  return '<div class="todayln">'+line+'<a class="sharesum" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(daySummary(mine,g,r))+'">📤 '+T('shareDay')+'</a></div>';
}
function daySummary(mine,g,r){
  const due=mine.map(c=>({c,b:balance(c.id)})).filter(x=>x.b>0).sort((a,b)=>b.b-a.b);
  const tot=due.reduce((a,x)=>a+x.b,0);
  return [T('sumTitle',{shop:D.shop.name,date:new Date().toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})}),'',T('sumGiven',{amt:rupees(g)}),T('sumGot',{amt:rupees(r)}),T('sumTotal',{amt:rupees(tot),n:due.length})]
    .concat(due.length?['',T('sumTop')].concat(due.slice(0,5).map(x=>'• '+x.c.name+': '+rupees(x.b))):[]).join('\n');
}
function helpHtml(short){
  if(short)return '<ol class="helpol"><li>'+T('help1')+'</li><li><span class="hb red">'+T('gave')+'</span> '+T('help2')+'</li><li><span class="hb green">'+T('got')+'</span> '+T('help3')+'</li></ol>'+
    '<p class="helpline"><b class="due">₹</b> '+T('helpRed')+' &nbsp; <b class="got">₹</b> '+T('helpGreen')+'</p>';
  return '<ol class="helpol"><li>'+T('help1')+'</li><li><span class="hb red">'+T('gave')+'</span> '+T('help2')+'</li><li><span class="hb green">'+T('got')+'</span> '+T('help3')+'</li></ol>'+
    '<h3 class="helph">'+T('helpMeans')+'</h3><ul class="helpul"><li><b class="due">₹300</b> '+T('helpRed')+'</li><li><b class="got">₹50</b> '+T('helpGreen')+'</li><li><b>₹0</b> '+T('helpZero')+'</li></ul>'+
    '<ul class="helpul plain"><li>📦 '+T('helpSup')+'</li><li>💬 '+T('helpRemind')+'</li><li>💾 '+T('helpSafe')+'</li></ul>';
}
function helpSheet(){sheet('<h2>'+T('helpTitle')+'</h2>'+helpHtml()+'<div class="row" style="margin-top:14px"><span style="flex:1"></span><button class="btn" id="helpOk">'+T('gotIt')+'</button></div>',()=>{$('helpOk').onclick=()=>{D.helpOff=1;save();closeSheet();route()}})}
function homeView(){
  cur=null;chrome(false,'home');
  const mine=D.custs.filter(c=>kindOf(c)===tab),nC=D.custs.filter(c=>kindOf(c)==='c').length,nS=D.custs.length-nC;
  let big=0,adv=0,nd=0;
  const rows=mine.map(c=>{const b=owed(balance(c.id),tab);if(b>0){big+=b;nd++}else adv-=b;return{c,b:balance(c.id),o:b,at:lastAt(c.id)||c.created,pd:tab==='c'&&b>0?pendingDays(c.id):0}});
  const today=todayISO();
  const due=tab==='c'?rows.filter(r=>r.o>0&&r.c.promise&&r.c.promise<=today).sort((a,b)=>a.c.promise<b.c.promise?-1:1):[];
  const bannerDays=D.lastBackup?Math.floor((Date.now()-D.lastBackup)/864e5):null;
  const needBackup=D.ents.length>=5&&(bannerDays===null||bannerDays>=7);
  $('app').innerHTML=(needBackup?'<div class="banner">💾 '+(bannerDays===null?T('backupNever'):T('backupDays',{d:bannerDays}))+' <button class="btn" id="bkNow">'+T('saveBackup')+'</button></div>':'')+
    '<div class="seg kinds" id="kindSeg"><button data-k="c" class="'+(tab==='c'?'on':'')+'">'+T('customers')+(nC?' <span class="n">'+nC+'</span>':'')+'</button><button data-k="s" class="'+(tab==='s'?'on':'')+'">'+T('suppliers')+(nS?' <span class="n">'+nS+'</span>':'')+'</button></div>'+
    (mine.length?'<div class="totals'+(adv?'':' one')+'"><div class="tot due"><small>'+(tab==='c'?T('custOwe'):T('youOweSup'))+'</small><b>'+rupees(big)+'</b><small>'+(tab==='c'?(nd===1?T('fromOne'):T('fromN',{n:nd})):(nd===1?T('toOne'):T('toN',{n:nd})))+'</small></div>'+(adv?'<div class="tot adv"><small>'+(tab==='c'?T('advanceHeld'):T('advPaid'))+'</small><b>'+rupees(adv)+'</b></div>':'')+'</div>':'')+
    (due.length?'<div class="duebox"><h2>📅 '+T('dueToday')+' <span class="n">'+due.length+'</span><button class="btn wa sm" id="remAll">'+T('remindAll')+'</button></h2>'+due.map(({c,o})=>'<button class="duerow" data-c="'+c.id+'"><span>'+esc(c.name)+'</span><small class="'+(c.promise<today?'late':'')+'">'+(c.promise<today?T('overdue')+' · ':'')+fmtDate(c.promise)+'</small><b class="due">'+rupees(o)+'</b></button>').join('')+'</div>':'')+
    (!D.helpOff&&mine.length&&D.ents.length<8&&tab==='c'?'<div class="helpcard"><h2>'+T('helpTitle')+'</h2>'+helpHtml(1)+'<div class="row"><button class="btn ghost" id="helpMore">'+T('moreHelp')+'</button><button class="btn" id="helpClose">'+T('gotIt')+'</button></div></div>':'')+
    (mine.length?todayStrip(mine):'')+
    (mine.length?'<div class="fchips" id="fchips">'+[['all','fAll'],['owes','fOwes']].concat(tab==='c'?[['over','fOver'],['slow','fSlow']]:[]).concat([['clear','fClear'],['adv','fAdv']]).map(([k,l])=>'<button data-f="'+k+'" aria-pressed="'+(filt===k)+'">'+T(l)+'</button>').join('')+'<button class="helpchip" id="helpChip">❓ '+T('helpBtn')+'</button></div>':'')+
    (mine.length?'<div class="tools"><input id="q" type="search" placeholder="'+esc(T('search'))+'" aria-label="'+esc(T('search'))+'" value="'+esc(query)+'"><select id="sort" aria-label="Sort"><option value="due">'+T('sortDue')+'</option><option value="recent">'+T('sortRecent')+'</option><option value="name">'+T('sortName')+'</option></select></div>':'')+
    '<div id="clist"></div><div class="homeacts">'+(D.custs.length?'<button class="btn ghost" id="homeVoice">'+T('speakEntry')+'</button>':'')+'<button class="btn" id="addC">'+(tab==='c'?T('addCustomer'):T('addSupplier'))+'</button></div>';
  const draw=()=>{
    const q=query.trim().toLowerCase();
    let list=rows.filter(r=>!q||r.c.name.toLowerCase().includes(q)||(r.c.phone||'').includes(q));
    if(filt==='owes')list=list.filter(r=>r.o>0);else if(filt==='slow')list=list.filter(r=>r.pd>=30).sort((a,b)=>b.pd-a.pd);else if(filt==='over')list=list.filter(r=>r.o>0&&r.c.promise&&r.c.promise<today);
    else if(filt==='clear')list=list.filter(r=>r.b===0);else if(filt==='adv')list=list.filter(r=>r.o<0);
    list.sort(sortBy==='name'?(a,b)=>a.c.name.localeCompare(b.c.name):sortBy==='recent'?(a,b)=>b.at-a.at:(a,b)=>b.o-a.o||b.at-a.at);
    $('clist').innerHTML=!mine.length?(tab==='c'?'<div class="guide"><h2>'+T('guideTitle')+'</h2><ol><li>'+esc(T('guide1',{btn:T('addCustomer')}))+'</li><li>'+esc(T('guide2',{btn:T('gave')}))+'</li><li>'+esc(T('guide3',{btn:T('got')}))+'</li></ol><p class="hint">'+T('guideS')+'</p></div>':'<p class="empty">'+T('noSuppliers')+'</p>'):!list.length?'<p class="empty">'+T('noMatch')+'</p>':
      list.map(({c,b,at,pd})=>{const [cls,lbl]=balLabelK(b,tab);return '<button class="cust" data-c="'+c.id+'"><span class="av" style="background:'+avColor(c.name)+'">'+esc(initial(c.name))+'</span><span class="nm"><b>'+esc(c.name)+'</b><small>'+fmtDate(localISO(new Date(at)))+(c.promise&&tab==='c'&&owed(b,'c')>0?' · 📅 '+fmtDate(c.promise):'')+(pd>=15?' · <span class="pend'+(pd>=60?' old':pd>=30?' mid':'')+'">⏳ '+T('pendDays',{n:pd})+'</span>':'')+'</small></span><span class="amt '+cls+'"><b>'+(b?rupees(b):'₹0')+'</b><small>'+(c.limit&&tab==='c'&&b>c.limit?'⚠ '+T('overLimit'):lbl)+'</small></span></button>'}).join('');
  };
  draw();
  if($('q')){$('q').oninput=()=>{query=$('q').value;draw()};$('sort').value=sortBy;$('sort').onchange=()=>{sortBy=$('sort').value;draw()}}
  $('kindSeg').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;tab=b.dataset.k;D.tab=tab;save();query='';filt='all';homeView()};
  if($('helpClose'))$('helpClose').onclick=()=>{D.helpOff=1;save();homeView()};
  if($('helpMore'))$('helpMore').onclick=helpSheet;
  if($('fchips'))$('fchips').onclick=e=>{if(e.target.closest('#helpChip'))return helpSheet();const b=e.target.closest('[data-f]');if(!b)return;filt=b.dataset.f;$('fchips').querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
  $('app').querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>go('#c='+b.dataset.c)));
  $('clist').onclick=e=>{const b=e.target.closest('[data-c]');if(b)go('#c='+b.dataset.c)};
  $('addC').onclick=()=>custForm(null,tab);if($('homeVoice'))$('homeVoice').onclick=()=>voiceEntry(null);
  if($('bkNow'))$('bkNow').onclick=saveBackup;
  if($('remAll'))$('remAll').onclick=()=>remindAll(due.map(r=>r.c));
}

function custForm(c,kind){
  const k=c?kindOf(c):kind||'c';
  const canPick='contacts' in navigator&&navigator.contacts&&'select' in navigator.contacts;
  sheet('<h2>'+(c?T('editCust'):k==='s'?T('newSupplier'):T('newCustomer'))+'</h2>'+
    (canPick&&!c?'<button class="btn ghost full" id="pickC">📇 '+T('pickContact')+'</button>':'')+
    '<label for="cName">'+T('name')+'</label><input id="cName" maxlength="40" autocomplete="off" value="'+esc(c?c.name:'')+'">'+
    '<label for="cPhone">'+T('phone')+'</label><input id="cPhone" type="tel" inputmode="tel" maxlength="16" autocomplete="off" value="'+esc(c?c.phone||'':'')+'">'+
    (k==='c'?'<label for="cLim">'+T('limit')+'</label><div class="amtwrap sm"><span>₹</span><input id="cLim" type="text" inputmode="decimal" autocomplete="off" value="'+(c&&c.limit?plain(c.limit).replace(/,/g,''):'')+'"></div>':'')+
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
        const lim=$('cLim')&&$('cLim').value.trim()?Math.round(safeCalc($('cLim').value)*100):0;
        if(c){c.name=name;c.phone=phone;if(lim>0)c.limit=lim;else delete c.limit;save();closeSheet();route()}
        else{const n={id:uid(),name,phone,kind:k,created:Date.now()};if(lim>0)n.limit=lim;D.custs.push(n);save();closeSheet();go('#c='+n.id)}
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
  const b=balance(id),[cls]=balLabelK(b,k),ents=entsOf(id),today=todayISO();
  let run=0;
  const rows=ents.map(e=>{run+=e.t==='gave'?e.amt:-e.amt;return{e,run}}).reverse();
  const promise=k==='c'&&owed(b,'c')>0?(c.promise?'<div class="promise'+(c.promise<today?' late':'')+'">📅 '+T('payBy')+': <b>'+fmtDate(c.promise)+'</b>'+(c.promise<today?' · '+T('overdue'):'')+' <button class="link" id="prSet">'+T('change')+'</button><button class="link" id="prClr">'+T('clear')+'</button></div>':'<button class="link" id="prSet">📅 '+T('setPayBy')+'</button>'):'';
  $('app').innerHTML='<div class="bal"><div class="row" style="align-items:flex-start"><span class="av" style="background:'+avColor(c.name)+'">'+esc(initial(c.name))+'</span><div style="flex:1;min-width:0"><h1 style="margin:0">'+esc(c.name)+'</h1><span class="ph">'+(k==='s'?T('suppliers').replace(/s$/,'')+' · ':'')+(c.phone?esc(c.phone.replace(/(\d{5})(\d{5})/,'$1 $2')):'')+'</span></div></div>'+
    '<div class="say '+cls+'">'+esc(balSentence(b,k,c.name))+'</div><div class="big '+cls+'">'+(b?rupees(b):'₹0')+'</div><div class="lbl '+cls+'">'+(c.limit?' <span class="lim'+(b>c.limit?' over':'')+'">· '+T('limitShort')+' '+rupees(c.limit)+(b>c.limit?' ⚠':'')+'</span>':'')+'</div>'+(k==='c'&&b>0&&pendingDays(c.id)>=7?'<div class="pendline">⏳ '+T('pendSince',{n:pendingDays(c.id)})+'</div>':'')+promise+recCard(c)+
    '<div class="acts">'+(k==='c'?'<button class="btn wa" id="remind">💬 '+T('remind')+'</button>':'')+'<button class="btn ghost" id="stmt">📄 '+T('statement')+'</button>'+(c.phone?'<a class="btn ghost" href="tel:+91'+esc(c.phone)+'">📞 '+T('call')+'</a>':'')+'<button class="btn ghost" id="billB">'+T('makeBill')+'</button><button class="btn ghost" id="voiceB">'+T('voice')+'</button><button class="btn ghost" id="moreB">'+T('more')+'</button></div></div>'+
    (ents.length?'<p class="hint tiny">'+T('tapToEdit')+'</p><table class="ledger"><thead><tr><th>'+T('entryCol')+'</th><th>'+T('youGaveCol')+'</th><th>'+T('youGotCol')+'</th></tr></thead><tbody>'+
      rows.map(({e,run})=>'<tr data-e="'+e.id+'"><td><span class="note">'+(e.note?esc(e.note):'<i class="dim">'+(k==='s'?(e.t==='got'?T('gotGoods'):T('paidThem')):(e.t==='gave'?T('gave'):T('got')))+'</i>')+(e.ph&&e.ph.length?' <span class="cam" title="'+esc(T('billPhoto'))+'">📷</span>':'')+'</span><span class="dt">'+fmtDate(e.date)+'</span><span class="run">'+T('afterThis',{amt:(owed(run,k)<0?'−':'')+rupees(run)})+'</span></td><td class="'+(k==='c'?'due':'got')+'">'+(e.t==='gave'?rupees(e.amt):'')+'</td><td class="'+(k==='c'?'got':'due')+'">'+(e.t==='got'?rupees(e.amt):'')+'</td></tr>').join('')+'</tbody></table>'
      :'<p class="empty">'+T('noEntries')+'</p>')+
    (k==='c'?'<div class="bottom"><button class="btn gave" id="gaveB">'+T('gave')+'<small>'+T('gaveSub')+'</small></button><button class="btn gotb" id="gotB">'+T('got')+'<small>'+T('gotSub')+'</small></button></div>'
           :'<div class="bottom"><button class="btn gave" id="gotB">'+T('gotGoods')+'<small>'+T('gotGoodsSub')+'</small></button><button class="btn gotb" id="gaveB">'+T('paidThem')+'<small>'+T('paidThemSub')+'</small></button></div>');
  $('gaveB').onclick=()=>entryForm(c,'gave');$('gotB').onclick=()=>entryForm(c,'got');
  $('moreB').onclick=()=>moreSheet(c);$('stmt').onclick=()=>statement(c);
  if($('remind'))$('remind').onclick=()=>remind(c);
  $('billB').onclick=()=>billForm(c);$('voiceB').onclick=()=>voiceEntry(c);
  $('app').querySelectorAll('[data-rskip]').forEach(b=>b.onclick=()=>{
    const r=D.recs.find(x=>x.id===b.dataset.rskip),today=todayISO();r.skips=r.skips||[];
    if(r.skips.includes(today)){r.skips=r.skips.filter(x=>x!==today);if(r.last===today)r.last=localISO(new Date(Date.now()-864e5));save();runRecs();toast(T('saved'))}
    else{r.skips.push(today);r.skips=r.skips.slice(-120);D.ents=D.ents.filter(e=>!(e.rid===r.id&&e.date===today));save();toast(T('skipped'))}
    route();
  });
  $('app').querySelectorAll('[data-redit]').forEach(b=>b.onclick=()=>recForm(c,D.recs.find(x=>x.id===b.dataset.redit)));
  $('app').querySelectorAll('[data-rstop]').forEach(b=>b.onclick=()=>{if(confirm(T('stopRepeat'))){D.recs.find(x=>x.id===b.dataset.rstop).stopped=true;save();route()}});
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
$('homeTab').onclick=()=>go('');
$('cashBtn').onclick=()=>{cashDay=todayISO();go('#cash')};
$('syncChip').onclick=()=>driveSync(true);

function entryForm(c,t,ent,pre){
  const k=kindOf(c),type=ent?ent.t:t;pre=pre||{};
  const label=tt=>k==='s'?(tt==='got'?T('gotGoods'):T('paidThem')):(tt==='gave'?T('gave'):T('got'));
  // red = the debt grows, green = it shrinks, for both kinds
  const tone=tt=>(k==='c')===(tt==='gave')?'gave':'gotb';
  sheet('<h2>'+(ent?T('editEntry'):label(type))+' · '+esc(c.name)+'</h2>'+
    (ent?'<div class="seg" id="tSeg"><button data-t="'+(k==='s'?'got':'gave')+'">'+label(k==='s'?'got':'gave')+'</button><button data-t="'+(k==='s'?'gave':'got')+'">'+label(k==='s'?'gave':'got')+'</button></div>':'')+
    '<label for="eAmt">'+T('amount')+'</label><div class="amtwrap"><span>₹</span><input id="eAmt" class="amtin" type="text" inputmode="decimal" autocomplete="off" value="'+(ent?plain(ent.amt).replace(/,/g,''):pre.amt||'')+'"></div>'+
    '<div class="ops" role="group" aria-label="Calculator"><button type="button" data-op="+">+</button><button type="button" data-op="−">−</button><button type="button" data-op="×">×</button><button type="button" data-op="÷">÷</button><button type="button" data-op="back" aria-label="Delete last character">⌫</button><button type="button" data-op="clear" class="clr" aria-label="'+esc(T('clearAmt'))+'">C</button></div>'+
    '<div class="quick" id="quickAmt" role="group" aria-label="'+esc(T('quickAmt'))+'">'+[50,100,500,1000].map(v=>'<button type="button" data-q="'+v+'">+₹'+v.toLocaleString('en-IN')+'</button>').join('')+'</div>'+
    (()=>{const o=owed(balance(c.id),k),pays=k==='c'?type==='got':type==='gave';return !ent&&pays&&o>0?'<button type="button" class="fullamt" id="fullAmt" data-v="'+plain(o).replace(/,/g,'')+'">✓ '+T('fullAmt',{amt:rupees(o)})+'</button>':''})()+
    '<p class="calc" id="calcOut">'+T('calcHint')+'</p><p class="after" id="afterOut"></p>'+
    '<label for="eNote">'+T('note').split('(')[0].trim()+'</label><input id="eNote" maxlength="80" placeholder="'+esc(T('note'))+'" value="'+esc(ent?ent.note:pre.note||'')+'">'+itemChips()+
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
      const seg=()=>{if($('tSeg'))$('tSeg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===tt));$('eSave').className='btn '+tone(tt);try{afterLine()}catch(e){}};seg();
      if($('tSeg'))$('tSeg').onclick=e=>{const b=e.target.closest('[data-t]');if(b){tt=b.dataset.t;seg()}};
      const amt=$('eAmt'),out=$('calcOut');
      const afterLine=()=>{
        const v=amt.value.trim().replace(/[+\-−×x*÷/]$/i,''),r=v?safeCalc(v):0,p=isFinite(r)&&r>0?Math.round(r*100):0,el=$('afterOut');
        if(!p){el.textContent='';el.className='after';return}
        let b=balance(c.id);if(ent)b-=ent.t==='gave'?ent.amt:-ent.amt;b+=tt==='gave'?p:-p;
        const o=owed(b,k),name=c.name,amtS=rupees(Math.abs(b));
        el.textContent=!b?T('willSettle',{name}):k==='s'?(o>0?T('willOweS',{name,amt:amtS}):T('willAdvS',{name,amt:amtS})):(o>0?T('willOwe',{name,amt:amtS}):T('willAdv',{name,amt:amtS}));
        el.className='after '+(!b?'zero':o>0?'due':'got');
      };
      const OPS=/[+\-−×x*÷/]$/i;
      let minusUntil=0;
      const preview=()=>{
        if(/^\s*[-−]/.test(amt.value)){amt.value=amt.value.replace(/^\s*[-−]+/,'');minusUntil=Date.now()+5000}
        const v=amt.value.trim();out.className='calc';
        if(Date.now()<minusUntil&&!/[+\-−×x*÷/]/i.test(v)){out.textContent=T(tt==='got'?'noMinusGot':'noMinusGave');out.className='calc warn';afterLine();return}
        if(!v){out.textContent=T('calcHint');afterLine();return}
        if(/[+\-−×x*÷/]/i.test(v.replace(/^-/,''))){
          if(OPS.test(v)){const r=safeCalc(v.slice(0,-1));out.innerHTML=(isFinite(r)&&r>0?'= <b>'+rupees(Math.round(r*100))+'</b> · ':'')+T('calcMore')}
          else{const r=safeCalc(v);if(isFinite(r)&&r>0)out.innerHTML='= <b>'+rupees(Math.round(r*100))+'</b>';else{out.textContent=T('calcBad');out.className='calc bad'}}
        }else out.textContent=T('calcHint');
        afterLine();
      };
      if($('fullAmt'))$('fullAmt').onclick=()=>{amt.value=$('fullAmt').dataset.v;preview()};
      $('quickAmt').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const v=amt.value.trim();amt.value=!v?b.dataset.q:OPS.test(v)?v+b.dataset.q:v+'+'+b.dataset.q;preview()};
      amt.oninput=preview;
      $('app').ownerDocument.querySelector('.ops').onclick=e=>{
        const b=e.target.closest('[data-op]');if(!b)return;
        const op=b.dataset.op,v=amt.value.trim();
        if(op==='back')amt.value=v.slice(0,-1);
        else if(op==='clear')amt.value='';
        else if(!v){}                                      // a sum can't start with a sign
        else amt.value=OPS.test(v)?v.slice(0,-1)+op:v+op; // pressing a second sign replaces the first
        preview();amt.focus();
      };
      if($('chips'))$('chips').onclick=e=>{
        const b=e.target.closest('[data-it]');if(!b)return;const it=D.items.find(x=>x.id===b.dataset.it);if(!it)return;
        const p=plain(it.price).replace(/,/g,'');amt.value=amt.value.trim()?amt.value.trim()+'+'+p:p;
        const n=$('eNote');n.value=(n.value.trim()?n.value.trim()+', ':'')+it.name;n.value=n.value.slice(0,80);preview();
      };
      preview();amt.focus();
      $('eCancel').onclick=closeSheet;
      const submit=()=>{
        const v=safeCalc(amt.value),paise=Math.round(v*100);
        if(!amt.value.trim())return toast(T('enterAmount'));
        if(!(paise>0)||paise>1e11)return toast(T('badAmount'));
        if(k==='c'&&c.limit&&tt==='gave'){
          const after=balance(c.id)-(ent?(ent.t==='gave'?ent.amt:-ent.amt):0)+paise;
          if(after>c.limit&&!confirm(T('overLimitQ',{name:c.name,amt:rupees(after),lim:rupees(c.limit)})))return;
        }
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
function remindAll(list){
  const q=list.filter(c=>c.phone&&balance(c.id)>0);
  if(!q.length)return toast(T('noPhonesDue'));
  let i=0;
  const step=()=>{
    if(i>=q.length){closeSheet();toast(T('allSent'));return}
    const c=q[i],b=balance(c.id);
    const pay=D.shop.upi&&okUpi(D.shop.upi)?T('msgPay',{link:payLink(c,b)}):'';
    sheet('<h2>'+esc(c.name)+' · <span class="due">'+rupees(b)+'</span></h2><p class="hint">'+T('nOfM',{n:i+1,m:q.length})+'</p><textarea id="raText" rows="6" maxlength="1000">'+esc(T('msg',{name:c.name,amt:plain(b),shop:D.shop.name,pay}))+'</textarea>'+
      '<div class="row" style="margin-top:12px"><button class="btn wa" id="raGo">'+T('sendNext')+'</button><button class="btn ghost" id="raSkip">'+T('skip')+'</button><span style="flex:1"></span><button class="btn ghost" id="raStop">'+T('stop')+'</button></div>',()=>{
        $('raGo').onclick=()=>{window.open('https://wa.me/91'+c.phone+'?text='+encodeURIComponent($('raText').value),'_blank','noopener');i++;step()};
        $('raSkip').onclick=()=>{i++;step()};$('raStop').onclick=closeSheet;
      });
  };
  step();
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
  cur=null;chrome(false,'rep');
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
    (()=>{const b=[0,0,0];for(const c of D.custs)if(kindOf(c)==='c')for(const x of unpaidParts(c.id)){const d=daysSince(x.date);b[d<30?0:d<=60?1:2]+=x.amt}
      const tot=b[0]+b[1]+b[2];if(!tot)return '';
      return '<div class="panel"><h2>'+T('rAge')+'</h2><p class="hint">'+T('rAgeHint')+'</p><div class="agebar">'+b.map((v,i)=>v?'<i class="a'+i+'" style="width:'+(v/tot*100)+'%"></i>':'').join('')+'</div>'+
        '<ul class="agelist">'+b.map((v,i)=>'<li><i class="a'+i+'"></i><span>'+T('age'+(i+1))+'</span><b>'+rupees(v)+'</b></li>').join('')+'</ul></div>'})()+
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
  sheet('<h2>'+T('settings')+'</h2><button class="btn ghost full" id="setHelp">❓ '+T('helpTitle')+'</button><label>'+T('language')+'</label><div class="seg" id="lSeg">'+LANGS.map(([k,n])=>'<button data-l="'+k+'" class="'+(D.lang===k?'on':'')+'">'+n+'</button>').join('')+'</div>'+
    '<h2 style="margin-top:20px">'+T('shopInfo')+'</h2><label for="stName">'+T('shopName')+'</label><input id="stName" maxlength="50" value="'+esc(D.shop.name)+'"><label for="stUpi">'+T('upi')+'</label><input id="stUpi" maxlength="80" autocapitalize="off" spellcheck="false" inputmode="email" value="'+esc(D.shop.upi||'')+'"><p class="hint">'+T('upiHint')+'</p><label for="stGst">'+T('gstin')+'</label><input id="stGst" maxlength="15" autocapitalize="characters" spellcheck="false" value="'+esc(D.shop.gstin||'')+'">'+
    '<h2 style="margin-top:20px">'+T('backup')+'</h2><p class="hint">'+T('backupHint')+'</p><div class="row"><button class="btn" id="bk">'+T('saveBackup')+'</button><button class="btn ghost" id="rs">'+T('restore')+'</button><input type="file" id="rsFile" accept=".json,application/json" hidden></div>'+
    '<h2 style="margin-top:20px">'+T('drive')+'</h2><p class="hint">'+T('driveHint')+'</p>'+(GCLIENT?(SY.on?'<div class="row"><button class="btn" id="drNow">'+T('driveNow')+'</button><button class="btn ghost" id="drOff">'+T('driveOff')+'</button></div>':'<button class="btn" id="drOn">'+T('driveOn')+'</button>'):'<p class="hint"><i>'+T('driveSetup')+'</i></p>')+
    '<h2 style="margin-top:20px">'+T('tools')+'</h2><div class="row"><button class="btn ghost" id="qrB">🔳 '+T('shopQr')+'</button><button class="btn ghost" id="xlB">⬇ '+T('exportX')+'</button><button class="btn ghost" id="itB">🏷 '+T('items')+'</button></div>'+
    '<h2 style="margin-top:20px">'+T('pin')+'</h2><p class="hint">'+T('pinHint')+'</p><button class="btn ghost" id="pinB">'+(D.pin?T('removePin'):T('setPin'))+'</button>'+
    '<div class="row" style="margin-top:22px"><button class="btn danger" id="wipe">'+T('wipe')+'</button><span style="flex:1"></span><button class="btn" id="stOk">'+T('save')+'</button></div>',()=>{
      $('setHelp').onclick=()=>{closeSheet();helpSheet()};
      $('lSeg').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;D.lang=b.dataset.l;save();closeSheet();route();$('setBtn').click()};
      $('stOk').onclick=()=>{
        const n=$('stName').value.trim(),u=$('stUpi').value.trim();
        if(!n)return toast(T('needName'));if(u&&!okUpi(u))return toast(T('badUpi'));
        D.shop={name:n.slice(0,50),upi:u};D.shopU=Date.now();const g=$('stGst').value.trim().toUpperCase().replace(/\s/g,'');if(g)D.shop.gstin=g.slice(0,15);save();closeSheet();route();toast(T('saved'));
      };
      $('bk').onclick=saveBackup;
      if($('drOn'))$('drOn').onclick=()=>{closeSheet();driveSync(true)};
      if($('drNow'))$('drNow').onclick=()=>{closeSheet();driveSync(true)};
      if($('drOff'))$('drOff').onclick=()=>{SY={};sySave();gTok=null;try{google.accounts.oauth2.revoke&&gTok&&google.accounts.oauth2.revoke(gTok)}catch(e){}closeSheet();syncChip()};
      $('qrB').onclick=()=>{closeSheet();shopQr()};$('itB').onclick=()=>{closeSheet();itemsSheet()};$('xlB').onclick=exportCsv;
      $('rs').onclick=()=>$('rsFile').click();
      $('rsFile').onchange=async()=>{
        const f=$('rsFile').files[0];if(!f)return;
        try{const d=JSON.parse(await f.text());if(!Array.isArray(d.custs)||!Array.isArray(d.ents))throw 0;
          if(!confirm(T('restoreQ',{n:d.custs.length})))return;
          const photos=d.photos||{};delete d.photos;
          for(const [id,data] of Object.entries(photos)){try{await photoPut(id,await dataToBlob(data))}catch(e){}}
          D=Object.assign({},DEF,d);fixShape();sigs=null;track(false);save();closeSheet();go('');toast(T('restored'));gcPhotos();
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

runRecs();route();if(SY.on)setTimeout(()=>driveSync(false),1500);lockNow();setTimeout(gcPhotos,20000);
// the shop may stay open past midnight: add the new day's repeat charges then
let dayNow=todayISO();setInterval(()=>{if(todayISO()!==dayNow){dayNow=todayISO();if(runRecs())route()}},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&runRecs())route()});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
