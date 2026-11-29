# Asset Inventory Planner

A full-stack web application for managing industrial assets, monitoring their health, and prioritizing maintenance based on asset condition and risk factors.

## Live Demo

- **Frontend:** https://asset-inventory-planner-ochre.vercel.app/
- **Backend API:** https://asset-inventory-planner-72pv.onrender.com/

## Features

- **Dashboard:** View asset statistics, health distribution, critical assets and high-priority maintenance requirements.
- **Asset Management:** Add, view, update, delete and search industrial assets.
- **Asset Health Index (AHI):** Evaluate asset health using parameter conditions and condition-based scores.
- **Maintenance Priority Index (MPI):** Calculate maintenance priority using health, criticality, overdue maintenance and asset age.
- **Reading Management:** Update asset readings and automatically evaluate their conditions where predefined criteria are available.
- **Maintenance History:** Record maintenance activities with maintenance dates and user details.
- **Authentication:** Secure login and signup using JWT-based authentication with HTTP-only cookies.

## Asset Categories

- Circuit Breaker
- Power Cable
- Transformer
- Rotating Machine
- Switchgear

## Tech Stack

**Frontend:** React, Vite, Tailwind CSS, Axios

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

**Authentication:** JWT, HTTP-only cookies

**Deployment:** Vercel (Frontend), Render (Backend)

## Project Structure

Asset-Inventory-Planner/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── middleware/
│   │   ├── model/
│   │   ├── routes/
│   │   ├── test/
│   │   └── utils/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── AppRouter.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
└── README.md

## GitHub Repository

[Asset Inventory Planner – GitHub](https://github.com/anshika8686/Asset-Inventory-Planner)

## Local Setup

### 1. Clone the repository

git clone https://github.com/anshika8686/Asset-Inventory-Planner.git
cd Asset-Inventory-Planner

### 2. Backend Setup

cd Backend
npm install

Create a `.env` file inside the Backend directory:

PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

Start the backend:
npm start

### 3. Frontend Setup

Open another terminal:
cd Frontend
npm install

Create a `.env` file inside the Frontend directory:
VITE_API_URL=http://localhost:4000/api

Start the frontend:
npm run dev

The application will be available at `http://localhost:5173`.

## Note

- MongoDB Atlas is used for database storage.
- Environment variables must be configured separately for local development and deployment.
- Never commit `.env` files or expose database credentials and authentication secrets.

## Screenshots

### Login Page
[![Login Page](./screenshots/Login.png)](./screenshots/Login.png)

### Dashboard
[![Dashboard](./screenshots/Dashboard.png)](./screenshots/Dashboard.png)

### Asset Management
[![Asset Management](./screenshots/AssetManagement.png)](./screenshots/AssetManagement.png)

### Asset Information
[![Asset Information](./screenshots/AssetInformation.png)](./screenshots/AssetInformation.png)
