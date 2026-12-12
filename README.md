<div align="center">

<img src="./assets/banner.svg" alt="JWT Login Authentication API Banner" width="100%" />

<br />

# 🔐 JWT Login Authentication API

**A clean, secure Node.js & Express REST API for user registration, login, and protected profile access using JSON Web Tokens (JWT), bcrypt password hashing, and MongoDB.**

<p>
  <img src="https://img.shields.io/badge/Node.js-CommonJS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-v5.3.0-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose_v9-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Auth-JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/Security-bcryptjs-0078D4?style=for-the-badge&logo=letsencrypt&logoColor=white" alt="bcryptjs" />
  <img src="https://img.shields.io/badge/License-ISC-blue?style=for-the-badge" alt="ISC License" />
</p>

<p>
  <a href="#-project-overview--features">✨ Overview</a> •
  <a href="#-tech-stack--dependencies">🛠️ Tech Stack</a> •
  <a href="#-project-file-structure">📁 File Structure</a> •
  <a href="#-getting-started">🚀 Setup</a> •
  <a href="#-api-endpoints--outputs">📡 API Endpoints</a> •
  <a href="#-postman-screenshots-request--output">📸 Screenshots</a> •
  <a href="#-author">👨‍💻 Author</a>
</p>

</div>

<img src="./assets/divider.svg" width="100%" alt="divider" />

## ✨ Project Overview & Features

This project implements a complete, production-structured **JWT Authentication System** with three core REST API endpoints:

- 📝 **User Registration (`POST /api/auth/register`)** — Validates `name`, `email`, and `password`, normalizes email to lowercase, checks for duplicate accounts (`409 Conflict`), hashes passwords using `bcryptjs` (10 salt rounds), and saves the user in MongoDB.
- 🔑 **User Login (`POST /api/auth/login`)** — Verifies user credentials with `bcrypt.compare()` and returns a signed **JWT token** (valid for `1h`) along with user details.
- 🛡️ **Protected Profile Route (`GET /api/auth/profile`)** — Protected by custom JWT middleware (`middleware/auth.js`) that validates the `Authorization: Bearer <token>` header and returns the authenticated user's profile without exposing the hashed password.

---

## 🔄 Authentication Flow

```mermaid
sequenceDiagram
    autonumber
    participant C as 💻 Client / Postman
    participant S as ⚡ Express Server
    participant M as 🛡️ Auth Middleware
    participant DB as 🍃 MongoDB

    C->>S: POST /api/auth/register (name, email, password)
    S->>DB: Check existing email & create hashed user
    DB-->>S: User saved
    S-->>C: 201 Created (user info) / 409 Conflict

    C->>S: POST /api/auth/login (email, password)
    S->>DB: Find user & compare bcrypt hash
    DB-->>S: Valid user
    S-->>C: 200 OK (JWT token + user info)

    C->>M: GET /api/auth/profile (Bearer Token)
    M->>M: Verify JWT with JWT_SECRET
    M->>S: Attach req.user.id & call next()
    S->>DB: Find user by ID (exclude password)
    DB-->>S: User profile
    S-->>C: 200 OK (id, name, email)
```

<img src="./assets/divider.svg" width="100%" alt="divider" />

## 🛠️ Tech Stack & Dependencies

| 🧩 Package | 📌 Version | 🎯 Purpose |
| :--- | :--- | :--- |
| ⚡ [**express**](https://expressjs.com/) | `^5.3.0` | Fast web framework for routing, middleware, and JSON handling |
| 🍃 [**mongoose**](https://mongoosejs.com/) | `^9.13.2` | MongoDB ODM for schema modeling, validation, and queries |
| 🎟️ [**jsonwebtoken**](https://github.com/auth0/node-jsonwebtoken) | `^9.0.3` | Signing and verifying JWTs for stateless authentication |
| 🔒 [**bcryptjs**](https://github.com/dcodeIO/bcrypt.js) | `^3.0.3` | Password salting (`genSalt(10)`) and secure hashing |
| 🌱 [**dotenv**](https://github.com/motdotla/dotenv) | `^18.0.10` | Loads environment variables from the `.env` file |

- **⚙️ Runtime:** Node.js (`commonjs` modules)
- **🗄️ Database:** MongoDB

<img src="./assets/divider.svg" width="100%" alt="divider" />

## 📁 Project File Structure

```text
jwt-login/
├── 🎨 assets/
│   ├── banner.svg           # Animated SVG hero banner for README
│   ├── divider.svg          # Animated glowing section divider
│   └── footer.svg           # Animated wave footer
├── 🛡️ middleware/
│   └── auth.js              # JWT verification middleware for protected routes
├── 🧬 models/
│   └── User.js              # Mongoose User schema and model
├── 📸 screenshots/
│   ├── register-user.png    # Postman request & output for POST /api/auth/register
│   ├── login-user.png       # Postman request & output for POST /api/auth/login
│   └── get-profile.png      # Postman request & output for GET /api/auth/profile
├── 🔐 .env                  # Environment variables (PORT, MONGO_URI, JWT_SECRET)
├── 📦 package.json          # Project metadata, scripts, and dependencies
├── 🔒 package-lock.json     # Locked dependency tree
├── 📘 README.md             # Project documentation
└── 🚀 server.js             # Express app setup, DB connection, and auth API routes
```

### 🔍 File-by-File Breakdown

<details open>
<summary><b>Click to expand / collapse detailed file explanations</b></summary>

1. 🚀 **`server.js`**
   - Loads environment variables using `dotenv.config()`.
   - Initializes Express and parses incoming JSON bodies with `express.json()`.
   - Defines all three authentication endpoints (`/api/auth/register`, `/api/auth/login`, `/api/auth/profile`).
   - Validates `MONGO_URI` and `JWT_SECRET` on startup before connecting to MongoDB and listening on `process.env.PORT || 5000`.

2. 🧬 **`models/User.js`**
   - Defines `userSchema` with Mongoose:
     - `name`: `String`, required, trimmed
     - `email`: `String`, required, unique, trimmed, lowercase
     - `password`: `String`, required *(stored as a bcrypt hash)*
   - Enables `timestamps: true` to automatically record `createdAt` and `updatedAt`.

3. 🛡️ **`middleware/auth.js`**
   - Reads `req.headers.authorization` and ensures it starts with `Bearer `.
   - Extracts and verifies the JWT via `jwt.verify(token, process.env.JWT_SECRET)`.
   - Attaches `req.user = { id: decoded.id }` and calls `next()`.
   - Returns `401 Unauthorized` if the token is missing, invalid, or expired.

4. 📦 **`package.json`**
   - Configures `"type": "commonjs"`, `"main": "server.js"`, and `"start": "node server.js"`.

</details>

<img src="./assets/divider.svg" width="100%" alt="divider" />

## ⚙️ Environment Variables

Create a `.env` file in the root directory (`jwt-login/.env`) with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

- 🌐 `PORT` *(optional)* — Port the server runs on (defaults to `5000`).
- 🍃 `MONGO_URI` *(required)* — MongoDB connection string.
- 🔑 `JWT_SECRET` *(required)* — Secret key used to sign and verify JWT tokens.

> ⚠️ **Security Note:** Never commit `.env` with real credentials or secrets to GitHub.

<img src="./assets/divider.svg" width="100%" alt="divider" />

## 🚀 Getting Started

1. **📥 Install dependencies**
   ```bash
   npm install
   ```

2. **⚙️ Configure environment variables**
   Ensure `.env` exists in the project root with `MONGO_URI` and `JWT_SECRET` configured.

3. **▶️ Start the server**
   ```bash
   npm start
   ```
   When running properly, the terminal prints:
   ```text
   Connected to MongoDB
   Server running on port 5000
   ```

<img src="./assets/divider.svg" width="100%" alt="divider" />

## 📡 API Endpoints & Outputs

### 1️⃣ Register User — `POST /api/auth/register`
- **🌐 Access:** Public
- **📤 Request Body:**
  ```json
  {
    "name": "Rahul",
    "email": "rahul@example.com",
    "password": "Password123!"
  }
  ```
- **📥 Example Outputs:**
  - ✅ **`201 Created`**
    ```json
    {
      "message": "User registered successfully.",
      "user": {
        "id": "6b1932dc50df305e5dcd8318",
        "name": "Rahul",
        "email": "rahul@example.com"
      }
    }
    ```
  - ⚠️ **`409 Conflict`** *(when email is already registered)*
    ```json
    {
      "message": "Email is already registered."
    }
    ```
- **📊 Status Codes:** `201 Created` • `400 Bad Request` • `409 Conflict` • `500 Internal Server Error`

---

### 2️⃣ Login User — `POST /api/auth/login`
- **🌐 Access:** Public
- **📤 Request Body:**
  ```json
  {
    "email": "rahul@example.com",
    "password": "Password123!"
  }
  ```
- **📥 Example Output (`200 OK`):**
  ```json
  {
    "message": "Login successful.",
    "token": "<jwt_token>",
    "user": {
      "id": "6b1932dc50df305e5dcd8318",
      "name": "Rahul",
      "email": "rahul@example.com"
    }
  }
  ```
- **📊 Status Codes:** `200 OK` *(token expires in `1h`)* • `400 Bad Request` • `401 Unauthorized` • `500 Internal Server Error`

---

### 3️⃣ Get User Profile — `GET /api/auth/profile`
- **🔒 Access:** Private *(JWT required)*
- **🧾 Headers:**
  ```http
  Authorization: Bearer <your_jwt_token>
  ```
- **📥 Example Output (`200 OK`):**
  ```json
  {
    "id": "6b1932dc50df305e5dcd8318",
    "name": "Rahul",
    "email": "rahul@example.com"
  }
  ```
- **📊 Status Codes:** `200 OK` • `401 Unauthorized` • `404 Not Found` • `500 Internal Server Error`

<img src="./assets/divider.svg" width="100%" alt="divider" />

## 📸 Postman Screenshots (Request & Output)

### 1️⃣ Register User (`POST /api/auth/register`)
> Shows the JSON request body and the `409 Conflict` response (`"Email is already registered."`) when registering with an existing email.

![Register User Postman Output](./screenshots/register-user.png)

### 2️⃣ Login User (`POST /api/auth/login`)
> Shows the JSON credentials and the `200 OK` response containing `"Login successful."`, the generated JWT `token`, and `user` details.

![Login User Postman Output](./screenshots/login-user.png)

### 3️⃣ Get Profile (`GET /api/auth/profile`)
> Shows the `Bearer Token` authorization header and the `200 OK` protected profile output (`id`, `name`, `email`).

![Get Profile Postman Output](./screenshots/get-profile.png)

<img src="./assets/divider.svg" width="100%" alt="divider" />

## 📄 License

This project is licensed under the **ISC** License.

## 👨‍💻 Author

**Krish Virpariya**  
🚀 Built with Node.js, Express, MongoDB & JWT

<br />

<div align="center">
  <img src="./assets/footer.svg" width="100%" alt="Crafted with love by Krish Virpariya" />
</div>