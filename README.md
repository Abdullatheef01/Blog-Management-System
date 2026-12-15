# ࿓BINGO — Blog Management System

A full stack blog app to create, read, update and delete posts with image uploads. Built with React, Express and MySQL, with images stored on Cloudinary.

**Live Demo:** https://blog-management-system-liart.vercel.app

## Screenshots

| Home | Blog Detail |
| --- | --- |
| ![Home page](screenshots/home.png) | ![Blog detail page](screenshots/detail.png) |

| Add Blog | Edit Blog |
| --- | --- |
| ![Add blog page](screenshots/add.png) | ![Edit blog page](screenshots/edit.png) |

## Features

- Create, view, edit and delete blog posts
- Image upload with preview (JPG, PNG, WEBP, max 2 MB)
- Old images are removed from Cloudinary on update and delete
- Back / Next navigation between posts
- Loading, empty and error states

## Tech Stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, Vite, React Router, Axios |
| Backend | Node.js, Express, Multer |
| Database | MySQL |
| Image storage | Cloudinary |
| Hosting | Vercel (frontend), Render (backend) |

## Getting Started

### Prerequisites

Node.js, MySQL and a Cloudinary account.

### 1. Clone

```bash
git clone https://github.com/Abdullatheef01/Blog-Management-System.git
cd Blog-Management-System
```

### 2. Database

```bash
mysql -u root -p < backend/schema.sql
```

### 3. Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in your values
npm run dev
```

| Variable | Description |
| --- | --- |
| `PORT` | Server port (default example: 3000) |
| `FRONTEND_URL` | Allowed CORS origin, without a trailing `/` |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL connection |
| `DB_SSL` | `true` if your database requires SSL |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Cloudinary credentials |

### 4. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3000/api
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/blog` | Get all blogs |
| GET | `/api/blog/:id` | Get one blog |
| POST | `/api/blog` | Create a blog (multipart form) |
| PUT | `/api/blog/:id` | Update a blog (image optional) |
| DELETE | `/api/blog/:id` | Delete a blog |

Form fields: `title`, `description`, `publish_data`, `image`.

## Project Structure

```
Blog-Management-System/
├── backend/
│   ├── migrations/
│   ├── cloudinary.js
│   ├── db.js
│   ├── schema.sql
│   ├── server.js
│   └── upload.js
└── frontend/
    └── src/
        ├── api/
        ├── components/
        ├── pages/
        └── App.jsx
```

## Author

**Abdul Latheef J** — [GitHub](https://github.com/Abdullatheef01) · [Portfolio](https://abdullatheef.vercel.app/)
