# Smart Attendance System (Attendly)

Attendly is a production-quality, lightweight **Smart Attendance System** built with **clean architecture** and **SOLID design principles**. The stack leverages React, Tailwind CSS, Recharts, Node.js, and Express.js, utilizing a local file-based database for a zero-configuration plug-and-play setup.

---

## Technical & Architecture Highlights

This project stands as a real-world showcase of scalable, robust JavaScript development applying **SOLID principles**:

1. **Single Responsibility Principle (SRP)**:
   - **Data Access Layer (`Repositories`)**: Dedicated file readers/writers.
   - **Business Domain Layer (`Services`)**: Aggregates stats, calculates percentages, seeds empty registers.
   - **Presentation/API Layer (`Controllers`)**: Standardizes API inputs and outputs.
   
2. **Dependency Inversion Principle (DIP) & Repository Pattern**:
   - Services depend on repository abstractions. If you want to migrate from the lightweight local JSON engine to **MongoDB / Mongoose**, simply create a matching repository implementation. The core business services layer will remain 100% untouched.

3. **Referential Integrity**:
   - Deleting a student automatically scans and cleans up all matching logs inside historical daily registers, preventing data leaks or application crashes.

4. **Dynamic Data Compilations**:
   - Student overall attendance rates are computed in real time from history logs rather than caching stale numbers, keeping reports perfectly synchronized.

---

## Directory Visual Map

```text
smart-attendance-system/
├── client/                      # Vite + React Frontend
│   ├── public/                  
│   ├── src/
│   │   ├── components/          # Reusable view components
│   │   │   ├── AnalyticsDashboard.jsx
│   │   │   ├── AttendanceTracker.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── services/
│   │   │   └── api.js           # Central Axios endpoints caller
│   │   ├── utils/
│   │   │   └── csvExport.js     # Lightweight CSV exporter utility
│   │   ├── App.jsx              
│   │   ├── index.css            # Custom scrolls & glass designs
│   │   └── main.jsx             
│   ├── index.html
│   ├── postcss.config.js
│   ├── tailwind.config.js       # Outlines custom shades & fonts
│   └── package.json             
│
├── server/                      # Node.js + Express Backend
│   ├── config/
│   │   └── config.js            # CENTRAL system paths loader
│   ├── controllers/
│   │   ├── studentController.js
│   │   └── attendanceController.js
│   ├── data/                    # JSON database storage
│   │   ├── students.json        # Seeded student profiles
│   │   └── attendance.json      # Seeded registers database
│   ├── middleware/
│   │   └── errorHandler.js      # Global error filter middleware
│   ├── repositories/
│   │   ├── studentRepository.js
│   │   └── attendanceRepository.js
│   ├── routes/
│   │   ├── studentRoutes.js
│   │   └── attendanceRoutes.js
│   ├── services/
│   │   ├── studentService.js
│   │   └── attendanceService.js
│   ├── server.js                # Server bootstrapper script
│   └── package.json
│
└── README.md
```

---

## API Routing Guide

### Students Directory

| Verb | Route | Description | Query Parameters / Body |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/students` | Retrieve all students (enriched with overall percentages) | `q` (Search name/email/roll), `classSection` |
| **GET** | `/api/students/:id` | Fetch specific student details and full class check-in log history | None |
| **POST** | `/api/students` | Register a new student | `body`: `{ name, rollNumber, classSection, email }` |
| **PUT** | `/api/students/:id` | Modify an existing student profile | `body`: `{ name, rollNumber, classSection, email }` |
| **DELETE** | `/api/students/:id` | Delete student and sweep matching history logs | None |

### Attendance & Analytics Directory

| Verb | Route | Description | Query Parameters / Body |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/attendance` | Fetch sheet log matching a specific date | `date` (YYYY-MM-DD) |
| **POST** | `/api/attendance` | Log and save registers matching a specific date | `body`: `{ date, records: [{ studentId, status }] }` |
| **GET** | `/api/attendance/analytics` | Compile class ratios, area metrics, and performer lists | None |

---

## Running Locally

To start the application, run both the backend server and frontend client.

### 1. Start the Backend Server

```bash
# Navigate to backend directory
cd server

# Install Node dependencies
npm install

# Launch in developer mode (with Nodemon)
npm run dev
```

The backend server will launch at: **`http://localhost:5000`**

### 2. Start the Frontend Client

Open a new terminal window:

```bash
# Navigate to frontend directory
cd client

# Install packages
npm install

# Launch Vite server
npm run dev
```

The client dashboard will launch at: **`http://localhost:5173`** (or another open port displayed in your terminal). Open this URL in your web browser!

---

## Key Feature Operations

- **Register Students**: Go to the **Students** tab, click **Add Student**, and enter details.
- **Record Registers**: Go to the **Attendance** tab. Select the date, toggle **Present/Absent** buttons (or use **Shortcut Buttons** to bulk check-in), and hit **Save Attendance Sheet**.
- **Download Spreadsheets**: Click **Export CSV** in either the Students or Attendance panel to instantly download Excel-ready spreadsheets.
- **Charts Review**: Go to the **Analytics** tab to inspect automated donut charts, linear curves, and perform standup lists.
