Gemini Brand Mention Checker

A full-stack application that checks whether a given brand name is mentioned by Google Gemini (via the Gemini API), including the position of the mention.
Built using Angular (frontend) and Node.js + Express (backend).

This project meets all task requirements:

✔ Angular frontend hosted on Vercel
✔ Node.js backend hosted on Render/Railway
✔ One-page application
✔ Displays results in a clean table
✔ CSV download
✔ Uses Gemini model (with fixed model + temperature)
✔ Fuzzy matching
✔ Catches errors and shows fallback result
✔ API key stored securely on server

Live Demo:-

🔗 Frontend: https://brand-mention-checker.vercel.app/
🔗 Backend: https://brand-checker-node.onrender.com

📁 Project Structure:-

brand-mention-checker/
│
├── frontend/          → Angular UI (Vercel)
│     └── src/
│
└── backend/           → Node.js + Express API (Render)
      ├── server.js
      └── package.json

Frontend (Angular)

Features:
One-page form
Enter prompt + brand name
Submit button
Material UI components (clean and modern style)
Result table showing:
  Prompt
  Mentioned (Yes/No)
  Position
CSV Download
Snackbar error notifications
Loading spinner
API URL configured using environments files

Install Dependencies:-
cd brand-mention-checker
npm install

ng serve

App Runs At:-
http://localhost:4200

Build for Production:-
ng build --configuration production

The built files are generated in:
dist/<your-app-name>/browser
