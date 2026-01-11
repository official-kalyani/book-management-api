# 📚 Book Management REST API

A simple **Book Management REST API** built using **Node.js, Express, and TypeScript**.  
This project supports **CRUD operations**, **CSV bulk import with manual validation**, centralized error handling, logging, and unit testing.

---

## 🚀 Features

- ✅ Create, Read, Update, Delete (CRUD) books
- ✅ Bulk import books via CSV file
- ✅ Manual CSV parsing & validation (no csv-parser / fast-csv)
- ✅ TypeScript for type safety
- ✅ Centralized error handling middleware
- ✅ Logging using morgan
- ✅ Unit testing using Jest
- ✅ Environment variable support
- ✅ Clean MVC / service-based architecture

---

## 🧱 Tech Stack

- Node.js
- Express.js
- TypeScript
- Multer (file uploads)
- Morgan (logging)
- Jest (testing)
- UUID
- Dotenv

---

## 📁 Project Structure
book-management-api/
│
├── src/
│ ├── controllers/
│ ├── routes/
│ ├── services/
│ ├── middleware/
│ ├── models/
│ ├── utils/
│ ├── app.ts
│ └── server.ts
│
├── tests/
├── .env
├── package.json
├── tsconfig.json
└── README.md

## Install Dependencies
npm install
## Configure Environment Variables

Create a .env file:

PORT=3000

## Run Application
npm run dev


## API Endpoints
Method	Endpoint	Description
GET	/books	Get all books
GET	/books/:id	Get book by ID
POST	/books	Create new book
PUT	/books/:id	Update book
DELETE	/books/:id	Delete book
POST	/books/import	Bulk import books via CSV

