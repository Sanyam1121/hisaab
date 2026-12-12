/* Hisaab: a khata (credit book) for shops. Stored only on this phone. Amounts are kept in paise to avoid rounding errors. */
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastT;function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>t.style.display='none',2400)}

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
last10:['(last 10 entries)','(आखिरी 10 एंट्री)','(ਆਖਰੀ 10 ਐਂਟਰੀਆਂ)']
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

/* ---------- views ---------- */
let cur=null,sortBy='due',query='';
function applyLang(){
  document.documentElement.lang=D.lang;document.title=T('brand')+' – khata';
  $('brand').textContent=T('brand');$('shopName').textContent=D.shop?D.shop.name:'';
  $('setBtn').setAttribute('aria-label',T('settings'));$('backBtn').setAttribute('aria-label','Back');
}
function route(){
  applyLang();
  const m=location.hash.match(/^#c=(.+)$/);
  if(!D.shop)return setupView();
  if(m&&D.custs.some(c=>c.id===m[1]))return custView(m[1]);
  homeView();
}
window.addEventListener('popstate',route);
function go(hash){if(location.hash!==hash)history.pushState(null,'',hash||location.pathname);route()}

function setupView(){
  cur=null;$('backBtn').hidden=true;$('setBtn').hidden=true;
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
  cur=null;$('backBtn').hidden=true;$('setBtn').hidden=false;
  let due=0,adv=0,nd=0;
  const rows=D.custs.map(c=>{const b=balance(c.id);if(b>0){due+=b;nd++}else adv-=b;return{c,b,at:lastAt(c.id)||c.created}});
  const bannerDays=D.lastBackup?Math.floor((Date.now()-D.lastBackup)/864e5):null;
  const needBackup=D.ents.length>=5&&(bannerDays===null||bannerDays>=7);
  $('app').innerHTML=(needBackup?'<div class="banner">💾 '+(bannerDays===null?T('backupNever'):T('backupDays',{d:bannerDays}))+' <button class="btn" id="bkNow">'+T('saveBackup')+'</button></div>':'')+
    '<div class="totals"><div class="tot due"><small>'+T('toCollect')+'</small><b>'+rupees(due)+'</b><small>'+(nd===1?T('fromOne'):T('fromN',{n:nd}))+'</small></div><div class="tot adv"><small>'+T('advanceHeld')+'</small><b>'+rupees(adv)+'</b></div></div>'+
    (D.custs.length?'<div class="tools"><input id="q" type="search" placeholder="'+esc(T('search'))+'" aria-label="'+esc(T('search'))+'" value="'+esc(query)+'"><select id="sort" aria-label="Sort"><option value="due">'+T('sortDue')+'</option><option value="recent">'+T('sortRecent')+'</option><option value="name">'+T('sortName')+'</option></select></div>':'')+
    '<div id="clist"></div><button class="btn fab" id="addC">'+T('addCustomer')+'</button>';
  const draw=()=>{
    const q=query.trim().toLowerCase();
    let list=rows.filter(r=>!q||r.c.name.toLowerCase().includes(q)||(r.c.phone||'').includes(q));
    list.sort(sortBy==='name'?(a,b)=>a.c.name.localeCompare(b.c.name):sortBy==='recent'?(a,b)=>b.at-a.at:(a,b)=>b.b-a.b||b.at-a.at);
    $('clist').innerHTML=!D.custs.length?'<p class="empty">'+T('noCustomers')+'</p>':!list.length?'<p class="empty">'+T('noMatch')+'</p>':
      list.map(({c,b,at})=>{const [cls,lbl]=balLabel(b);return '<button class="cust" data-c="'+c.id+'"><span class="av" style="background:'+avColor(c.name)+'">'+esc(initial(c.name))+'</span><span class="nm"><b>'+esc(c.name)+'</b><small>'+fmtDate(localISO(new Date(at)))+'</small></span><span class="amt '+cls+'"><b>'+(b?rupees(b):'₹0')+'</b><small>'+lbl+'</small></span></button>'}).join('');
  };
  draw();
  if($('q')){$('q').oninput=()=>{query=$('q').value;draw()};$('sort').value=sortBy;$('sort').onchange=()=>{sortBy=$('sort').value;draw()}}
  $('clist').onclick=e=>{const b=e.target.closest('[data-c]');if(b)go('#c='+b.dataset.c)};
  $('addC').onclick=()=>custForm();
  if($('bkNow'))$('bkNow').onclick=saveBackup;
}

function custForm(c){
  sheet('<h2>'+(c?T('editCust'):T('newCustomer'))+'</h2><label for="cName">'+T('name')+'</label><input id="cName" maxlength="40" autocomplete="off" value="'+esc(c?c.name:'')+'">'+
    '<label for="cPhone">'+T('phone')+'</label><input id="cPhone" type="tel" inputmode="tel" maxlength="16" autocomplete="off" value="'+esc(c?c.phone||'':'')+'">'+
    '<div class="row" style="margin-top:16px">'+(c?'<button class="btn danger" id="cDel">'+T('delCust')+'</button>':'')+'<span style="flex:1"></span><button class="btn ghost" id="cCancel">'+T('cancel')+'</button><button class="btn" id="cSave">'+T('save')+'</button></div>',()=>{
      $('cCancel').onclick=closeSheet;
      $('cSave').onclick=()=>{
        const name=$('cName').value.trim().slice(0,40),phone=cleanPhone($('cPhone').value);
        if(!name)return toast(T('needName'));
        if($('cPhone').value.trim()&&phone.length!==10)return toast(T('badPhone'));
        if(D.custs.some(x=>x.name.toLowerCase()===name.toLowerCase()&&(!c||x.id!==c.id)))return toast(T('dupName'));
        if(c){c.name=name;c.phone=phone;save();closeSheet();route()}
        else{const n={id:uid(),name,phone,created:Date.now()};D.custs.push(n);save();closeSheet();go('#c='+n.id)}
      };
      if(c)$('cDel').onclick=()=>{if(confirm(T('delCustQ',{name:c.name}))){D.custs=D.custs.filter(x=>x.id!==c.id);D.ents=D.ents.filter(e=>e.cid!==c.id);save();closeSheet();toast(T('deleted'));go('')}};
    });
}

function custView(id){
  const c=D.custs.find(x=>x.id===id);cur=c;$('backBtn').hidden=false;$('setBtn').hidden=false;
  const b=balance(id),[cls,lbl]=balLabel(b),ents=entsOf(id);
  let run=0;
  const rows=ents.map(e=>{run+=e.t==='gave'?e.amt:-e.amt;return{e,run}}).reverse();
  $('app').innerHTML='<div class="bal"><div class="row" style="align-items:flex-start"><span class="av" style="background:'+avColor(c.name)+'">'+esc(initial(c.name))+'</span><div style="flex:1;min-width:0"><h1 style="margin:0">'+esc(c.name)+'</h1><span class="ph">'+(c.phone?esc(c.phone.replace(/(\d{5})(\d{5})/,'$1 $2')):'')+'</span></div></div>'+
    '<div class="big '+cls+'">'+(b?rupees(b):'₹0')+'</div><div class="lbl '+cls+'">'+lbl+'</div>'+
    '<div class="acts"><button class="btn wa" id="remind">'+T('remind')+'</button><button class="btn ghost" id="stmt">'+T('statement')+'</button>'+(c.phone?'<a class="btn ghost" href="tel:+91'+esc(c.phone)+'">'+T('call')+'</a>':'')+'<button class="btn ghost" id="editC">'+T('editCust')+'</button></div></div>'+
    (ents.length?'<table class="ledger"><thead><tr><th>'+T('entryCol')+'</th><th>'+T('gaveCol')+'</th><th>'+T('gotCol')+'</th></tr></thead><tbody>'+
      rows.map(({e,run})=>'<tr data-e="'+e.id+'"><td><span class="note">'+(e.note?esc(e.note):'—')+'</span><span class="dt">'+fmtDate(e.date)+'</span></td><td class="due">'+(e.t==='gave'?rupees(e.amt):'')+'</td><td class="got">'+(e.t==='got'?rupees(e.amt):'')+'<span class="run" style="display:block">'+T('balCol')+' '+(run<0?'−':'')+rupees(run)+'</span></td></tr>').join('')+'</tbody></table>'
      :'<p class="empty">'+T('noEntries')+'</p>')+
    '<div class="bottom"><button class="btn gave" id="gaveB">'+T('gave')+'</button><button class="btn gotb" id="gotB">'+T('got')+'</button></div>';
  $('gaveB').onclick=()=>entryForm(c,'gave');$('gotB').onclick=()=>entryForm(c,'got');
  $('editC').onclick=()=>custForm(c);$('remind').onclick=()=>remind(c);$('stmt').onclick=()=>statement(c);
  const tb=document.querySelector('.ledger tbody');if(tb)tb.onclick=e=>{const tr=e.target.closest('[data-e]');if(tr)entryForm(c,null,D.ents.find(x=>x.id===tr.dataset.e))};
}
$('backBtn').onclick=()=>{if(history.length>1&&location.hash)history.back();else go('')};

function entryForm(c,t,ent){
  const type=ent?ent.t:t;
  sheet('<h2>'+(ent?T('editEntry'):T(type))+' · '+esc(c.name)+'</h2>'+
    (ent?'<div class="seg" id="tSeg"><button data-t="gave">'+T('gave')+'</button><button data-t="got">'+T('got')+'</button></div>':'')+
    '<label for="eAmt">'+T('amount')+'</label><div class="amtwrap"><span>₹</span><input id="eAmt" class="amtin" type="text" inputmode="decimal" autocomplete="off" value="'+(ent?plain(ent.amt).replace(/,/g,''):'')+'"></div>'+
    '<label for="eNote">'+T('note').split('(')[0].trim()+'</label><input id="eNote" maxlength="80" placeholder="'+esc(T('note'))+'" value="'+esc(ent?ent.note:'')+'">'+
    '<label for="eDate">'+T('date')+'</label><input id="eDate" type="date" max="'+todayISO()+'" value="'+(ent?ent.date:todayISO())+'">'+
    '<div class="row" style="margin-top:16px">'+(ent?'<button class="btn danger" id="eDel">'+T('del')+'</button>':'')+'<span style="flex:1"></span><button class="btn ghost" id="eCancel">'+T('cancel')+'</button><button class="btn '+(type==='gave'?'gave':'gotb')+'" id="eSave">'+T('save')+'</button></div>',()=>{
      let tt=type;
      const seg=()=>{if($('tSeg'))$('tSeg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===tt));$('eSave').className='btn '+(tt==='gave'?'gave':'gotb')};seg();
      if($('tSeg'))$('tSeg').onclick=e=>{const b=e.target.closest('[data-t]');if(b){tt=b.dataset.t;seg()}};
      $('eAmt').focus();
      $('eCancel').onclick=closeSheet;
      const submit=()=>{
        const amt=toPaise($('eAmt').value);if(!(amt>0)||amt>1e11)return toast(T('enterAmount'));
        const date=$('eDate').value||todayISO(),note=$('eNote').value.trim().slice(0,80);
        if(ent)Object.assign(ent,{t:tt,amt,date,note});else D.ents.push({id:uid(),cid:c.id,t:tt,amt,note,date,at:Date.now()});
        save();closeSheet();toast(T('saved'));route();
      };
      $('eSave').onclick=submit;
      $('eAmt').onkeydown=$('eNote').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit()}};
      if(ent)$('eDel').onclick=()=>{if(confirm(T('delEntryQ'))){D.ents=D.ents.filter(x=>x.id!==ent.id);save();closeSheet();toast(T('deleted'));route()}};
    });
}

/* WhatsApp reminder with a UPI payment page link */
function payLink(c,amt){
  const p=new URLSearchParams({pa:D.shop.upi,pn:D.shop.name,am:(amt/100).toFixed(2),tn:(D.shop.name+' – '+c.name).slice(0,60),l:D.lang});
  return new URL('pay.html',location.href).href.split('#')[0]+'#'+p.toString();
}
function remind(c){
  const b=balance(c.id);
  if(b<=0)return toast(T('nothingDue',{name:c.name}));
  if(!c.phone){toast(T('noPhone'));return custForm(c)}
  const pay=D.shop.upi&&okUpi(D.shop.upi)?T('msgPay',{link:payLink(c,b)}):'';
  const text=T('msg',{name:c.name,amt:plain(b),shop:D.shop.name,pay});
  if(!pay)toast(T('noUpiYet'));
  window.open('https://wa.me/91'+c.phone+'?text='+encodeURIComponent(text),'_blank','noopener');
}
function statement(c){
  const ents=entsOf(c.id),b=balance(c.id);let run=0;
  const tbl='<table class="ledger"><thead><tr><th>'+T('date')+'</th><th>'+T('gaveCol')+'</th><th>'+T('gotCol')+'</th><th>'+T('balCol')+'</th></tr></thead><tbody>'+
    ents.map(e=>{run+=e.t==='gave'?e.amt:-e.amt;return '<tr><td>'+fmtDate(e.date)+(e.note?'<span class="dt">'+esc(e.note)+'</span>':'')+'</td><td class="due">'+(e.t==='gave'?rupees(e.amt):'')+'</td><td class="got">'+(e.t==='got'?rupees(e.amt):'')+'</td><td>'+(run<0?'−':'')+rupees(run)+'</td></tr>'}).join('')+'</tbody></table>';
  const [cls,lbl]=balLabel(b);
  sheet('<div id="stmtBox"><h2>'+esc(T('stmtFor',{name:c.name}))+'</h2><p class="hint">'+esc(D.shop.name)+' · '+new Date().toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})+'</p>'+tbl+'<p style="font-size:20px;font-weight:800" class="'+cls+'">'+lbl+': '+(b?rupees(b):'₹0')+'</p></div>'+
    '<div class="row" style="margin-top:14px"><button class="btn wa" id="sWa">'+T('sendWa')+'</button><button class="btn ghost" id="sPrint">'+T('print')+'</button><span style="flex:1"></span><button class="btn ghost" id="sOk">'+T('done')+'</button></div>',()=>{
      $('sOk').onclick=closeSheet;
      $('sPrint').onclick=()=>{
        // print just the statement
        const w=document.createElement('div');w.className='print-only';w.innerHTML=$('stmtBox').innerHTML;document.body.appendChild(w);
        document.body.classList.add('printing');window.print();setTimeout(()=>{w.remove();document.body.classList.remove('printing')},500);
      };
      $('sWa').onclick=()=>{
        const last=ents.slice(-10);let r2=0;ents.slice(0,-10).forEach(e=>r2+=e.t==='gave'?e.amt:-e.amt);
        const lines=(ents.length>10?T('last10')+'\n':'')+last.map(e=>{r2+=e.t==='gave'?e.amt:-e.amt;return fmtDate(e.date)+': '+(e.t==='gave'?T('gaveCol'):T('gotCol'))+' '+rupees(e.amt)+(e.note?' ('+e.note+')':'')}).join('\n');
        const text=T('stmtText',{shop:D.shop.name,name:c.name,lines,bal:lbl+' '+(b?rupees(b):'₹0')});
        window.open('https://wa.me/'+(c.phone?'91'+c.phone:'')+'?text='+encodeURIComponent(text),'_blank','noopener');
      };
    });
}

/* ---------- settings, backup, PIN ---------- */
$('setBtn').onclick=()=>{
  sheet('<h2>'+T('settings')+'</h2><label>'+T('language')+'</label><div class="seg" id="lSeg">'+LANGS.map(([k,n])=>'<button data-l="'+k+'" class="'+(D.lang===k?'on':'')+'">'+n+'</button>').join('')+'</div>'+
    '<h2 style="margin-top:20px">'+T('shopInfo')+'</h2><label for="stName">'+T('shopName')+'</label><input id="stName" maxlength="50" value="'+esc(D.shop.name)+'"><label for="stUpi">'+T('upi')+'</label><input id="stUpi" maxlength="80" autocapitalize="off" spellcheck="false" inputmode="email" value="'+esc(D.shop.upi||'')+'"><p class="hint">'+T('upiHint')+'</p>'+
    '<h2 style="margin-top:20px">'+T('backup')+'</h2><p class="hint">'+T('backupHint')+'</p><div class="row"><button class="btn" id="bk">'+T('saveBackup')+'</button><button class="btn ghost" id="rs">'+T('restore')+'</button><input type="file" id="rsFile" accept=".json,application/json" hidden></div>'+
    '<h2 style="margin-top:20px">'+T('pin')+'</h2><p class="hint">'+T('pinHint')+'</p><button class="btn ghost" id="pinB">'+(D.pin?T('removePin'):T('setPin'))+'</button>'+
    '<div class="row" style="margin-top:22px"><button class="btn danger" id="wipe">'+T('wipe')+'</button><span style="flex:1"></span><button class="btn" id="stOk">'+T('save')+'</button></div>',()=>{
      $('lSeg').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;D.lang=b.dataset.l;save();closeSheet();route();$('setBtn').click()};
      $('stOk').onclick=()=>{
        const n=$('stName').value.trim(),u=$('stUpi').value.trim();
        if(!n)return toast(T('needName'));if(u&&!okUpi(u))return toast(T('badUpi'));
        D.shop={name:n.slice(0,50),upi:u};save();closeSheet();route();toast(T('saved'));
      };
      $('bk').onclick=saveBackup;
      $('rs').onclick=()=>$('rsFile').click();
      $('rsFile').onchange=async()=>{
        const f=$('rsFile').files[0];if(!f)return;
        try{const d=JSON.parse(await f.text());if(!Array.isArray(d.custs)||!Array.isArray(d.ents))throw 0;
          if(!confirm(T('restoreQ',{n:d.custs.length})))return;
          D=Object.assign({},DEF,d);save();closeSheet();go('');toast(T('restored'));
        }catch(e){toast(T('badBackup'))}
      };
      $('pinB').onclick=()=>{if(D.pin){D.pin=null;save();closeSheet();toast(T('saved'))}else{closeSheet();setPinFlow()}};
      $('wipe').onclick=()=>{if(confirm(T('wipeQ'))&&confirm(T('wipe')+'?')){const lang=D.lang;D=structuredClone(DEF);D.lang=lang;save();closeSheet();go('')}};
    });
};
async function saveBackup(){
  const name='hisaab-backup-'+todayISO()+'.json',blob=new Blob([JSON.stringify(D)],{type:'application/json'});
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

route();lockNow();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
