# JWT Lab -- Login + Profile REST API

A simple JWT-based authentication REST API built with Node.js,
Express.js, MongoDB, bcryptjs, and JSON Web Token (JWT).

## Features

-   User registration
-   Password hashing with bcryptjs
-   User login authentication
-   JWT token generation
-   Authentication middleware
-   Protected user profile API
-   MongoDB database connection

## Technologies Used

-   Node.js
-   Express.js
-   MongoDB
-   Mongoose
-   bcryptjs
-   jsonwebtoken
-   dotenv
-   Postman

## Project Structure

``` text
jwt-lab/
│
├── models/
│   └── user.js
│
├── middleware/
│   └── auth.js
│
├── img/
│   ├── login.png
│   ├── register.png
│   └── profile.png
│
├── .env
├── server.js
├── package.json
└── package-lock.json
```

## Installation

Install project dependencies:

``` bash
npm install
```

Or install packages manually:

``` bash
npm install express mongoose bcryptjs jsonwebtoken dotenv
npm install --save-dev nodemon
```


## Run the Project

Start the server:

``` bash
npm start
```

Or use Nodemon during development:

``` bash
npm run dev
```

The API runs at:

``` text
http://localhost:3000
```

## API Endpoints

  Feature    Method   Endpoint
  ---------- -------- -------------
  Register   POST     `/register`
  Login      POST     `/login`
  Profile    GET      `/profile`

### 1. Register User

**Request**

``` http
POST http://localhost:3000/api/auth/register
```

In Postman, select **Body → raw → JSON**:

``` json
{
    "name": "Khushi",
    "email": "khushi@gmail.com",
    "password": "123456"
}
```

The password is hashed before the user is saved in MongoDB.

### 2. Login User

**Request**

``` http
POST http://localhost:3000/api/auth/login
```

Body → raw → JSON:

``` json
{
    "email": "khushi@gmail.com",
    "password": "123456"
}
```

A successful login returns a JWT token. Copy this token for the profile
request.

### 3. Get User Profile (Protected)

**Request**

``` http
GET http://localhost:3000/api/auth/profilele
```

In Postman:

1.  Open the **Authorization** tab.
2.  Select **Bearer Token** as the type.
3.  Paste the JWT token returned by the login API.
4.  Click **Send**.

The API verifies the token and returns the logged-in user's profile
without the password.

## Postman Screenshots

### Register API

![Register API](img/register.png)

### Login API

![Login API](img/login.png)

### Profile API

![Profile API](img/profile.png)

## Postman Testing Order

1.  Register -- `POST /register`
2.  Login -- `POST /login`
3.  Copy the token from the login response.
4.  Profile -- `GET /profile` with the token as a Bearer Token.

