# Hisaab

A free khata (credit book) for shops, in English, हिंदी and ਪੰਜਾਬੀ.

- A short "How Hisaab works" guide on the home screen for new shops (and any time from Settings or the ❓ button)
- When typing an amount, it shows what the balance will be after you save, plus quick +₹50 / +₹100 / +₹500 / +₹1,000 buttons
- Customers with running balances: "Gave on credit" and "Got payment" entries with notes and dates
- Totals: how much to collect, and from how many customers, plus a line for today's credit and payments
- "Pending N days" on customers whose oldest unpaid credit is 15+ days old, and a Slow payers filter (30+ days)
- Share today's summary on WhatsApp: credit given, payments received, total to collect and the biggest dues
- "Full ₹…" button when recording a payment, to settle the whole balance in one tap
- Report: how old the money owed is (under 30, 30 to 60, over 60 days)
- Quick filters on the list: owes money, overdue, settled, advance
- WhatsApp reminder with a payment page link (UPI button and QR code) — `pay.html`
- Statement per customer: send on WhatsApp or print / save as PDF
- Customers and suppliers: track what customers owe you and what you owe wholesalers
- Calculator in the amount box (type 120+45×2), with + − × ÷ buttons for phone keyboards
- "Will pay on" dates, and a home-screen list of who is due today or overdue
- Reminder you can edit before sending, on WhatsApp or by SMS
- Reports for today, 7 days, this month or all time, a 14-day chart, and an export for Excel
- Bill photos on entries (shrunk to about 150 KB each, up to 3 per entry), shown full size and shareable; backups include them
- Printable shop QR poster for your counter, Undo after deleting
- Optional PIN lock, backup and restore, installable, works offline
- Hide amounts (eye button) when someone is looking at the screen
- Credit limit per customer, with a warning before going over it
- "Remind all" for overdue customers, one WhatsApp message after another
- Repeat charges for milk, newspaper, tiffin or tuition: added every day or every month, with "Skip today"
- Item list with prices, shown as quick buttons when adding an entry
- Bills with items, quantity, rate and GST (CGST + SGST), numbered, saved as an image on the entry and shared on WhatsApp
- Voice entry in English, Hindi or Punjabi: "Ramesh 500 diye doodh" fills in the form to check and save
- A read-only hisaab link for each customer (`view.html`): their entries and a UPI pay button, packed into the link itself
- Galla (daily cash book): opening cash, cash sales, expenses by type, cash in hand, and the month's sales minus expenses
- Google Drive backup and two-phone sync (needs an OAuth client ID in `GCLIENT` in app.js)

Nothing goes to any server of ours: the khata lives on the phone, and in your own Google Drive if you turn on sync. QR codes by Kazuhiko Arase's qrcode-generator (MIT).
