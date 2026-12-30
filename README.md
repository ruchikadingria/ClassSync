# ClassSync – Smart Lecture Scheduling & Management Platform

ClassSync is a MERN stack-based lecture scheduling platform designed to help administrators manage instructors, courses and lecture schedules efficiently.

## Features

### Admin Dashboard
- Add and manage instructors.
- Create courses with name, level and description.
- Upload course images using Cloudinary.
- Schedule lectures by selecting a course, batch, instructor and date.
- View all instructors, courses and scheduled lectures.
- Prevent an instructor from being assigned multiple lectures on the same date.

### Instructor Dashboard
- Secure instructor login.
- View assigned lectures and their dates.
- View course details, images, levels and batch information.

## Technology Stack

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Authentication:** JWT, bcryptjs
- **Image Storage:** Cloudinary
- **Image Upload:** Multer

## Project Structure

```text
ClassSync/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── App.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── README.md
```

## API Routes

Base URL: `http://localhost:5001/api`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/login` | User login | Public |
| GET | `/instructors` | Get all instructors | Admin |
| POST | `/instructors` | Add instructor | Admin |
| GET | `/courses` | Get all courses | Admin |
| GET | `/courses/:id` | Get course by ID | Admin |
| POST | `/courses` | Add course with image | Admin |
| POST | `/lectures` | Schedule a lecture | Admin |
| GET | `/lectures` | Get all lectures | Admin |
| GET | `/lectures/my` | Get instructor's lectures | Instructor |

## Business Rules

- Only administrators can manage instructors, courses and lecture schedules.
- Each lecture must have a course, instructor, batch and date.
- An instructor cannot be assigned multiple lectures on the same date.
- Instructors can only view their own assigned lectures.
- Course images are stored in Cloudinary, with their URLs saved in MongoDB.
