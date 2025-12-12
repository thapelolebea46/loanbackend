Loans Backend API

A simple MERN-style backend for managing loan applications. Users can register and upload their payslip, while admins can view applications and update the loan status (pending → approved). Built with Node.js, Express, MongoDB, and Multer for file uploads.

Features

User registration with unique ID

Upload payslip image

Login functionality for users

Admin panel to:

View all loan applications

Update loan status (pending, approved)

MongoDB database connection using .env configuration

Image storage in local uploads/ folder

RESTful API with endpoints for CRUD operations

Tech Stack

Backend: Node.js, Express.js

Database: MongoDB, Mongoose

File Uploads: Multer

Security: bcryptjs for PIN hashing

Other: dotenv for environment variables, cors for cross-origin requests

Project Structure
backend/
│   server.js
│   .env
│
├── controllers/
│   └── userController.js   # Handles registration, login, get/update user
│
├── middleware/
│   └── upload.js           # Handles payslip image uploads
│
├── models/
│   └── User.js             # Mongoose schema
│
└── routes/
    └── userRoutes.js       # API endpoints


uploads/ – stores uploaded payslips (not committed to Git)

Setup & Installation

Clone the repository:

git clone https://github.com/yourusername/loans-backend.git
cd loans-backend


Install dependencies:

npm install


Create a .env file:

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
PORT=3001


Start the server:

node server.js


Server should run on http://localhost:3001.

API Endpoints
Register User
POST /api/register


Body (form-data):

uniqueNumber – string, required

name – string, required

pin – string, required

payslip – file (image)

Response: Newly created user

Login
POST /api/login


Body (JSON):

{
  "uniqueNumber": "12345",
  "pin": "1234"
}


Response: User data

Get All Users (Admin)
GET /api/users


Returns all loan applications with status and payslip path

Get Single User
GET /api/users/:id


Returns details for a single user

Update Loan Status (Admin)
PUT /api/users/:id


Body (JSON):

{
  "status": "approved"
}


Updates the loan application status

Testing with Postman

Register: form-data with payslip file

Login: JSON body

Update status: JSON body with status field

Get images: http://localhost:3001/uploads/filename.jpg

Notes

Images are stored locally in /uploads

MongoDB connection must be set in .env

PINs are hashed with bcryptjs for security

Future Improvements

Integrate React frontend for users/admins

Store images on cloud storage (AWS S3, Cloudinary)

Add authentication tokens (JWT)

Add validation for file size/type