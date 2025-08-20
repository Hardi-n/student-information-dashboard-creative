📘 Student Information Dashboard

A React-based Student Information Dashboard that manages student details locally using the browser’s Local Storage as a database.
This project is simple, creative, and fully runnable on your laptop without any backend.

🚀 Features

📊 Dashboard Page: Quick stats (total students, average age, year-wise distribution).

👨‍🎓 Student Management:

Add new students with validation.

View detailed info for each student.

Edit existing student records.

Delete students.

🔍 Search & Filter:

Search by name.

Filter by year.

Sort alphabetically.

💾 Persistence: Data is stored in localStorage (survives refresh).

🎨 Creative UI: Modern dark theme, responsive layout, cards, sticky navbar.

🔄 Reset Data: Can be cleared manually from browser or via localStorage.clear().

📂 Project Structure
student-information-dashboard-creative/
│── public/                # Static assets
│── src/
│   ├── components/        # Navbar, StudentCard, etc.
│   ├── pages/             # Dashboard, Student List, Add/Edit, Details
│   ├── App.jsx            # Routing setup
│   ├── main.jsx           # React entry point
│── package.json
│── README.md              # ← (this file)

🛠️ Installation & Run Locally

Unzip the project and open the folder:

cd student-information-dashboard-creative


Install dependencies:

npm install


Run the app:

npm run dev


Open the given link (usually http://localhost:5173/) in Chrome.

🗂️ Managing Data
Add Students

Go to Add Student page → fill in details → submit.

Edit or Delete

From the Students List, click a student card → edit or delete.

Reset Data

To start fresh:

Open DevTools → Console → run:

localStorage.clear()


Or, clear storage via DevTools → Application → Local Storage.

📖 Viva Pointers

Uses React Hooks: useState, useEffect.

Demonstrates Routing with react-router-dom.

Stores data in localStorage (frontend persistence).

Covers CRUD operations (Create, Read, Update, Delete).

Clean component-based design.

✨ This project is perfect to demonstrate your understanding of React basics, state management, routing.