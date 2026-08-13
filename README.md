# Unique Personal Portfolio Frontend

This is a modern, responsive, and visually sophisticated personal portfolio frontend built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React. It is designed to connect seamlessly to your existing FastAPI backend.

## Features

- **Distinctive Dark Theme**: Sophisticated deep charcoal background, ivory text, and violet accents.
- **Dynamic Animations**: Scroll reveals, hover effects, and page transitions using Framer Motion.
- **Backend Integration**: Pre-configured Axios instance connects directly to your FastAPI backend for projects, certifications, and contact form handling.
- **Admin Dashboard**: Secure, session-cookie authenticated admin area to manage your portfolio content.
- **Production Ready**: Fully configured for SPA deployment (including Vercel configuration).

## Prerequisites

- Node.js (v18+ recommended)
- Your FastAPI backend running (locally or deployed)

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   Create a `.env` file in the root directory based on `.env.example`:
   ```env
   VITE_API_URL=http://127.0.0.1:8000
   ```
   *Note: For production, change this to your deployed backend URL (e.g., `https://your-backend.onrender.com`).*

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## Admin Access

The admin dashboard is protected. 
- Navigate to `/admin/login` to authenticate using your backend credentials.
- After logging in, you will be redirected to the `/admin` dashboard where you can manage your Projects and Certifications.

## Deployment to Vercel

This project includes a `vercel.json` file configured for single-page application routing.
To deploy:
1. Push the code to GitHub.
2. Import the repository in Vercel.
3. Ensure the Build Command is `npm run build` and Output Directory is `dist`.
4. Add the `VITE_API_URL` environment variable pointing to your deployed FastAPI backend.
5. Deploy.