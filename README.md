# LML Arshiya Christmas & New Year availability

A mobile-first, English/Tamil/Telugu household response form backed by a Vercel serverless API and Google Sheets.

## Spreadsheet setup

The API uses the `LML_Arshiya_XMas&NewYear` tab. Update row 1 to these exact headers, in order:

`Block | Flat No | Dec20 Availability | Number of adults | Number of children | Lunch Food Preference | Carols Interest | Carols Prefered Date`

Keep the existing household rows in place. The API reads Block and Flat No (including vertically merged Block cells), then reads or updates columns C-H for the selected household. It does not append another household. `Prefered` is spelled to match the current sheet header.

## Form flow

1. Select a block and flat from the sheet-backed dropdowns. Selecting a flat advances automatically.
2. Answer the December 20 lunch availability question. A yes response opens a separate screen for attendee counts and meal preference; a no response skips those details. Mixed meal counts must add up to the attendance total and are saved in the existing `Lunch Food Preference` cell.
3. Answer the carol visit question. A yes response opens a separate screen for the preferred date; a no response can be saved immediately.

If a response already exists for a flat, the form offers to load it for editing. Responses are written back to that flat’s existing row.

## Google Sheets setup

1. Enable the Google Sheets API in the Google Cloud project.
2. Create a service account key and share the spreadsheet with that service account email as **Editor**.
3. Set `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, and `GOOGLE_PRIVATE_KEY` in local `.env.local` and in Vercel project environment variables. Keep the private key secret; for local `.env.local`, quote it and represent line breaks as `\n`. Never commit the key.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. The local server reads `.env.local` and serves the same `/api/availability` handler without requiring Vercel CLI authentication. Do not open `index.html` directly when testing the sheet-backed dropdowns or submitting a response.

The spreadsheet tab must have the exact eight-column header row above before household dropdowns can load. Add `Lunch Food Preference` in column F, followed by the two carol columns in G and H. For Vercel deployment, add the same environment variables to the Vercel project settings.

Run the API validation and household parsing unit tests with `npm test`.

## Deploy to Vercel

Import the project into Vercel or deploy with the Vercel CLI. The `vercel.json` configuration keeps the frontend assets static and the API under `/api` as a Vercel Function. Add all three environment variables in the Vercel project settings for each needed environment, then deploy or redeploy. Confirm the sheet headers match before testing a response.
