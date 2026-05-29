# Next-Gen Learning Dashboard

A modern, responsive learning management dashboard built with **Next.js 16**, **React 19**, and **Tailwind CSS**. This application provides an intuitive interface for tracking and managing educational courses with real-time progress visualization.

## ✅ Challenge Requirements Completed

- Server Components used for data fetching
- Supabase SSR integration with @supabase/ssr
- Secure environment variable management
- Loading skeletons and error boundaries
- Responsive Bento Grid dashboard
- Framer Motion animations and interactions
- Persistent sidebar navigation
- Dedicated Courses, Analytics, and Settings pages
- TypeScript-first architecture
- Mobile responsive navigation

## 🎯 Features

- **Dynamic Course Management** - Track multiple courses with progress indicators
- **Responsive Design** - Fully responsive layout that works seamlessly on desktop, tablet, and mobile
- **Real-time Data** - Integration with Supabase for live course data synchronization
- **Modern UI Components** - Clean, accessible components built with React and Tailwind CSS
- **Smooth Animations** - Delightful interactions powered by Framer Motion
- **Icon Support** - Beautiful icons from Lucide React
- **Type-Safe** - Full TypeScript support for enhanced development experience

## 🛠️ Tech Stack

- **Frontend Framework:** Next.js 16.2.6
- **UI Library:** React 19.2.4 with React DOM
- **Styling:** Tailwind CSS 4 with PostCSS
- **Animation:** Framer Motion 12.40.0
- **Icons:** Lucide React 1.16.0
- **Database:** Supabase with SSR support
- **Language:** TypeScript 5
- **Linting:** ESLint 9 with Next.js config
- **Development Server:** Next.js dev server

## 🏗️ Architecture Decisions

### Server / Client Component Split

#### Server Components
- Home page data fetching
- CourseLoader component
- Supabase SSR integration

#### Client Components
- Sidebar navigation
- Mobile navigation
- Dashboard animations
- Course cards
- Activity visualizations
- Interactive UI components

This split minimizes client-side JavaScript while preserving rich interactivity.

## 🚧 Challenges Faced

### 1. Server and Client Component Separation
Determining which components should remain server-rendered versus client-rendered required careful planning to preserve performance while enabling interactive animations.

### 2. Framer Motion Integration
Creating smooth hover states, layout animations, and dashboard transitions while maintaining responsiveness required several iterations.

### 3. Responsive Bento Layout
Designing a dashboard that remained visually balanced across desktop, tablet, and mobile devices was one of the primary UI challenges.

### 4. Supabase SSR Integration
Configuring secure server-side data fetching with Supabase while keeping environment variables protected required additional setup and testing.


## 📁 Project Structure

```
next-gen-learning-dashboard/
├── src/
│   ├── app/
│   │   ├── globals.css                 # Global styles
│   │   ├── layout.tsx                  # Root layout component
│   │   ├── page.tsx                    # Home page component
│   │   ├── error.tsx                   # Error boundary component
│   │   ├── loading.tsx                 # Loading skeleton component
│   │   └── (dashboard)/                # Dashboard route group
│   │       ├── layout.tsx              # Dashboard layout component
│   │       ├── analytics/
│   │       │   └── page.tsx            # Analytics page
│   │       ├── courses/
│   │       │   └── page.tsx            # Courses page
│   │       └── settings/
│   │           └── page.tsx            # Settings page
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── activity-tile.tsx       # Activity display component
│   │   │   ├── course-card.tsx         # Individual course card
│   │   │   ├── course-loader.tsx       # Course loading state component
│   │   │   ├── dashboard-grid.tsx      # Main grid layout
│   │   │   └── hero-tile.tsx           # Hero section tile
│   │   └── layout/
│   │       ├── sidebar.tsx             # Desktop navigation sidebar
│   │       └── mobile-nav.tsx          # Mobile bottom navigation
│   ├── lib/
│   │   ├── get-courses.ts              # Course data fetching logic
│   │   └── supabase.ts                 # Supabase client configuration
│   └── types/
│       └── course.ts                   # TypeScript interfaces
├── public/                             # Static assets
├── eslint.config.mjs                   # ESLint configuration
├── next-env.d.ts                       # Next.js type definitions
├── next.config.ts                      # Next.js configuration
├── package.json                        # Project dependencies
├── postcss.config.mjs                  # PostCSS configuration
├── tsconfig.json                       # TypeScript configuration
└── README.md                           # Project documentation
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # Project documentation
```

## 📊 Database Schema

The application expects a `courses` table in Supabase with the following structure:

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid | Primary key |
| `title` | text | Course name |
| `progress` | number | Progress percentage (0-100) |
| `icon_name` | text | Lucide icon name for the course |
| `created_at` | timestamp | Course creation date |

## 🔐 Environment Variables

Create a `.env.local` file in the project root and add the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Example `.env.example`

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

> **Important:** Never commit your actual `.env.local` file to version control. Only commit the `.env.example` file so other developers know which environment variables are required.

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd next-gen-learning-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Verify Supabase Setup

Ensure your Supabase project contains a `courses` table with the required fields:

* `id`
* `title`
* `progress`
* `icon_name`
* `created_at`

## 🚀 Running the Project

### Development Mode

Start the local development server:

```bash
npm run dev
```

Open your browser and navigate to:

```text
http://localhost:3000
```

### Production Build

Build the application for production:

```bash
npm run build
```

Run the production server:

```bash
npm start
```

### Code Quality Checks

Run linting:

```bash
npm run lint
```

Verify TypeScript compilation:

```bash
npx tsc --noEmit
```

## 🚢 Deployment

### Build for Production

```bash
npm run build
npm start
```

The application can be deployed to:
- Vercel (recommended for Next.js)
- AWS Amplify
- Netlify
- Any Node.js hosting provider

### Vercel Deployment

```bash
npm install -g vercel
vercel
```

## 📝 Development Guidelines

- Use TypeScript for all new code
- Follow ESLint rules defined in `eslint.config.mjs`
- Create reusable components in `src/components/`
- Keep business logic in `src/lib/`
- Define types in `src/types/`



**Happy Learning! 🎓**
