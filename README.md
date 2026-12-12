# TaskNest – Collaborative Task Management REST API

## 1. Project Overview

TaskNest is a RESTful API developed to manage tasks using CRUD (Create, Read, Update, and Delete) operations. It allows users to create new tasks, view existing tasks, filter completed tasks, update task information, and delete tasks.

The application is developed using Node.js and Express.js, with MongoDB Atlas as the cloud database and Mongoose for database interaction.

## 2. Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB Atlas** – Cloud-based NoSQL database.
- **Mongoose** – MongoDB object modeling library.
- **dotenv** – Environment variable management.
- **CORS** – Cross-Origin Resource Sharing.
- **VS Code REST Client** – API testing tool.

## 3. Main Features

- Create tasks with a title, description, completion status, and due date.
- Retrieve all tasks from the database.
- Filter tasks by completion status.
- Retrieve an individual task using its ID.
- Update existing task information.
- Delete tasks from the database.
- Validate required task titles.
- Handle invalid IDs, missing tasks, and unknown routes.
- Automatically maintain task creation and update timestamps.

## 4. Project Structure

```text
TaskNest/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env.example
├── .gitignore
├── api.http
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## 5. Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Visual Studio Code
- MongoDB Atlas account
- REST Client extension for VS Code

### Step 1: Clone the Repository

Clone the project from GitHub:

```bash
git clone https://github.com/sabin-dev11/TaskNest.git
```

Navigate into the project folder:

```bash
cd TaskNest
```

### Step 2: Install Dependencies

Install the required project dependencies:

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root project directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Replace the example connection string with your own MongoDB Atlas connection string.

**Important:** Never upload your `.env` file or database credentials to GitHub. The `.gitignore` file prevents sensitive environment files from being committed.

### Step 4: Start the Server

For development:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

The server runs at:

```text
http://localhost:5000
```

The API welcome endpoint is:

```text
http://localhost:5000/
```

## 6. API Endpoints

The following endpoints are available in TaskNest:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks?completed=true` | Retrieve completed tasks |
| GET | `/api/tasks/:id` | Retrieve one task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 7. Task Data Structure

Each task contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique task identifier |
| `title` | String | Required task title |
| `description` | String | Optional task description |
| `isCompleted` | Boolean | Task completion status |
| `dueDate` | Date | Optional task deadline |
| `createdAt` | Date | Automatically generated creation date |
| `updatedAt` | Date | Automatically updated modification date |

## 8. API Testing

The API was tested using the REST Client extension in Visual Studio Code.

The `api.http` file contains requests for:

1. Testing server connectivity.
2. Creating a task.
3. Retrieving all tasks.
4. Filtering completed tasks.
5. Retrieving an individual task.
6. Updating an existing task.
7. Deleting a task.
8. Testing invalid task creation.
9. Testing nonexistent task IDs.
10. Testing invalid task updates.
11. Testing unknown routes.

Requests can be executed directly from the `api.http` file using the REST Client extension. The responses can be checked using HTTP status codes and JSON data.

## 9. Error Handling

TaskNest includes input validation and centralized error-handling middleware.

Some of the HTTP status codes used are:

- **200 OK:** Request completed successfully.
- **201 Created:** New task created successfully.
- **400 Bad Request:** Invalid input or request data.
- **404 Not Found:** Requested task or route does not exist.
- **500 Internal Server Error:** Unexpected server-side error.

## 10. Database Setup

TaskNest uses MongoDB Atlas to store task information.

To connect the database:

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Create a database user.
4. Configure network access.
5. Copy the MongoDB connection string.
6. Add the connection string to the `.env` file.
7. Start the application and verify the database connection in the terminal.

The application uses Mongoose to define the task schema and perform database operations.

## 11. Author

**Developed by:** Sabin Tamang

**Project:** TaskNest – Collaborative Task Management REST API

**Technology:** Node.js, Express.js, MongoDB, and Mongoose

## 12. Repository

**GitHub Repository:** [TaskNest – Collaborative Task Management REST API](https://github.com/sabin-dev11/TaskNest)

