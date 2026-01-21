NBPDCL Feedback Management System

A full-stack web application designed to manage consumer feedback, complaints, and service requests for North Bihar Power Distribution Company Limited (NBPDCL).
The system provides a smooth interface for users to submit feedback and an admin dashboard to manage, analyze, and respond efficiently.

🚀 Features
👤 User Features

Submit complaints & feedback online

Track complaint status

User-friendly and responsive UI

Secure form handling

🛠️ Admin Features

View and manage all feedback

Update complaint status

Analytics dashboard

Organized feedback records

🧑‍💻 Tech Stack
Frontend

React.js

Tailwind CSS

HTML5, CSS3, JavaScript

Backend

Node.js

Express.js

Database

MongoDB

Tools & Others

Git & GitHub

REST APIs

JWT Authentication (if used)

📁 Project Structure
NBPDCL/
│── frontend/        # React frontend
│── backend/         # Node.js backend
│── README.md
│── .gitignore

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/tejas140905/NBPDCL.git
cd NBPDCL

2️⃣ Install Dependencies
Frontend
cd frontend
npm install
npm start

Backend
cd backend
npm install
npm run dev

3️⃣ Environment Variables

Create a .env file in backend folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

🌐 Application Flow

User submits feedback/complaint

Data stored securely in database

Admin reviews and updates status

User tracks complaint progress


🎯 Use Cases

Power distribution complaint handling

Consumer feedback management

Government & utility service portals

📌 Future Enhancements

Email/SMS notifications

Role-based access control

AI-powered feedback analysis

Mobile app version

