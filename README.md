# Harsh Chouhan — Portfolio (React + Tailwind CSS)

A responsive portfolio rebuilt from the uploaded HTML/CSS/JavaScript portfolio into a React + Vite + Tailwind CSS project.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally (Windows PowerShell)
1. Extract the ZIP.
2. Open the extracted `harsh-portfolio-tailwind` folder in VS Code.
3. Open Terminal in VS Code and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## Contact form setup
- By default, submitting the form opens the visitor's email app using `mailto:`.
- To connect your Express backend, copy `.env.example` to `.env` and set:

```env
VITE_CONTACT_API_URL=http://localhost:3000/send-email
```

- Restart `npm run dev` after changing `.env`.
- Do not put SMTP passwords or other secrets in a Vite `VITE_` variable. Keep those only on your backend server.
- Your original contact scripts used `http://localhost:3000/send-email`. A deployed portfolio cannot use your local computer's localhost URL; deploy the API and set its public URL.

## Before publishing — important edits
1. Replace the GitHub placeholder URLs in `src/main.jsx` with your actual repositories.
2. Add your own profile photo if you want one. The current hero uses an HC monogram because no image asset was included with the uploaded files.
3. Verify your LinkedIn URL and contact email.
4. Confirm the experience end date and education details are accurate.
5. Add screenshots or thumbnails for your projects if available.

## Project structure

```text
harsh-portfolio-tailwind/
├── public/
├── src/
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Notes on the conversion
- Rebuilt the page as reusable React components.
- Tailwind CSS v4 is configured through the official Vite plugin.
- Preserved the dark + muted red visual direction from the original portfolio.
- Reworked the old navigation, typing/audio interactions and contact form into simpler responsive UI.
- Used the source portfolio's profile details and section structure as the content baseline. Some details (such as old skill percentages and historical education labels) were not carried over because they were inconsistent or did not clearly represent current proficiency.
