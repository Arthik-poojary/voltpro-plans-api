# VoltPro — Plan Management API

A REST API built with **Node.js + Express + MongoDB (Mongoose)** for managing telecom/data plans. Includes a clean dark-mode UI for CRUD operations.

---

## 🌍 Live Demo
👉 [https://voltpro-plans-api.onrender.com](https://voltpro-plans-api.onrender.com)

## 📁 Project Structure

```
voltpro-plans-api/
├── src/
│   ├── config/
│   │   └── db.js              ← MongoDB connection
│   ├── models/
│   │   └── Plan.js            ← Mongoose schema & model
│   ├── controllers/
│   │   └── planController.js  ← Business logic for every route
│   ├── routes/
│   │   └── planRoutes.js      ← URL → controller mapping
│   ├── middleware/
│   │   └── errorHandler.js    ← Centralised error formatting
│   └── server.js              ← App entry point
├── public/
│   └── index.html             ← Frontend UI
├── .env.example               ← Environment variable template
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Local Setup

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/voltpro-plans-api.git
cd voltpro-plans-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env`:
```
MONGO_URI=mongodb://localhost:27017/voltpro_plans
PORT=3000
NODE_ENV=development
```

> **Using MongoDB Atlas (cloud)?**  
> Replace `MONGO_URI` with your Atlas connection string:  
> `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/voltpro_plans`

### 4. Start the server
```bash
# Development (auto-restart on file changes)
npm run dev

# Production
npm start
```

### 5. Open the UI
Visit [http://localhost:3000](http://localhost:3000)

---

## 🚀 API Reference

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/plans` | Create a new plan |
| `GET` | `/plans` | Get all plans |
| `GET` | `/plans?search=UAE` | Search plans by name |
| `GET` | `/plans/:id` | Get single plan |
| `PUT` | `/plans/:id` | Update a plan |
| `DELETE` | `/plans/:id` | Delete a plan |
| `GET` | `/health` | Server health check |

### Create Plan — `POST /plans`
```json
{
  "name": "UAE 5GB Plan",
  "price": 999,
  "validity": 7,
  "data": "5GB"
}
```

**Response `201`:**
```json
{
  "success": true,
  "message": "Plan created successfully",
  "data": {
    "_id": "6577c1f...",
    "name": "UAE 5GB Plan",
    "price": 999,
    "validity": 7,
    "data": "5GB",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Plan name is required"
}
```

---

## 🌐 Deploy to Render (Free)

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo
4. Set **Build Command**: `npm install`
5. Set **Start Command**: `npm start`
6. Add **Environment Variables**:
   - `MONGO_URI` = your MongoDB Atlas URI
   - `PORT` = 3000
   - `NODE_ENV` = production
7. Deploy → get your live URL

---

## 🧠 How It Works (Architecture)

```
HTTP Request
     │
     ▼
server.js         ← Mounts middleware + routers
     │
     ▼
planRoutes.js     ← Matches URL + HTTP verb
     │
     ▼
planController.js ← Runs business logic, calls Model
     │
     ▼
Plan.js (Model)   ← Validates + talks to MongoDB
     │
     ▼
MongoDB           ← Persists / retrieves data
     │
     ▼
HTTP Response
```

If an error occurs at any step, it's passed to `errorHandler.js` which formats and returns a clean JSON error response.
