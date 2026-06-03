<div align="center">

# 🌍 WanderLog

### Your Travel Bucket List, Powered by Real-World Data

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![REST Countries API](https://img.shields.io/badge/REST_Countries-v3.1-success?style=flat-square)

A React-based travel bucket list application where users can explore countries, search and filter them, view country details, and manage their bucket list and visited destinations.

</div>

---

## 📖 Overview

WanderLog is a single-page React application built using **React + Vite**. It allows authenticated users to browse countries from around the world using live data from the REST Countries API and maintain a personalized travel bucket list.

---

## ✨ Features

### 🔐 Authentication
- Login using Reqres API
- Registration using Reqres API
- Session persistence with Local Storage
- Protected routes

### 🌍 Explore Countries
- Browse 250+ countries
- Search countries by name
- Filter by region
- Responsive country grid

### 📄 Country Details
- Flag
- Capital
- Population
- Region
- Languages
- Currencies
- Timezones

### ❤️ Bucket List
- Add countries to bucket list
- Remove countries from bucket list
- Persistent storage using Local Storage

### ✅ Visited Countries
- Mark countries as visited
- Separate visited destinations page
- Persistent user-specific data

### 📱 Responsive Design
- Clean UI
- Desktop responsive layout
- Modern user experience

---

## 📸 Screenshots

### Authentication Page

![Signup](screenshots/signup.png)

### Explore Countries

![Explore](screenshots/explore.png)

### Search Functionality

![Search](screenshots/search-india.png)

### Country Detail Page

![Country Detail](screenshots/country-detail.png)

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|--------|
| React | Frontend |
| Vite | Build Tool |
| React Router DOM | Routing |
| REST Countries API | Country Data |
| Reqres API | Authentication |
| CSS | Styling |
| Local Storage | Persistence |

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/your-username/wanderlog.git
cd wanderlog
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Application runs at:

```bash
http://localhost:5173
```

---

## 🔑 Test Credentials

Use the following credentials for testing:

| Field | Value |
|---------|---------|
| Email | eve.holt@reqres.in |
| Password | any password |

Example:

```text
Email: eve.holt@reqres.in
Password: 123456
```

---

## 🌐 APIs Used

### REST Countries API

```http
GET https://restcountries.com/v3.1/all
```

```http
GET https://restcountries.com/v3.1/alpha/{code}
```

### Reqres API

```http
POST https://reqres.in/api/login
```

```http
POST https://reqres.in/api/register
```

Example Request:

```json
{
  "email": "eve.holt@reqres.in",
  "password": "123456"
}
```

---

## 📂 Project Structure

```text
src/
│
├── components/
├── pages/
├── context/
├── services/
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🗺️ Routes

| Route | Access |
|---------|---------|
| /login | Public |
| /signup | Public |
| /explore | Protected |
| /country/:code | Protected |
| /bucketlist | Protected |
| /visited | Protected |

---

## 🎯 Assignment Requirements Covered

- ✅ Authentication (Login / Signup)
- ✅ Protected Routes
- ✅ Session Persistence
- ✅ API Fetching
- ✅ Country Detail Page
- ✅ Bucket List
- ✅ Visited Countries
- ✅ Responsive Layout

---

## 🔮 Future Improvements

- Dark mode support
- Country sorting by population and area
- World coverage statistics
- Interactive world map
- Drag-and-drop bucket list management
- Improved mobile responsiveness

---

## 👨‍💻 Author

Developed as part of a React Assignment using:

- React
- Vite
- REST Countries API
- Reqres API

---

<div align="center">

⭐ If you like this project, consider giving it a star!

Made with ❤️ using React & Vite

</div>
