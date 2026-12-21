# 📖 Digital Journal App

A simple and user-friendly full-stack Digital Journal Application that allows users to write, save, view, edit, delete, and search their personal journal entries.

## ✨ Features

- Add new journal entries.
- View all saved entries.
- Edit existing entries.
- Delete journal entries.
- Search entries by title or content.
- Store journal entries securely in a MySQL database.
- Responsive and modern user interface.

## 🛠️ Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MySQL

## 📂 Project Structure

```text
Digital-Journal-App/
│
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── .gitignore
```

## ⚙️ Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Diyakarthikeyan/Digital-Journal-App.git
```

2. Open the project folder:

```bash
cd Digital-Journal-App
```

3. Install backend dependencies:

```bash
cd backend
npm install
```

4. Create a MySQL database:

```sql
CREATE DATABASE digital_journal;

USE digital_journal;

CREATE TABLE entries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

5. Create a `.env` file inside the backend folder:

```env
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=digital_journal
```

Replace `your_mysql_password` with your own local MySQL password. Never upload this file to GitHub.

6. Start the backend server:

```bash
node
