# Real Stone website
1. Install Node 18+, then: `npm install` and `npm run dev`
2. Production: `npm run build` (upload `dist/`)

## Email (EmailJS)
Copy `.env.example` to `.env` and add your service ID, template ID and public key. In the template use `{{name}}`, `{{email}}` and `{{details}}`. Until then, the email button opens the visitor's email app.

## WhatsApp
Number is in `src/data.js` (`contact.wa`).

## Replace before launch
Demo projects, team names, privacy and terms text. Images in `public/img` are cropped from the brochure.
