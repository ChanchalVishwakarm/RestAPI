Here is a streamlined, repository-ready version of the `README.md` file. It strips away the local setup instructions that don't belong in a generic documentation file, leaving exactly what you need for a professional GitHub repository.

---

# 📚 Bookstore REST API

A lightweight, robust RESTful API built with **Node.js** and **Express.js** for managing an in-memory collection of books. This project demonstrates clean routing, standard HTTP status codes, request validation, and global error handling.

---

## 🚀 Features

* **Full CRUD Functionality:** Create, Read, Update, and Delete books.
* **In-Memory Data Store:** Quick setup without needing an external database.
* **Robust Validation:** Prevents empty or whitespace-only inputs for titles and authors.
* **Flexible Updates:** Supports both full and partial book updates via the `PUT` method.
* **Global 404 Handler:** Catch-all middleware for handling undefined endpoints gracefully.
* **Standardized JSON Responses:** Every API response follows a consistent structured format (`success`, `message`, `data`).

---

## 🛠️ Tech Stack

* **Runtime Environment:** Node.js
* **Framework:** Express.js

---

## 🛣️ API Endpoints

### 1. Get All Books

Retrieves a list of all books stored in memory.

* **URL:** `/books`
* **Method:** `GET`
* **Success Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    { "id": 1, "title": "The Guide", "author": "R.K Narayan" },
    { "id": 2, "title": "Gitanjali", "author": "Rabindranath Tagore" }
  ]
}

```



### 2. Get a Specific Book

Retrieves a single book matching the provided ID.

* **URL:** `/books/:id`
* **Method:** `GET`
* **Success Response (200 OK):**
```json
{
  "success": true,
  "data": { "id": 1, "title": "The Guide", "author": "R.K Narayan" }
}

```


* **Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Book with ID 99 not found."
}

```



### 3. Add a New Book

Creates a new book entry. The API auto-increments the ID sequentially.

* **URL:** `/books`
* **Method:** `POST`
* **Headers:** `Content-Type: application/json`
* **Request Body:**
```json
{
  "title": "The White Tiger",
  "author": "Aravind Adiga"
}

```


* **Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Book added successfully.",
  "data": { "id": 3, "title": "The White Tiger", "author": "Aravind Adiga" }
}

```


* **Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Validation Error: Both 'title' and 'author' are required fields."
}

```



### 4. Update a Book

Updates the `title`, `author`, or both fields of an existing book.

* **URL:** `/books/:id`
* **Method:** `PUT`
* **Headers:** `Content-Type: application/json`
* **Request Body (Partial or Full):**
```json
{
  "title": "The Guide (Special Edition)"
}

```


* **Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Book with ID 1 updated successfully.",
  "data": { "id": 1, "title": "The Guide (Special Edition)", "author": "R.K Narayan" }
}

```



### 5. Delete a Book

Removes a book from the list using its ID.

* **URL:** `/books/:id`
* **Method:** `DELETE`
* **Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Book with ID 1 deleted successfully.",
  "deletedData": { "id": 1, "title": "The Guide", "author": "R.K Narayan" }
}

```



---

## 🛑 Fallback Error Responses

### Route Not Found (404)

Triggered when requesting an invalid URL path or using an unsupported HTTP verb.

```json
{
  "success": false,
  "message": "Route not found. Please check your URL and HTTP method."
}

```