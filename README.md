# Rate My Shop - React Router Application

A modern, production-ready shop rating platform built with React Router and Supabase authentication.

## Features

- 🚀 Server-side rendering
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🔐 Supabase Authentication (Email + Google OAuth)
- 📱 Fully responsive design (Mobile, Tablet, Desktop)
- 🎨 Modern UI with animations
- 📖 [React Router docs](https://reactrouter.com/)

## Authentication System

This application uses **Supabase** for authentication with support for:
- ✅ Email/Password sign up and login
- ✅ Google OAuth sign-in
- ✅ Automatic session management
- ✅ User metadata (full name, role)

## Getting Started

### 1. Prerequisites

- Node.js 18+ installed
- A Supabase account and project ([Sign up free](https://supabase.com))
- Google OAuth credentials (if using Google sign-in)

### 2. Installation

Install the dependencies:

```bash
npm install
```

### 3. Environment Setup

1. Copy the example environment file:

```bash
cp .env.example .env
```

2. Get your Supabase credentials:
   - Go to your [Supabase project dashboard](https://fcpigjxwvwzdeqfqxaic.supabase.co)
   - Navigate to Settings → API
   - Copy your **Project URL** and **anon/public key**

3. Update `.env` with your actual credentials:

```env
VITE_SUPABASE_URL=https://fcpigjxwvwzdeqfqxaic.supabase.co
VITE_SUPABASE_ANON_KEY=your_actual_anon_key_here
```

⚠️ **IMPORTANT**: Replace `your_actual_anon_key_here` with your real Supabase anon key!

### 4. Configure Authentication Providers

See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for detailed setup instructions including:
- Google OAuth configuration
- Email authentication settings
- User metadata schema
- Troubleshooting guide

### 5. Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5174`.

### 6. Test Authentication

1. **Register**: http://localhost:5174/register
2. **Login**: http://localhost:5174/login
3. **Home**: http://localhost:5174/

## Project Structure

```
app/
├── routes/              # Application routes
│   ├── home.tsx        # Landing page (responsive)
│   ├── login.tsx       # Login page with email & Google auth
│   ├── register.tsx    # Registration page
│   └── auth.callback.tsx  # OAuth callback handler
├── lib/
│   └── supabase.ts     # Supabase client configuration
└── root.tsx            # Root component

backend/                 # Express.js backend (optional)
├── config/             # Database and auth config
├── models/             # Database models
└── routes/             # API routes

public/                 # Static assets
└── shops/              # Shop images

```

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
