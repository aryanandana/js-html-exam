
# Node.js CLI Book Lending App

## Project Description

A simple command-line library management application developed using Node.js. It allows users to manage books, issue books to students, view issued books, return books, and delete books.

## Technologies Used

- Node.js
- JavaScript
- Readline Module
- Map Data Structure

## Features

1. **Add Book** – Add books with book ID, title, and author name.
2. **Issue Book** – Issue available books to students.
3. **View Issued Books** – Display all issued books along with student details.
4. **Return Book** – Return an issued book to the library.
5. **Delete Book** – Remove books from the library collection.
6. **Exit** – Exit the application.

## Project Structure

```text
Book-Lending-App/
│
└── index.js
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project folder

```bash
cd Book-Lending-App
```

### 3. Run the application

```bash
node index.js
```

## Data Storage

The application uses JavaScript Map to store book and issued book details.

- `bookmap` – Stores book ID, title, and author.
- `issuedmap` – Stores issued book details and student names.

**Note:** Data is stored in memory using Map. It will be lost when the application is closed.

## Author

Aryanandana
