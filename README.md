# Job Task – Task & Category Management System

A full-stack Task and Category Management Application built with **Laravel, React, and MySQL**. The application allows users to manage tasks, organize them into categories, track their progress, and filter tasks by status and category.

## Features

### Authentication
- User registration and login.
- Token-based authentication using Laravel Sanctum.
- Protected task management API endpoints.
- Logout functionality.

### Task Management
- Create new tasks.
- View all tasks with their associated categories.
- Edit existing tasks.
- Delete tasks with confirmation.
- Update task status directly.
- Set task due dates.
- Add optional task descriptions.

### Category Management
- Organize tasks by category.
- Retrieve available categories dynamically.
- Filter tasks by category.

### Task Filtering
- Filter by status:
  - All
  - Pending
  - In Progress
  - Completed
- Filter by category.
- Combine status and category filters.

### User Interface
- Responsive React single-page application.
- Functional React components and hooks.
- Create and edit task forms.
- Loading and empty states.
- Field-level validation messages.
- API error handling.

## Technology Stack

| Area | Technologies |
|---|---|
| Backend | PHP, Laravel |
| Frontend | React, JavaScript |
| Database | MySQL |
| Authentication | Laravel Sanctum |
| API | RESTful API |
| Styling | CSS |
| API Testing | Postman |
| Development | Composer, npm, Git |

## Project Structure

```text
job_task/
│
├── app/
├── bootstrap/
├── config/
├── database/
│   ├── migrations/
│   └── seeders/
│
├── public/
│   ├── 1.png
│   ├── 2.png
│   ├── 3.png
│   ├── 4.png
│   ├── 5.png
│   ├── 6.png
│   └── Postman collection JSON file
│
├── resources/
│   └── frontend/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── ...
│
├── routes/
│   └── api.php
│
├── tests/
├── .env.example
├── artisan
├── composer.json
└── README.md
```

## Requirements

Make sure you have installed:

- PHP 8.2 or a version compatible with your Laravel installation.
- Composer.
- MySQL.
- Node.js and npm.
- Laragon (recommended for local development).

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd job_task
```

### 2. Configure the Laravel Backend

Install PHP dependencies:

```bash
composer install
```

Create your environment file:

```bash
cp .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

### 3. Configure MySQL

Create a MySQL database, for example:

```sql
CREATE DATABASE job_task;
```

Update your Laravel `.env` file:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=job_task
DB_USERNAME=root
DB_PASSWORD=
```

Adjust the database username and password according to your local MySQL configuration.

### 4. Run Migrations and Seeders

```bash
php artisan migrate --seed
```

This creates the required database tables and populates default categories and sample tasks.

### 5. Start the Laravel Backend

If you are using Laragon, start Apache and MySQL, then open your Laravel project through its configured local domain.

Alternatively, you can run:

```bash
php artisan serve
```

The default development API address is:

```text
http://127.0.0.1:8000/api
```

### 6. Configure the React Frontend

Navigate to the frontend directory:

```bash
cd resources/frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in `resources/frontend/` and configure the backend API URL:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Replace the URL with your actual Laravel API address if you are using Laragon.

### 7. Start the React Application

```bash
npm run dev
```

Open the development URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## REST API Endpoints

All API endpoints are prefixed with `/api`.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register` | Register a new user |
| POST | `/api/login` | Authenticate a user |
| POST | `/api/logout` | Log out the authenticated user |

### Categories

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/categories` | Retrieve all categories |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |

### Task Filtering

The task listing endpoint supports optional query parameters.

Filter by status:

```text
GET /api/tasks?status=pending
```

Filter by category:

```text
GET /api/tasks?category_id=1
```

Combine filters:

```text
GET /api/tasks?status=in_progress&category_id=1
```

Protected endpoints require a valid Sanctum bearer token in the Authorization header.

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## API Validation and Error Handling

The backend uses dedicated Laravel Form Request classes for task creation and updates.

Validation includes:

- Required task title.
- Valid existing category ID.
- Allowed task status values.
- Valid nullable due date.
- Optional description.

The API returns appropriate HTTP status codes, including:

| Status | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 401 | Unauthorized |
| 404 | Resource not found |
| 422 | Validation error |

## Postman Collection

An exported Postman collection is included in the `public/` directory.

To test the API:

1. Open Postman.
2. Import the exported collection JSON file from `public/`.
3. Configure the API base URL.
4. Register or log in to obtain an access token.
5. Use the token for protected endpoints.
6. Test task creation, retrieval, filtering, updating, and deletion.

## Application Screenshots

The following screenshots demonstrate the application's interface and functionality.

### Screenshot 1

![Application Screenshot 1](/public/screenshots/screenshot_1.png)

### Screenshot 2

![Application Screenshot 2](/public/screenshots/screenshot_2.png)

### Screenshot 3

![Application Screenshot 3](public/screenshots/screenshot_3.png)

### Screenshot 4

![Application Screenshot 4](public/screenshots/screenshot_4.png)

### Screenshot 5

![Application Screenshot 5](public/screenshots/screenshot_5.png)

### Screenshot 6

![Application Screenshot 6](public/screenshots/screenshot_6.png)

## Development Notes

- Laravel handles the backend business logic, database operations, authentication, validation, and API responses.
- React handles the frontend interface and application state.
- MySQL stores users, categories, and tasks.
- Laravel Sanctum provides token-based authentication.
- The frontend communicates with the backend through REST API requests.

## Author

**Mohammad Naim Uddin**

Full-Stack Developer

---

This project was developed as part of a Junior Full-Stack Developer technical assignment using Laravel, React, and MySQL.