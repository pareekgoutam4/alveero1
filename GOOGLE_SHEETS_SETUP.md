# Website leads → Google Sheets (+ team & customer emails)

All forms (floating Free Quote pop-up, Contact page Free Quote / Showroom Visit / General Inquiry, product pages)
post to `POST /api/leads`. The API validates the data, adds an IST timestamp, a reference (e.g. `ALV-261212-K3QZ`) and the source page,
then forwards it to a Google Apps Script web app that writes the sheet and sends the emails.

## Connect (about 2 minutes)
1. Open the Google Sheet **Alveero Website Leads** (or create a blank sheet with that name).
2. **Extensions → Apps Script**, delete the sample code, paste all of `scripts/google-apps-script.js`, click **Save**.
3. **Deploy → New deployment → ⚙ Web app**. Execute as: **Me**. Who has access: **Anyone**. Click **Deploy** and allow the permissions
   (Sheets + send email as you).
4. Copy the **Web app URL** (ends in `/exec`).
5. Local: create `.env.local` with `GOOGLE_SHEETS_WEBHOOK_URL=<that URL>` and restart `npm run dev`.
   Vercel: Project → Settings → Environment Variables → add `GOOGLE_SHEETS_WEBHOOK_URL` → redeploy.
6. Submit any form on the site: a row appears in the sheet, the team gets an email at alveero.official@gmail.com, and the
   customer gets a confirmation email (if they entered an email).

## Columns
Timestamp (IST) · Form Type · Name · Phone · Email · Interested Product · Customer Type · City · Requirements / Notes ·
Preferred Date · Preferred Time · Source Page · Reference (the header row is created automatically if the sheet is empty).

## Notes
- Without `GOOGLE_SHEETS_WEBHOOK_URL`, **development** (`npm run dev`) saves leads to `.leads/leads.jsonl` (git-ignored) so forms can be
  tested; **production** shows an error asking the visitor to WhatsApp instead, so no lead is silently lost.
- After editing the Apps Script later, use **Deploy → Manage deployments → Edit → New version** (the URL stays the same).
- Gmail sending limit for MailApp is about 100 emails/day on a free Google account.
